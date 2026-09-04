// ===========================================================================
// EPSU Legon – Backend API
// Express + SQLite (better-sqlite3). Endpoints:
//   POST   /api/submissions            (public)   – save Get Connected / Contact forms
//   GET    /api/content/:section       (public)   – events | sermons
//   GET    /api/health                 (public)
//   POST   /api/auth/login             (admin)
//   GET    /api/stats                  (admin)
//   GET    /api/submissions            (admin)    – list + search
//   GET    /api/submissions/export.csv (admin)    – CSV download
//   PATCH  /api/submissions/:id        (admin)    – mark read/unread
//   DELETE /api/submissions/:id        (admin)
//   POST   /api/events | PUT /api/events/:id | DELETE /api/events/:id   (admin)
//   POST   /api/sermons | PUT /api/sermons/:id | DELETE /api/sermons/:id (admin)
// In production (SERVE_STATIC=1) it also serves the built website + admin panel.
// ===========================================================================

import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { verifyPassword, signToken, requireAuth, getAdminPassword } from './auth.js';
import db, {
  initSchema, addSubmission, listSubmissions, updateSubmission, deleteSubmission,
  getStats, getContent, saveContent, seedContent, registerVisit, getVisitCount,
} from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

// CORS — allows hosting the static site on a different domain than the API.
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', process.env.CORS_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// Security headers + no caching for API responses
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",   // unsafe-inline needed for Vite dev HMR
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "media-src 'self' blob: https:",
      "connect-src 'self' https:",
      "frame-src https://www.youtube.com https://player.vimeo.com",
      "font-src 'self' data:",
      "object-src 'none'",
      "base-uri 'self'",
    ].join('; ')
  );
  if (req.path.startsWith('/api/')) res.setHeader('Cache-Control', 'no-store');
  next();
});

const PORT = Number(process.env.PORT || 3001);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function clean(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function requireAdminPassword() {
  const pw = getAdminPassword();
  if (pw === 'epsulegon-admin' && process.env.NODE_ENV !== 'test') {
    console.warn('\n⚠️  ADMIN_PASSWORD is not set – using the default password "epsulegon-admin".');
    console.warn('   Set ADMIN_PASSWORD in the environment (or a .env file) before going live.\n');
  }
}

// Simple in-memory rate limit for public submissions: 5 per 10 minutes per IP
const rateBuckets = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const bucket = (rateBuckets.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (bucket.length >= 5) {
    rateBuckets.set(ip, bucket);
    return true;
  }
  bucket.push(now);
  rateBuckets.set(ip, bucket);
  return false;
}

// ---------------------------------------------------------------------------
// Public routes
// ---------------------------------------------------------------------------
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, name: 'EPSU Legon API', time: new Date().toISOString() });
});

app.get('/api/content/:section', async (req, res, next) => {
  try {
    const section = req.params.section;
    if (!['events', 'sermons'].includes(section)) {
      return res.status(404).json({ error: 'Unknown content section.' });
    }
    const contentData = getContent(section);
    res.json({ section, ...contentData });
  } catch (err) {
    next(err);
  }
});

app.post('/api/submissions', async (req, res, next) => {
  try {
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
    if (rateLimited(ip)) {
      return res.status(429).json({ error: 'Too many submissions. Please try again later.' });
    }

    const { type } = req.body || {};
    if (!['connect', 'contact'].includes(type)) {
      return res.status(400).json({ error: 'Invalid submission type.' });
    }

    const name    = clean(req.body?.name,    120) || null;
    const email   = clean(req.body?.email,   160) || null;
    const phone   = clean(req.body?.phone,    40) || null;
    const hall    = clean(req.body?.hall,    120) || null;
    const level   = clean(req.body?.level,    40) || null;
    const interest= clean(req.body?.interest,200) || null;  // 200 chars — covers "Ministry: [name] — [experience]"
    const message = clean(req.body?.message, 2000)|| null;
    const prayerRequest = clean(req.body?.prayerRequest, 2000) || null;

    if (!name) return res.status(400).json({ error: 'Name is required.' });
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Email address is invalid.' });
    }
    if (type === 'contact' && !message) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    const record = addSubmission({
      type, name, email, phone, hall, level, interest, message, prayerRequest,
    });
    res.status(201).json({ ok: true, id: record.id });
  } catch (err) {
    next(err);
  }
});

// ---------------------------------------------------------------------------
// Admin routes
// ---------------------------------------------------------------------------
app.post('/api/auth/login', (req, res) => {
  const { password } = req.body || {};
  if (verifyPassword(password)) {
    return res.json({ ok: true, token: signToken() });
  }
  return res.status(401).json({ error: 'Incorrect password.' });
});

app.get('/api/stats', requireAuth, async (_req, res, next) => {
  try {
    const stats = getStats();
    const visits = getVisitCount();
    res.json({ ...stats, visits });
  } catch (err) {
    next(err);
  }
});

app.get('/api/submissions', requireAuth, async (req, res, next) => {
  try {
    const data = listSubmissions({
      type: clean(req.query.type, 20) || null,
      q: clean(req.query.q, 120) || null,
      limit: req.query.limit,
      offset: req.query.offset,
    });
    res.json(data);
  } catch (err) {
    next(err);
  }
});

app.get('/api/submissions/export.csv', requireAuth, async (req, res, next) => {
  try {
    const type = clean(req.query.type, 20) || null;
    const { rows } = listSubmissions({ type, limit: 500, offset: 0 });
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const header = ['ID', 'Type', 'Name', 'Email', 'Phone', 'Hall', 'Level', 'Interest', 'Message', 'Prayer Request', 'Status', 'Received At'];
    const lines = [header.join(',')];
    for (const r of rows) {
      lines.push([
        r.id, r.type, r.name, r.email, r.phone, r.hall, r.level, r.interest,
        r.message, r.prayer_request, r.status, r.created_at,
      ].map(esc).join(','));
    }
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="epsulegon-submissions-${type || 'all'}.csv"`);
    res.send('\uFEFF' + lines.join('\r\n'));
  } catch (err) {
    next(err);
  }
});

app.patch('/api/submissions/:id', requireAuth, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const status = clean(req.body?.status, 10);
    if (!Number.isInteger(id) || !['new', 'read'].includes(status)) {
      return res.status(400).json({ error: 'Invalid request.' });
    }
    const row = updateSubmission(id, { status });
    if (!row) return res.status(404).json({ error: 'Submission not found.' });
    res.json(row);
  } catch (err) {
    next(err);
  }
});

app.delete('/api/submissions/:id', requireAuth, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid request.' });
    const deleted = deleteSubmission(id);
    if (!deleted) return res.status(404).json({ error: 'Submission not found.' });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

// --- Content management (events & sermons) -----------------------------------
function crudSection(section) {
  const idOf = (item) => String(item?.id || '');
  const uniqueId = (items, item, fallback) => {
    let id = idOf(item);
    if (id && !items.some((x) => x.id === id && x !== item)) return id;
    let n = 1;
    let candidate = `${fallback}-${n}`;
    while (items.some((x) => x.id === candidate)) { n += 1; candidate = `${fallback}-${n}`; }
    return candidate;
  };
  const sanitizeItem = (item) => {
    const out = {};
    for (const [k, v] of Object.entries(item || {})) {
      if (typeof v === 'string') out[k] = clean(v, 5000);
      else if (Array.isArray(v)) out[k] = v.map((x) => (typeof x === 'string' ? clean(x, 2000) : x)).slice(0, 50);
      else if (typeof v === 'boolean') out[k] = v;
      else if (v === null) out[k] = null;
    }
    return out;
  };

  return {
    list: async (_req, res, next) => {
      try {
        const data = getContent(section);
        res.json(data);
      } catch (err) {
        next(err);
      }
    },
    create: async (req, res, next) => {
      try {
        const { items } = getContent(section);
        const item = sanitizeItem(req.body);
        item.id = uniqueId(items, item, section === 'events' ? 'event' : 'sermon');
        items.unshift(item);
        const saved = saveContent(section, items);
        res.status(201).json(saved);
      } catch (err) {
        next(err);
      }
    },
    update: async (req, res, next) => {
      try {
        const { items } = getContent(section);
        const idx = items.findIndex((x) => x.id === req.params.id);
        if (idx === -1) return res.status(404).json({ error: `${section} item not found.` });
        const item = sanitizeItem({ ...items[idx], ...req.body, id: items[idx].id });
        items[idx] = item;
        const saved = saveContent(section, items);
        res.json(saved);
      } catch (err) {
        next(err);
      }
    },
    remove: async (req, res, next) => {
      try {
        let { items } = getContent(section);
        const before = items.length;
        items = items.filter((x) => x.id !== req.params.id);
        if (items.length === before) return res.status(404).json({ error: `${section} item not found.` });
        const saved = saveContent(section, items);
        res.json(saved);
      } catch (err) {
        next(err);
      }
    },
  };
}

const eventsCrud = crudSection('events');
app.get('/api/events', eventsCrud.list);
app.post('/api/events', requireAuth, eventsCrud.create);
app.put('/api/events/:id', requireAuth, eventsCrud.update);
app.delete('/api/events/:id', requireAuth, eventsCrud.remove);

const sermonsCrud = crudSection('sermons');
app.get('/api/sermons', sermonsCrud.list);
app.post('/api/sermons', requireAuth, sermonsCrud.create);
app.put('/api/sermons/:id', requireAuth, sermonsCrud.update);
app.delete('/api/sermons/:id', requireAuth, sermonsCrud.remove);

// ---------------------------------------------------------------------------
// Static serving (production: built website + admin panel)
// ---------------------------------------------------------------------------
const distDir = path.join(__dirname, '..', 'dist');
if (process.env.SERVE_STATIC === '1' && fs.existsSync(path.join(distDir, 'index.html'))) {
  app.use(express.static(distDir, { maxAge: '1h', index: false }));

  app.get('/admin', (_req, res) => {
    const adminFile = path.join(distDir, 'admin.html');
    if (fs.existsSync(adminFile)) return res.sendFile(adminFile);
    return res.status(404).send('Admin panel not built yet. Run: npm run build');
  });

  // SPA fallback
  app.get(/^(?!\/api\/|\/admin).*/, (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

// Landing page for the API root
app.get('/', (_req, res) => {
  res.json({
    service: 'EPSU Legon API',
    endpoints: [
      'POST /api/submissions', 'GET /api/content/:section', 'GET /api/health',
      'POST /api/auth/login', 'GET /api/stats', 'GET /api/submissions',
      'GET /api/submissions/export.csv', 'PATCH /api/submissions/:id',
      'DELETE /api/submissions/:id', 'POST /api/events', 'PUT /api/events/:id',
      'DELETE /api/events/:id', 'POST /api/sermons', 'PUT /api/sermons/:id',
      'DELETE /api/sermons/:id',
    ],
  });
});

// ---------------------------------------------------------------------------
// Errors
// ---------------------------------------------------------------------------
app.use((_req, res) => res.status(404).json({ error: 'Not found.' }));
app.use((err, _req, res, _next) => {
  console.error('API Error:', err);
  res.status(500).json({ error: 'Internal server error.' });
});

// ---------------------------------------------------------------------------
// Startup
// ---------------------------------------------------------------------------
async function startServer() {
  try {
    // 1. Initialize schema tables (creates submissions, content, counters if missing)
    initSchema();

    // 2. Seed content on boot (inserts only if not already present)
    const { events: seedEvents, sermons: seedSermons } = await import('../src/data/churchData.js');
    seedContent(seedEvents, seedSermons);

    requireAdminPassword();

    // 3. Start Express server listener
    app.listen(PORT, '0.0.0.0', () => {
      try {
        registerVisit();
      } catch (visitErr) {
        console.warn('⚠️  Could not register visit:', visitErr.message);
      }
      console.log(`\n✓ EPSU Legon API running on http://0.0.0.0:${PORT}`);
      console.log(`  Database: ${process.env.DB_PATH || 'server/data/epsulegon.db'} (SQLite)`);
      if (process.env.SERVE_STATIC === '1') {
        console.log('  Serving website + /admin from dist/ (production mode)');
      }
      console.log(`  Admin panel: http://localhost:${PORT}/admin\n`);
    });
  } catch (err) {
    console.error('❌ Database or startup failure:', err.message);
    process.exit(1);
  }
}

if (process.env.NODE_ENV !== 'test') {
  startServer();
}

export default app;
