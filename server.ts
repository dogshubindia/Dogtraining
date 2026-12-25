import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { PDF_FILENAME } from './src/data/bookAssembly.ts';
import { HINDI_BOOK_META } from './src/data/hindiI18n.ts';
import { generateBookPdfBuffer } from './server/pdfGenerator.ts';
import { generateHindiPdfBuffer } from './server/hindiPdfGenerator.ts';
import {
  AccessTokenPayload,
  BOOK_CURRENCY,
  BOOK_PRICE_INR,
  BOOK_PRICE_PAISE,
  checkRateLimit,
  clearFailedAttempts,
  extractBearerToken,
  findVerifiedOrder,
  hasRazorpayOrderBeenUsed,
  issueAccessToken,
  recordFailedAttempt,
  resolvePrivatePdfPath,
  safeStringEqual,
  saveVerifiedOrder,
  verifyAccessToken,
  verifyRazorpaySignature,
} from './server/accessControl.ts';

interface AuthenticatedRequest extends Request {
  accessPayload?: AccessTokenPayload;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function getRazorpayCreds(): { keyId: string; keySecret: string } | null {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim() || '';
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim() || '';
  if (!/^rzp_(test|live)_[A-Za-z0-9]+$/.test(keyId) || keySecret.length < 8) return null;
  return { keyId, keySecret };
}

function getSuperProfileUrl(): string | null {
  const raw = (
    process.env.SUPERPROFILE_CHECKOUT_URL ||
    process.env.VITE_SUPERPROFILE_CHECKOUT_URL ||
    'https://superprofile.bio/vp/Complete-Dog-Mastery-Guide?checkout=true'
  ).trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function isValidEmail(email: string): boolean {
  return email.length >= 5 && email.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function requireVerifiedAccess(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req.headers.authorization);
  const payload = verifyAccessToken(token);
  if (!payload) {
    res.status(401).json({
      error: 'Payment verification required. Complete your ₹199 purchase to read or download the PDF.',
    });
    return;
  }
  req.accessPayload = payload;
  next();
}

function setProtectedPdfHeaders(res: Response, filename: string, length: number): void {
  const safeFilename = path.basename(filename).replace(/["\r\n]/g, '');
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${safeFilename}"`);
  res.setHeader('Content-Length', String(length));
  res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}

async function sendProtectedPdf(res: Response, lang: 'en' | 'hi'): Promise<void> {
  const filename = lang === 'hi' ? HINDI_BOOK_META.pdfFilename : PDF_FILENAME;
  const resolvedPath = resolvePrivatePdfPath(filename);

  if (resolvedPath && fs.existsSync(resolvedPath)) {
    const stat = fs.statSync(resolvedPath);
    setProtectedPdfHeaders(res, filename, stat.size);
    const stream = fs.createReadStream(resolvedPath);
    stream.on('error', (err) => {
      console.error('Private PDF stream error:', err);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Unable to deliver PDF file.' });
      }
    });
    stream.pipe(res);
    return;
  }

  // Fallback generation only for verified buyers when prebuilt private file is absent
  const pdfBuffer = lang === 'hi' ? await generateHindiPdfBuffer() : await generateBookPdfBuffer();
  setProtectedPdfHeaders(res, filename, pdfBuffer.length);
  res.send(pdfBuffer);
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  // Baseline security headers (avoid X-Frame-Options so iframe preview continues working)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Explicitly block any direct access attempts to private/legacy PDF paths
  app.use((req, res, next) => {
    const reqPath = (req.path || '').toLowerCase();
    if (
      reqPath.startsWith('/downloads/') ||
      reqPath === '/downloads' ||
      reqPath.startsWith('/private_pdfs/') ||
      reqPath.startsWith('/private_data/') ||
      reqPath.endsWith('.pdf')
    ) {
      res.status(403).json({
        error: 'Direct PDF access is disabled. Purchase verification is required.',
      });
      return;
    }
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', protectedDownloads: true });
  });

  // Exposes only non-secret payment availability & public key ID
  app.get('/api/payment/config', (_req, res) => {
    const creds = getRazorpayCreds();
    const superprofileUrl = getSuperProfileUrl();
    const accessCodeEnabled = Boolean(process.env.OWNER_ACCESS_CODE?.trim());
    res.json({
      priceInr: BOOK_PRICE_INR,
      pricePaise: BOOK_PRICE_PAISE,
      currency: BOOK_CURRENCY,
      superprofileUrl,
      razorpayEnabled: Boolean(creds),
      razorpayKeyId: creds ? creds.keyId : null,
      accessCodeEnabled,
    });
  });

  // Creates a Razorpay order with authoritative server-side ₹199 amount
  app.post('/api/payment/create-order', async (req, res) => {
    const creds = getRazorpayCreds();
    if (!creds) {
      res.status(503).json({
        error: 'Online payment gateway is not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in server secrets.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 24) : '';

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({ error: 'Please enter a valid full name (2–100 characters).' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    try {
      const auth = Buffer.from(`${creds.keyId}:${creds.keySecret}`).toString('base64');
      const receipt = `DMG-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

      const rzRes = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: BOOK_PRICE_PAISE,
          currency: BOOK_CURRENCY,
          receipt,
          notes: {
            product: 'The Complete Dog Mastery Guide (EN + HI PDF)',
            buyer_name: name,
            buyer_email: email,
            buyer_phone: phone,
          },
        }),
      });

      if (!rzRes.ok) {
        console.error('Razorpay order creation failed:', rzRes.status);
        res.status(502).json({ error: 'Unable to initiate payment right now. Please try again.' });
        return;
      }

      const order = (await rzRes.json()) as { id: string; amount: number; currency: string };
      res.json({
        razorpayOrderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId: creds.keyId,
        receipt,
      });
    } catch (err) {
      console.error('Razorpay create-order error:', err);
      res.status(500).json({ error: 'Payment service temporarily unavailable.' });
    }
  });

  // Verifies Razorpay HMAC signature & authoritative payment amount before issuing bearer access token
  app.post('/api/payment/verify', async (req, res) => {
    const creds = getRazorpayCreds();
    if (!creds) {
      res.status(503).json({ error: 'Online payment verification is not configured.' });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const razorpayOrderId = typeof body.razorpay_order_id === 'string' ? body.razorpay_order_id.trim() : '';
    const razorpayPaymentId = typeof body.razorpay_payment_id === 'string' ? body.razorpay_payment_id.trim() : '';
    const razorpaySignature = typeof body.razorpay_signature === 'string' ? body.razorpay_signature.trim() : '';
    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 100) : 'Verified Buyer';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 24) : '';

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature || !isValidEmail(email)) {
      res.status(400).json({ error: 'Incomplete payment verification details.' });
      return;
    }

    if (!verifyRazorpaySignature(razorpayOrderId, razorpayPaymentId, razorpaySignature, creds.keySecret)) {
      res.status(403).json({ error: 'Payment signature verification failed. Access denied.' });
      return;
    }

    // Double-check payment status & amount directly with Razorpay API
    try {
      const auth = Buffer.from(`${creds.keyId}:${creds.keySecret}`).toString('base64');
      const payRes = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpayPaymentId)}`, {
        headers: { Authorization: `Basic ${auth}` },
      });
      if (!payRes.ok) {
        res.status(502).json({ error: 'Unable to confirm payment status with Razorpay.' });
        return;
      }
      const payment = (await payRes.json()) as {
        status?: string;
        amount?: number;
        currency?: string;
        order_id?: string;
      };
      if (
        payment.order_id !== razorpayOrderId ||
        payment.amount !== BOOK_PRICE_PAISE ||
        payment.currency !== BOOK_CURRENCY ||
        (payment.status !== 'captured' && payment.status !== 'authorized')
      ) {
        res.status(403).json({ error: 'Payment status or amount does not match this ₹199 order.' });
        return;
      }
    } catch (err) {
      console.error('Razorpay payment fetch error:', err);
      res.status(502).json({ error: 'Could not confirm payment status. Please contact support.' });
      return;
    }

    if (!hasRazorpayOrderBeenUsed(razorpayPaymentId)) {
      saveVerifiedOrder({
        orderId: `DMG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
        razorpayOrderId,
        razorpayPaymentId,
        buyerName: name || 'Verified Buyer',
        buyerEmail: email,
        buyerPhone: phone,
        amountPaise: BOOK_PRICE_PAISE,
        currency: BOOK_CURRENCY,
        status: 'paid',
        verifiedAt: new Date().toISOString(),
      });
    }

    const saved = findVerifiedOrder(razorpayPaymentId, email);
    const orderId = saved?.orderId || razorpayOrderId;
    const { token, payload } = issueAccessToken({
      orderId,
      buyerEmail: email,
      buyerName: name || 'Verified Buyer',
      source: 'razorpay',
    });

    res.json({
      verified: true,
      accessToken: token,
      order: {
        orderId,
        buyerName: payload.buyerName,
        buyerEmail: payload.buyerEmail,
        priceInr: BOOK_PRICE_INR,
        expiresAt: payload.exp,
      },
    });
  });

  // Restore access for previously verified server-side paid order ID + matching email
  app.post('/api/payment/restore', (req, res) => {
    const ipKey = `restore:${getClientIp(req)}`;
    const limit = checkRateLimit(ipKey);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Too many attempts. Please wait ${limit.retryAfterSec} seconds and try again.`,
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!orderId || !isValidEmail(email)) {
      recordFailedAttempt(ipKey);
      res.status(400).json({ error: 'Enter both your verified Order Reference / Payment ID and email.' });
      return;
    }

    const record = findVerifiedOrder(orderId, email);
    if (!record) {
      recordFailedAttempt(ipKey);
      res.status(403).json({ error: 'No verified paid order found matching that ID and email.' });
      return;
    }

    clearFailedAttempts(ipKey);
    const { token, payload } = issueAccessToken({
      orderId: record.orderId,
      buyerEmail: record.buyerEmail,
      buyerName: record.buyerName,
      source: 'restore',
    });

    res.json({
      verified: true,
      accessToken: token,
      order: {
        orderId: record.orderId,
        buyerName: payload.buyerName,
        buyerEmail: payload.buyerEmail,
        priceInr: BOOK_PRICE_INR,
        expiresAt: payload.exp,
      },
    });
  });

  // Optional owner / manual-UPI access code check (strictly server-side, rate-limited)
  app.post('/api/access/verify', (req, res) => {
    const configuredCode = process.env.OWNER_ACCESS_CODE?.trim() || '';
    if (!configuredCode) {
      res.status(503).json({
        error: 'Manual access code is not enabled. Please complete verified online payment.',
      });
      return;
    }

    const ipKey = `code:${getClientIp(req)}`;
    const limit = checkRateLimit(ipKey);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Too many failed attempts. Try again in ${limit.retryAfterSec} seconds.`,
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const code = typeof body.code === 'string' ? body.code.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : 'owner@dogshub.local';

    if (!code || !safeStringEqual(code, configuredCode)) {
      recordFailedAttempt(ipKey);
      res.status(403).json({ error: 'Invalid access code.' });
      return;
    }

    clearFailedAttempts(ipKey);
    const safeEmail = isValidEmail(email) ? email : 'dogshub05@gmail.com';
    const orderId = `ACCESS-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const { token, payload } = issueAccessToken({
      orderId,
      buyerEmail: safeEmail,
      buyerName: 'Authorized Access',
      source: 'access_code',
    });

    res.json({
      verified: true,
      accessToken: token,
      order: {
        orderId,
        buyerName: payload.buyerName,
        buyerEmail: payload.buyerEmail,
        priceInr: BOOK_PRICE_INR,
        expiresAt: payload.exp,
      },
    });
  });

  // Check current bearer session status
  app.get('/api/auth/me', requireVerifiedAccess, (req: AuthenticatedRequest, res) => {
    const p = req.accessPayload!;
    res.json({
      unlocked: true,
      orderId: p.orderId,
      buyerName: p.buyerName,
      buyerEmail: p.buyerEmail,
      source: p.source,
      expiresAt: p.exp,
    });
  });

  // PROTECTED PDF export/download endpoints (strictly require verified Bearer token)
  app.post('/api/export-pdf', requireVerifiedAccess, async (req: AuthenticatedRequest, res) => {
    try {
      const lang = req.body && typeof req.body === 'object' && req.body.lang === 'hi' ? 'hi' : 'en';
      await sendProtectedPdf(res, lang);
    } catch (err) {
      console.error('Protected PDF export error:', err);
      res.status(500).json({ error: 'Failed to deliver A4 PDF edition.' });
    }
  });

  app.get('/api/download-pdf', requireVerifiedAccess, async (req: AuthenticatedRequest, res) => {
    try {
      const lang = req.query.lang === 'hi' ? 'hi' : 'en';
      await sendProtectedPdf(res, lang);
    } catch (err) {
      console.error('Protected PDF download error:', err);
      res.status(500).json({ error: 'Failed to deliver A4 PDF edition.' });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distPath = path.resolve(process.cwd(), 'dist');

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
