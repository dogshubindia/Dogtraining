import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import path from 'node:path';
import {
  issueAccessToken,
  resolvePrivatePdfPath,
  safeStringEqual,
  verifyAccessToken,
  verifyRazorpaySignature,
} from './accessControl.ts';

test('issueAccessToken and verifyAccessToken accept valid tokens and reject tampered tokens', () => {
  const { token, payload } = issueAccessToken({
    orderId: 'DMG-TEST01',
    buyerEmail: 'buyer@example.com',
    buyerName: 'Test Buyer',
    source: 'razorpay',
  });

  const verified = verifyAccessToken(token);
  assert.ok(verified);
  assert.equal(verified.orderId, payload.orderId);
  assert.equal(verified.buyerEmail, 'buyer@example.com');

  const [p, s] = token.split('.');
  const flipped = s[0] === 'A' ? 'B' : 'A';
  assert.equal(verifyAccessToken(`${p}.${flipped}${s.slice(1)}`), null);
  assert.equal(verifyAccessToken(`${p}.${s.slice(0, -1)}${s.at(-1) === 'A' ? 'B' : 'A'}`), null);
  assert.equal(verifyAccessToken('not-a-valid-token'), null);
  assert.equal(verifyAccessToken(null), null);
});

test('verifyRazorpaySignature validates exact HMAC-SHA256 signature and rejects mismatches', () => {
  const secret = 'test_secret_key_value';
  const orderId = 'order_ABC123';
  const paymentId = 'pay_XYZ789';
  const validSig = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  assert.equal(verifyRazorpaySignature(orderId, paymentId, validSig, secret), true);
  assert.equal(verifyRazorpaySignature(orderId, paymentId, 'bad_signature', secret), false);
  assert.equal(verifyRazorpaySignature(orderId, 'pay_OTHER', validSig, secret), false);
});

test('safeStringEqual handles equal, unequal, and differing-length values cleanly', () => {
  assert.equal(safeStringEqual('same', 'same'), true);
  assert.equal(safeStringEqual('same', 'diff'), false);
  assert.equal(safeStringEqual('short', 'much-longer-string'), false);
});

test('resolvePrivatePdfPath confines resolved paths strictly within private_pdfs/', () => {
  const baseDir = path.resolve(process.cwd(), 'private_pdfs');
  const safe = resolvePrivatePdfPath('The_Complete_Dog_Mastery_Guide_Hindi_Edition.pdf');
  assert.ok(safe && safe.startsWith(baseDir + path.sep));

  const traversal = resolvePrivatePdfPath('../../etc/passwd');
  assert.ok(traversal && traversal.startsWith(baseDir + path.sep));
  assert.equal(path.basename(traversal!), 'passwd');
});
