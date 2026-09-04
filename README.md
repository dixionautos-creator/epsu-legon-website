# EPSU Legon – Campus Church Website

### Official Campus Church Website

A modern, responsive website for the **Evangelical Presbyterian Students' Union (EPSU) – Legon**, University of Ghana campus. Built with React, Vite and Tailwind CSS — with a complete **backend (Node.js + Express + SQLite)** for form submissions, content management, and a password-protected admin panel.

> **Motto:** *"One in Christ"* • *"At peace with all"*

---

## 📖 Overview

### Key Highlights

- **Elegant wine & white branding** (`#7A1F3D` / `#5A1630` / `#3D0B1C`) inspired by the authentic EPSU identity.
- **Full public website** with pages/sections:
  - Home
  - About Us (Patron + Executive Committee)
  - Student Ministries & Departments
  - Events
  - Sermons
  - Photo Gallery
  - Contact (working form + FAQs)
  - **Get Connected** modal (working form for new students)
- **Backend API** (Node.js + Express + SQLite):
  - Saves **Get Connected** and **Contact** submissions to a database with anti-spam rate limiting.
  - Serves **Events & Sermons** content live — add or edit them from the admin panel, no code changes needed.
  - **CSV export** of all submissions.
- **Admin panel** at `/admin` (password-protected) for:
  - Viewing, searching, marking read, and deleting submissions
  - Exporting submissions to CSV (Excel-friendly)
  - Adding / editing / deleting Events
  - Adding / editing / deleting Sermons
  - Statistics dashboard
- **Graceful fallback:** if the site is opened without the backend running (e.g. the standalone HTML file), forms still show a friendly confirmation and content falls back to the built-in static data — the website **never breaks**.

### Leadership Roster

- **Patron:** Rev. Dr. Mrs. Bridget Ben-Naimah (Chaplain – E.P. Church Legon)
- **President:** Winfred Yao Akrong (Level 400 • Business Administration / UGBS)
- **Vice President:** Jennifer Semebia Adde (Level 400 • Biochemistry)
- **General Secretary:** Abudey Kwasi Ernest (Level 200 • BSc. Biochemistry, Cell and Molecular Biology)
- **Financial Secretary:** Edna Xorlar (Level 400 • BA Finance and Economics)
- **Prayer Secretary:** Belinda Mawumenyo Agbeka (Level 200 • BSc. Administration)
- **Organizing Secretary:** Daniella Kalevor (Level 200 • BSc. Computer Science)
- **Welfare Secretary:** Jessica Sogah (Level 400 • BA Psychology & Theatre Arts)

---

## 🛠️ Technology Stack

| Layer | Tech |
| --- | --- |
| Frontend | React 19, Vite 8, Tailwind CSS v4, lucide-react icons |
| Backend | Node.js 20+, Express 5 |
| Database | SQLite (`better-sqlite3`) — zero config |
| Auth | HMAC-signed admin token (12h expiry), password via `ADMIN_PASSWORD` env |

---

## 🚀 How to Run Locally

### Prerequisites

- Node.js **20 or newer**
- npm (bundled with Node)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment (optional but recommended)

```bash
cp .env.example .env
```

Then edit `.env`:

```text
ADMIN_PASSWORD=your-strong-admin-password   # password for /admin
TOKEN_SECRET=some-long-random-string        # signs admin session tokens
PORT=3001                                   # API port (development)
```

> ⚠️ If `ADMIN_PASSWORD` is not set, the default is `epsulegon-admin`. **Change it before going live.**

### 3. Start Everything (frontend + backend) — recommended

```bash
npm run dev:all
```

This starts:
- **Website** at http://localhost:3000 (Vite dev server, hot reload)
- **API + Admin panel** at http://localhost:3001 (Express)
- Vite automatically proxies `/api` requests to the API server.

Open:
- Website: **http://localhost:3000**
- Admin panel: **http://localhost:3001/admin** (or http://localhost:3000/admin.html in dev)

### Alternative: Frontend only

```bash
npm run dev
```

Runs the Vite dev server on :3000 (forms simulate success; no database).

---

## 📦 How to Build for Production

```bash
npm run build
```

Builds both:
- `dist/index.html` — the public website
- `dist/admin.html` — the admin panel

### Run the production server (site + API + admin, single port)

```bash
npm start
```

Serves everything on **http://localhost:3000**:
- Website at `/`
- Admin panel at `/admin`
- API at `/api/...`
- SQLite database at `server/data/epsulegon.db`

---

## 🔐 Admin Panel

- **URL:** `/admin` (production) or `http://localhost:3001/admin` (dev)
- **Password:** the `ADMIN_PASSWORD` value from your `.env` file
- Session tokens last **12 hours**; signing out clears the token.

### What you can do

1. **Overview** — total/unread submissions, per-form counts, visitor counter.
2. **Submissions**
   - Filter by form type (Get Connected / Contact)
   - Search by name, email, phone, or message
   - Expand any row to read the full message & prayer request
   - Mark as read / unread, delete
   - **Export CSV** (opens in Excel; BOM + all columns)
3. **Events** — Add, edit, or delete events/special programmes. Changes appear on the website instantly.
4. **Sermons** — Add, edit, or delete sermons (title, series, speaker, scripture, image path, audio URL, key points, featured flag).

---

## 🔌 API Reference

Base URL: `http://<host>:<port>` (default 3000 in production, 3001 in dev).

### Public endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/content/events` | Live events list (JSON) |
| GET | `/api/content/sermons` | Live sermons list (JSON) |
| POST | `/api/submissions` | Save a form submission (Get Connected / Contact) |

**POST /api/submissions** — body:

```json
{
  "type": "connect",            // or "contact"
  "name": "Ama Mensah",
  "email": "ama@st.ug.edu.gh",
  "phone": "0244 000 111",
  "hall": "Volta Hall",         // connect only
  "level": "Level 100",         // connect only
  "interest": "hall-cell",      // connect only
  "message": "…",               // contact only
  "prayerRequest": "…"          // connect only (optional)
}
```

Rate limited to **5 submissions per 10 minutes per IP**.

### Admin endpoints (require `Authorization: Bearer <token>`)

| Method | Path | Description |
| --- | --- | --- |
| POST | `/api/auth/login` | `{ "password": "…" }` → `{ "token": "…" }` |
| GET | `/api/stats` | Submission + visitor statistics |
| GET | `/api/submissions` | List/search (`?type=`, `?q=`, `?limit=`, `?offset=`) |
| GET | `/api/submissions/export.csv?type=` | CSV download |
| PATCH | `/api/submissions/:id` | `{ "status": "read" \| "new" }` |
| DELETE | `/api/submissions/:id` | Delete a submission |
| POST | `/api/events` | Create event |
| PUT | `/api/events/:id` | Update event |
| DELETE | `/api/events/:id` | Delete event |
| POST | `/api/sermons` | Create sermon |
| PUT | `/api/sermons/:id` | Update sermon |
| DELETE | `/api/sermons/:id` | Delete sermon |

---

## 🗄️ Database

- Engine: **SQLite** — a single file, no server to install.
- Location: `server/data/epsulegon.db` (override with `DB_PATH` env).
- Tables:
  - `submissions` — all form submissions
  - `content` — events & sermons JSON payloads (seeded from `src/data/churchData.js` on first run)
  - `counters` — website visit counter
- **Backup:** simply copy the `.db` file. Restore = replace the file.

To re-seed content from the source code (e.g. after editing `churchData.js`):

```bash
# stop the server, then:
rm server/data/epsulegon.db
npm start   # recreates and re-seeds the database
```

---

## 🌐 How to Deploy

### Option 1: Full-stack deployment (recommended — forms + admin work)

Deploy the whole app to any Node.js host (Render, Railway, Fly.io, a VPS, cPanel Node.js app, etc.):

```bash
npm install
npm run build
ADMIN_PASSWORD=choose-a-strong-password npm start
```

Or create a `Procfile` / start command with:

```text
npm install && npm run build && npm start
```

A ready-made `Procfile` (`web: npm start`) and the `heroku-postbuild` script are already included for Heroku-style hosts.

Make sure your host sets:
- `ADMIN_PASSWORD` — admin password
- `PORT` — the port the platform assigns
- (recommended) `TOKEN_SECRET` — a random long string

### Option 2: Static-only deployment (Vercel / Netlify / GitHub Pages)

The website itself is fully static and can be deployed as before:

```bash
npm run build
# deploy the dist/ folder
```

Deployment configs are **already included**:

- **Vercel** — `vercel.json` (build, SPA rewrite, cache headers, admin noindex). Push to GitHub and import, or run `npx vercel --prod`.
- **Netlify** — `netlify.toml` (build, SPA fallback, 404 page, cache headers, commented API proxy). Push to GitHub and import, or run `npx netlify deploy --prod`.
- **GitHub Pages** — deploy `dist/` (see instructions below).

> ⚠️ Before deploying, replace the placeholder domain in `public/sitemap.xml` with your real domain (or delete the file).

**Important:** without the API running, forms are **not saved** (the site shows a friendly confirmation but data is lost). Two fixes:

1. Deploy the API on a Node host, then rebuild with:
   ```bash
   VITE_API_BASE=https://your-api.example.com npm run build
   ```
   and set `CORS_ORIGIN=https://your-website.example.com` on the API host.
2. Or just use **Option 1** — simpler.

### Option 3: Standalone single-file

```bash
node render-all.mjs
```

Produces `EPSU_Legon_Campus_Church.html` — a fully self-contained file (all CSS, JS, and images inline) that runs anywhere, even offline. Forms simulate success; the built-in static content is used.

---

## 📂 Project Structure

```text
├── index.html                  # Public website entry
├── admin.html                  # Admin panel entry (built to dist/admin.html)
├── server/
│   ├── index.js                # Express API + static server
│   ├── db.js                   # SQLite schema, queries, seeding
│   ├── auth.js                 # Password + token auth
│   └── data/epsulegon.db       # SQLite database (created at runtime)
├── src/
│   ├── data/churchData.js      # Central data store (fallbacks + seed)
│   ├── lib/api.js              # Site ↔ API helpers (with static fallback)
│   ├── admin/                  # Admin panel React app
│   │   ├── main.jsx
│   │   ├── AdminApp.jsx
│   │   └── api.js
│   ├── pages/                  # Website pages
│   └── components/             # Navbar, Footer, modals, etc.
├── public/
│   ├── images/                 # Static church images and leader portraits
│   ├── favicon.svg             # EPSU wine crest icon (browser tab)
│   ├── robots.txt              # Blocks crawlers from /admin
│   ├── sitemap.xml             # ⚠️ Replace example.com with your real domain first
│   └── 404.html                # On-brand 404 page (static hosts)
├── .env.example                # Environment variables template
├── .gitignore                  # Keeps secrets/build artifacts out of git
├── .editorconfig               # Consistent editor formatting
├── vercel.json                 # One-command Vercel static deployment
├── netlify.toml                # One-command Netlify deployment + SPA fallback
├── Procfile                    # Heroku / Procfile hosts (full-stack)
├── vite.config.js              # Vite + Tailwind + API proxy config
└── render-all.mjs              # Standalone single-file HTML generator
```

---

## ✏️ Updating Content & Leadership

### Via the Admin Panel (no coding)

- **Events** and **Sermons** → Admin panel → Events / Sermons. Changes go live instantly.

### Via code (static fallback + re-seed)

All texts, dates, executive names, sermons, and event schedules are centralized in:

```text
src/data/churchData.js
```

- **Executives & Patron:** update the `leadership` object.
- **Church Contact & Socials:** update `churchInfo.contact` (configured as `@epsulegonofficial`).
- **Gathering Times & Venues:** update the `services` array (House of Prayer / Midweek / Sunday Worship) or `events`.
- **Photo Gallery:** update `galleryItems`.

After editing, re-seed the database (see the Database section) and rebuild.

---

## 🎨 Changing the Logo

> **Note:** The current logo is **not an image file** — it is a text crest drawn in code (a wine-coloured rounded box that says `EPSU / LEGON`) in `src/components/Navbar.jsx`. There are two ways to change it:

### Option A: Use your own logo image (recommended)

1. Place your logo file in the images folder:
   ```text
   public/images/logo.png   (or logo.svg / logo.jpg)
   ```
2. Open `src/components/Navbar.jsx` and replace the crest block (around lines 64–70):
   ```jsx
   {/* Distinctive Wine & White Crest */}
   <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#7A1F3D] to-[#5A1630] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform flex-shrink-0 border border-[#96294D]">
     <div className="relative flex flex-col items-center justify-center">
       <span className="text-[13px] font-black tracking-tight leading-none">EPSU</span>
       <span className="text-[8px] font-bold tracking-widest uppercase text-[#F5E1E8] leading-none mt-0.5">LEGON</span>
     </div>
   </div>
   ```
   with:
   ```jsx
   {/* Custom Logo Image */}
   <img
     src="/images/logo.png"
     alt="EPSU Legon Logo"
     className="w-11 h-11 sm:w-12 sm:h-12 object-contain flex-shrink-0 group-hover:scale-105 transition-transform"
   />
   ```
   (Use `object-cover rounded-xl` instead of `object-contain` if your logo has a background and you want it to fill the box.)
3. To also update the browser-tab icon (favicon), edit the `<link rel="icon" ...>` line in `index.html`.

### Option B: Just change the text / colours of the current crest

Edit the two `<span>` lines inside the crest block in `src/components/Navbar.jsx`:
- `EPSU` → change the text or size (`text-[13px]`)
- `LEGON` → change the text or size (`text-[8px]`)
- Wine gradient `from-[#7A1F3D] to-[#5A1630]` → swap in any colours

The footer wordmark (`EPSU LEGON` heading) lives in `src/components/Footer.jsx`.

---

## 📱 Connect With EPSU Legon

- **Instagram:** [@epsulegonofficial](https://instagram.com/epsulegonofficial)
- **YouTube:** [@epsulegonofficial](https://youtube.com/@epsulegonofficial)
- **X (Twitter):** [@epsulegonofficial](https://twitter.com/epsulegonofficial)
- **TikTok:** [@epsulegonofficial](https://tiktok.com/@epsulegonofficial)
- **Venue:** Sarbah Chapel, Mensah Sarbah Hall, University of Ghana, Legon Campus
- **Gatherings:** House of Prayer — Mon 8:00 PM (Sarbah Field / Athletic Oval) • Midweek — Thu 8:00–9:30 PM (SRC Union / Jean Nelson TV Room) • Sunday Worship — 10:30 AM (Sarbah Chapel)
