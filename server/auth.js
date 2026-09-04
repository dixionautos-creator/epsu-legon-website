// EPSU Legon – Simple token authentication for the admin panel
// Uses one shared password (env ADMIN_PASSWORD) and HMAC-signed expiry tokens.
import crypto from 'node:crypto';

const DEFAULT_PASSWORD = 'epsulegon-admin';

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD;
}

function secret() {
  return process.env.TOKEN_SECRET || crypto.createHash('sha256').update(getAdminPassword()).digest('hex');
}

const TOKEN_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

export function verifyPassword(password) {
  if (typeof password !== 'string') return false;
  const expected = getAdminPassword();
  const a = crypto.timingSafeEqual(
    crypto.createHash('sha256').update(password).digest(),
    crypto.createHash('sha256').update(expected).digest()
  );
  return a;
}

export function signToken() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + TOKEN_TTL_MS })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return false;
  const [payload, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
  // Guard before timingSafeEqual — it throws if buffer lengths differ
  if (sig.length !== expected.length) return false;
  const a = crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  if (!a) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return typeof data.exp === 'number' && data.exp > Date.now();
  } catch {
    return false;
  }
}

// Express middleware
export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (token && verifyToken(token)) {
    return next();
  }
  return res.status(401).json({ error: 'Unauthorized. Please sign in.' });
}
