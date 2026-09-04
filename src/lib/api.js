// Client-side helpers for talking to the EPSU Legon backend.
// Every call falls back gracefully when the API is not running
// (e.g. when the site is opened as a static file), so the site
// never breaks — forms just record locally like before.

import React from 'react';
import { events as staticEvents, sermons as staticSermons } from '../data/churchData';

// Optional: point the site at an API hosted elsewhere (set VITE_API_BASE at build time).
// Leave empty for same-origin (the default setup, where Express serves the site and the API).
const API_BASE = (import.meta.env.VITE_API_BASE || '').replace(/\/$/, '');

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

// ---------------------------------------------------------------------------
// API availability check — re-checks every 60 seconds so a backend that
// comes back online after a cold start is detected without a page reload.
// ---------------------------------------------------------------------------
let apiAvailable = null;
let apiLastChecked = 0;
const API_CHECK_TTL = 60_000; // 60 seconds

export async function isApiAvailable() {
  const now = Date.now();
  if (apiAvailable !== null && now - apiLastChecked < API_CHECK_TTL) {
    return apiAvailable;
  }
  try {
    await request('/api/health');
    apiAvailable = true;
  } catch {
    apiAvailable = false;
  }
  apiLastChecked = Date.now();
  return apiAvailable;
}

// ---------------------------------------------------------------------------
// Forms
// ---------------------------------------------------------------------------
export async function submitForm(type, data) {
  try {
    await request('/api/submissions', { method: 'POST', body: JSON.stringify({ type, ...data }) });
    return { ok: true, saved: true };
  } catch (err) {
    if (err.status === 429) throw new Error('Too many submissions right now — please try again in a few minutes.');
    if (err.status === 400) throw err;
    // Backend not running: fall back to "demo mode" so visitors still get
    // a friendly confirmation.
    return { ok: true, saved: false };
  }
}

// ---------------------------------------------------------------------------
// Content (events & sermons) — live from the API with static fallback
// ---------------------------------------------------------------------------
export async function fetchContent(section) {
  try {
    const res = await request(`/api/content/${section}`);
    if (Array.isArray(res.items) && res.items.length > 0) return res.items;
    throw new Error('empty');
  } catch {
    return section === 'sermons' ? staticSermons : staticEvents;
  }
}

// React hook: returns live content or the built-in static fallback.
export function useLiveContent(section) {
  const [items, setItems] = React.useState(() =>
    section === 'sermons' ? staticSermons : staticEvents
  );
  const [live, setLive] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    fetchContent(section).then((res) => {
      if (!cancelled) {
        setItems(res);
        setLive(true);
      }
    });
    return () => { cancelled = true; };
  }, [section]);

  return { items, live };
}
