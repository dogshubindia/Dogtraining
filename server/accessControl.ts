import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export interface AccessTokenPayload {
  orderId: string;
  buyerEmail: string;
  buyerName: string;
  source: 'razorpay' | 'access_code' | 'restore';
  iat: number;
  exp: number;
}

export interface VerifiedOrderRecord {
  orderId: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone?: string;
  amountPaise: number;
  currency: string;
  status: 'paid';
  verifiedAt: string;
}

// Authoritative server-side selling price (₹199)
export const BOOK_PRICE_INR = 199;
export const BOOK_PRICE_PAISE = 19900;
export const BOOK_CURRENCY = 'INR';
const TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

// Ephemeral in-memory fallback signing secret when env var is not configured
const EPHEMERAL_SIGNING_SECRET = crypto.randomBytes(32).toString('hex');

function getSigningSecret(): string {
  const envSecret = process.env.DOWNLOAD_TOKEN_SECRET?.trim();
  return envSecret && envSecret.length >= 16 ? envSecret : EPHEMERAL_SIGNING_SECRET;
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function base64UrlDecode(input: string): Buffer {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLen), 'base64');
}

/**
 * Constant-time string comparison using SHA-256 digests so input lengths never leak.
 */
export function safeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Signs an HMAC-SHA256 bearer access token after verified payment or owner access code.
 */
export function issueAccessToken(input: {
  orderId: string;
  buyerEmail: string;
  buyerName: string;
  source: AccessTokenPayload['source'];
}): { token: string; payload: AccessTokenPayload } {
  const now = Date.now();
  const payload: AccessTokenPayload = {
    orderId: input.orderId,
    buyerEmail: input.buyerEmail.toLowerCase().trim(),
    buyerName: input.buyerName.trim(),
    source: input.source,
    iat: now,
    exp: now + TOKEN_TTL_MS,
  };
  const payloadPart = base64UrlEncode(JSON.stringify(payload));
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payloadPart)
    .digest();
  return {
    token: `${payloadPart}.${base64UrlEncode(sig)}`,
    payload,
  };
}

/**
 * Verifies a signed bearer access token and rejects tampered or expired tokens.
 */
export function verifyAccessToken(token: string | null | undefined): AccessTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadPart, sigPart] = parts;
  if (!payloadPart || !sigPart) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payloadPart)
    .digest();
  const expectedSigPart = base64UrlEncode(expectedSig);
  if (!safeStringEqual(expectedSigPart, sigPart)) return null;

  try {
    const parsed = JSON.parse(base64UrlDecode(payloadPart).toString('utf8')) as Partial<AccessTokenPayload>;
    if (
      !parsed ||
      typeof parsed.orderId !== 'string' ||
      typeof parsed.buyerEmail !== 'string' ||
      typeof parsed.exp !== 'number' ||
      Date.now() > parsed.exp
    ) {
      return null;
    }
    return {
      orderId: parsed.orderId,
      buyerEmail: parsed.buyerEmail,
      buyerName: typeof parsed.buyerName === 'string' ? parsed.buyerName : 'Verified Reader',
      source:
        parsed.source === 'razorpay' || parsed.source === 'access_code' || parsed.source === 'restore'
          ? parsed.source
          : 'restore',
      iat: typeof parsed.iat === 'number' ? parsed.iat : 0,
      exp: parsed.exp,
    };
  } catch {
    return null;
  }
}

export function extractBearerToken(authHeader: string | undefined): string | null {
  if (!authHeader || typeof authHeader !== 'string') return null;
  const match = authHeader.match(/^Bearer\s+([A-Za-z0-9._-]+)$/);
  return match ? match[1] : null;
}

export function verifyRazorpaySignature(
  razorpayOrderId: string,
  razorpayPaymentId: string,
  razorpaySignature: string,
  keySecret: string
): boolean {
  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');
  return safeStringEqual(expected, razorpaySignature);
}

// Simple server-side rate limiter for unlock/restore attempts (per IP)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const failedAttempts = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(key: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = failedAttempts.get(key);
  if (!entry || now > entry.resetAt) {
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= RATE_LIMIT_MAX_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true, retryAfterSec: 0 };
}

export function recordFailedAttempt(key: string): void {
  const now = Date.now();
  const entry = failedAttempts.get(key);
  if (!entry || now > entry.resetAt) {
    failedAttempts.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export function clearFailedAttempts(key: string): void {
  failedAttempts.delete(key);
}

// Persistent server-only order registry (never inside public/ or dist/)
const PRIVATE_DATA_DIR = path.resolve(process.cwd(), 'private_data');
const ORDERS_FILE = path.resolve(PRIVATE_DATA_DIR, 'orders.json');

function ensurePrivateDataDir(): void {
  if (!fs.existsSync(PRIVATE_DATA_DIR)) {
    fs.mkdirSync(PRIVATE_DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

export function loadVerifiedOrders(): VerifiedOrderRecord[] {
  try {
    if (!fs.existsSync(ORDERS_FILE)) return [];
    const raw = fs.readFileSync(ORDERS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as VerifiedOrderRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveVerifiedOrder(record: VerifiedOrderRecord): void {
  ensurePrivateDataDir();
  const existing = loadVerifiedOrders().filter(
    (o) =>
      o.orderId !== record.orderId &&
      (!record.razorpayPaymentId || o.razorpayPaymentId !== record.razorpayPaymentId)
  );
  const next = [record, ...existing].slice(0, 5000);
  const tmpFile = `${ORDERS_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(next, null, 2), { mode: 0o600 });
  fs.renameSync(tmpFile, ORDERS_FILE);
}

export function findVerifiedOrder(orderId: string, email: string): VerifiedOrderRecord | null {
  const cleanId = orderId.trim();
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanId || !cleanEmail) return null;
  const orders = loadVerifiedOrders();
  for (const order of orders) {
    const idMatches =
      safeStringEqual(order.orderId, cleanId) ||
      (order.razorpayOrderId ? safeStringEqual(order.razorpayOrderId, cleanId) : false) ||
      (order.razorpayPaymentId ? safeStringEqual(order.razorpayPaymentId, cleanId) : false);
    if (idMatches && safeStringEqual(order.buyerEmail.toLowerCase(), cleanEmail) && order.status === 'paid') {
      return order;
    }
  }
  return null;
}

export function hasRazorpayOrderBeenUsed(razorpayPaymentId: string): boolean {
  return loadVerifiedOrders().some((o) => o.razorpayPaymentId === razorpayPaymentId);
}

/**
 * Resolves a filename strictly inside private_pdfs/ to prevent path traversal.
 */
export function resolvePrivatePdfPath(filename: string): string | null {
  const baseDir = path.resolve(process.cwd(), 'private_pdfs');
  const safeName = path.basename(filename);
  const resolved = path.resolve(baseDir, safeName);
  if (!resolved.startsWith(baseDir + path.sep)) {
    return null;
  }
  return resolved;
}
