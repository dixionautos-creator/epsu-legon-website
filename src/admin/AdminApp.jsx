import React, { useState, useEffect, useCallback } from 'react';
import { api, getToken, setToken, submissionLabel } from './api.js';

// ---------------------------------------------------------------------------
// Small UI helpers
// ---------------------------------------------------------------------------
function WineBadge({ children }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7A1F3D] to-[#5A1630] text-white flex items-center justify-center shadow text-[10px] font-black tracking-tight">
        EPSU
      </div>
      <div>
        <p className="text-sm font-extrabold text-[#5A1630] leading-none">EPSU Legon</p>
        <p className="text-[10px] font-semibold text-[#8A6D76] tracking-wide mt-0.5">ADMIN PANEL</p>
      </div>
    </div>
  );
}

function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="block text-xs font-bold text-[#4A3E43] mb-1.5">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-[#8A6D76] mt-1">{hint}</span>}
    </label>
  );
}

const inputCls = "w-full px-3.5 py-2.5 rounded-xl border border-[#E7DDE1] text-sm outline-none focus:border-[#7A1F3D] focus:ring-1 focus:ring-[#7A1F3D] bg-white";
const btnPrimary = "px-4 py-2 rounded-xl bg-[#7A1F3D] hover:bg-[#5A1630] text-white text-xs font-bold shadow transition-colors";
const btnGhost = "px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors";
const btnDanger = "px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-[11px] font-bold transition-colors";

// Spinner border: use border-4 (border-3 doesn't exist in Tailwind)
function Spinner({ label }) {
  return (
    <div className="py-14 text-center">
      <div className="w-8 h-8 border-4 border-[#F2DEE4] border-t-[#7A1F3D] rounded-full animate-spin mx-auto" />
      <p className="text-xs text-[#736369] mt-3">{label || 'Loading…'}</p>
    </div>
  );
}

function EmptyState({ text }) {
  return (
    <div className="py-14 text-center">
      <p className="text-sm font-semibold text-[#736369]">{text}</p>
      <p className="text-xs text-[#A08C94] mt-1">Nothing here yet.</p>
    </div>
  );
}

function Card({ children, className = '' }) {
  return <div className={`bg-white rounded-2xl border border-[#F2DEE4] shadow-sm ${className}`}>{children}</div>;
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto py-10" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl border border-[#EDE5E8]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
          <h3 className="text-base font-extrabold text-[#5A1630]">{title}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors" aria-label="Close">
            ✕
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function ConfirmDialog({ title, message, onConfirm, onCancel, busy }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onCancel}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 border border-[#EDE5E8]" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-base font-extrabold text-[#5A1630]">{title}</h3>
        <p className="text-sm text-[#736369] mt-2">{message}</p>
        <div className="flex justify-end gap-2 mt-6">
          <button className={btnGhost} onClick={onCancel} disabled={busy}>Cancel</button>
          <button className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold disabled:opacity-50" onClick={onConfirm} disabled={busy}>
            {busy ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Login
// ---------------------------------------------------------------------------
function Login({ onSuccess }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await api.login(password);
      setToken(res.token);
      onSuccess();
    } catch (err) {
      setError(err.message === 'unauthorized' ? 'Incorrect password.' : err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#5A1630] via-[#7A1F3D] to-[#3D0B1C] px-4">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="flex justify-center mb-6">
            <WineBadge />
          </div>
          <h1 className="text-xl font-extrabold text-[#5A1630] text-center">Sign in to the Admin Panel</h1>
          <p className="text-xs text-[#736369] text-center mt-1 mb-6">
            Manage form submissions, events & sermons for the EPSU Legon website.
          </p>
          <form onSubmit={submit} className="space-y-4">
            <Field label="Admin Password">
              <input
                type="password"
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                className={inputCls}
              />
            </Field>
            {error && <p className="text-xs font-semibold text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
            <button type="submit" disabled={busy || !password} className="w-full py-3 rounded-xl bg-[#7A1F3D] hover:bg-[#5A1630] text-white text-sm font-bold shadow transition-colors disabled:opacity-50">
              {busy ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
          <p className="text-[11px] text-[#A08C94] text-center mt-5">
            The password is set via the <code className="bg-stone-100 px-1 rounded">ADMIN_PASSWORD</code> environment variable.
          </p>
        </div>
        <p className="text-center text-[11px] text-[#F5E1E8]/70 mt-4">
          Evangelical Presbyterian Students' Union – Legon • One in Christ
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Overview tab
// ---------------------------------------------------------------------------
const EMPTY_STATS = { total: 0, unread: 0, connect: 0, contact: 0, visits: 0 };

function Overview({ stats, onGoTo }) {
  // Guard: stats can be null while loading or if the fetch failed
  if (!stats) return <Spinner label="Loading overview…" />;

  const cards = [
    { label: 'Total Submissions', value: stats.total, accent: 'text-[#7A1F3D]', onClick: () => onGoTo('submissions') },
    { label: 'Unread', value: stats.unread, accent: 'text-[#B45309]', onClick: () => onGoTo('submissions') },
    { label: 'Get Connected', value: stats.connect, accent: 'text-[#15803D]', onClick: () => onGoTo('submissions') },
    { label: 'Contact Messages', value: stats.contact, accent: 'text-[#1D4ED8]', onClick: () => onGoTo('submissions') },
  ];
  return (
    <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <Card key={c.label} className="p-5 cursor-pointer hover:border-[#7A1F3D]/40 transition-colors" >
            <button onClick={c.onClick} className="w-full text-left">
              <p className={`text-3xl font-black ${c.accent}`}>{c.value}</p>
              <p className="text-xs font-semibold text-[#736369] mt-1">{c.label}</p>
            </button>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#7A1F3D] mb-1">Website Visitors</p>
        <p className="text-2xl font-black text-[#5A1630]">{stats.visits ?? 0}</p>
        <p className="text-[11px] text-[#8A6D76] mt-1">Recorded since the API server was first started.</p>
      </Card>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Submissions tab
// ---------------------------------------------------------------------------
function SubmissionsTab({ onRequireLogin }) {
  const [type, setType] = useState('');
  const [q, setQ] = useState('');
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.submissions({ type: type || null, q: q || null, limit: 200 });
      setRows(res.rows);
      setTotal(res.total);
      setError('');
    } catch (err) {
      if (err.message === 'unauthorized') onRequireLogin();
      else setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [type, q, onRequireLogin]);

  useEffect(() => { load(); }, [load]);

  const mark = async (id, status) => {
    try {
      await api.setSubmissionStatus(id, status);
      setRows((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
    } catch (err) {
      if (err.message === 'unauthorized') onRequireLogin();
    }
  };

  const remove = async () => {
    try {
      await api.deleteSubmission(confirmId);
      setRows((r) => r.filter((x) => x.id !== confirmId));
      setTotal((t) => t - 1);
      setConfirmId(null);
    } catch (err) {
      if (err.message === 'unauthorized') onRequireLogin();
      setConfirmId(null);
    }
  };

  const exportCsv = async () => {
    try {
      const res = await fetch(api.exportUrl(type), { headers: { Authorization: `Bearer ${getToken()}` } });
      if (!res.ok) throw new Error('Export failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `epsulegon-submissions-${type || 'all'}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.message);
    }
  };

  const typeColor = (t) =>
    t === 'connect' ? 'bg-[#FAF4F6] text-[#7A1F3D] border-[#F2DEE4]' : 'bg-blue-50 text-[#1D4ED8] border-blue-100';

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <select value={type} onChange={(e) => setType(e.target.value)} className="px-3 py-2 rounded-xl border border-[#E7DDE1] text-xs font-semibold bg-white outline-none">
            <option value="">All types ({total})</option>
            <option value="connect">Get Connected</option>
            <option value="contact">Contact Messages</option>
          </select>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name, email, phone, message…"
            className="px-3.5 py-2 rounded-xl border border-[#E7DDE1] text-sm outline-none focus:border-[#7A1F3D] w-full sm:w-72"
          />
        </div>
        <button onClick={exportCsv} className={btnPrimary}>
          ⬇ Export CSV
        </button>
      </div>

      {error && <p className="text-xs font-semibold text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

      {loading ? (
        <Spinner label="Loading submissions…" />
      ) : rows.length === 0 ? (
        <EmptyState text="No submissions yet" />
      ) : (
        <Card>
          <ul className="divide-y divide-stone-100">
            {rows.map((r) => (
              <li key={r.id} className="px-4 sm:px-5 py-3.5">
                <div className="flex items-center justify-between gap-3 cursor-pointer" onClick={() => setExpanded(expanded === r.id ? null : r.id)}>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${typeColor(r.type)}`}>{submissionLabel(r.type)}</span>
                      <span className="text-sm font-bold text-[#1C1518] truncate">{r.name}</span>
                      {r.status === 'new' && <span className="w-2 h-2 rounded-full bg-[#B45309] inline-block" title="Unread" />}
                    </div>
                    <p className="text-[11px] text-[#736369] mt-0.5 truncate">{r.email || 'no email'} • {r.phone || 'no phone'} • {r.created_at}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {r.status === 'new' ? (
                      <button className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-[11px] font-semibold text-stone-600" onClick={(e) => { e.stopPropagation(); mark(r.id, 'read'); }}>Mark read</button>
                    ) : (
                      <button className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-[11px] font-semibold text-stone-600" onClick={(e) => { e.stopPropagation(); mark(r.id, 'new'); }}>Mark unread</button>
                    )}
                    <button className={btnDanger} onClick={(e) => { e.stopPropagation(); setConfirmId(r.id); }}>Delete</button>
                  </div>
                </div>
                {expanded === r.id && (
                  <div className="mt-3 pt-3 border-t border-stone-100 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div><span className="font-bold text-[#736369] block">Hall / Hostel</span>{r.hall || '—'}</div>
                    <div><span className="font-bold text-[#736369] block">Level</span>{r.level || '—'}</div>
                    <div><span className="font-bold text-[#736369] block">Interest</span>{r.interest || '—'}</div>
                    {r.message && <div className="md:col-span-2"><span className="font-bold text-[#736369] block">Message</span><p className="text-[#4A3E43] leading-relaxed whitespace-pre-wrap">{r.message}</p></div>}
                    {r.prayer_request && <div className="md:col-span-2"><span className="font-bold text-[#736369] block">Prayer Request</span><p className="text-[#4A3E43] leading-relaxed whitespace-pre-wrap">{r.prayer_request}</p></div>}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Card>
      )}

      {confirmId && (
        <ConfirmDialog
          title="Delete submission?"
          message="This will permanently remove the submission. This cannot be undone."
          onConfirm={remove}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Events & Sermons managers (shared CRUD machinery)
// ---------------------------------------------------------------------------
const EMPTY_EVENT = {
  title: '', category: 'Prayer', date: '', time: '', location: '', speaker: '',
  highlight: '', shortDesc: '', isWhatsAppNotice: false,
};
const EMPTY_SERMON = {
  title: '', series: '', speaker: '', role: '', date: '', scripture: '', duration: '',
  image: '/images/patron-full.jpg', audioUrl: '', videoUrl: '', featured: false,
  description: '', keyPoints: [],
};

function ContentTab({ kind, onRequireLogin }) {
  const isEvent = kind === 'events';
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | { original, draft, isNew }
  const [confirmId, setConfirmId] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const label = isEvent ? 'Event' : 'Sermon';

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const res = isEvent ? await api.events() : await api.sermons();
      setItems(res.items || []);
      setError('');
    } catch (err) {
      if (err.message === 'unauthorized') onRequireLogin();
      else setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [isEvent, onRequireLogin]);

  useEffect(() => { load(); }, [load]);

  const baseDraft = () => (isEvent ? { ...EMPTY_EVENT } : { ...EMPTY_SERMON });

  const openNew = () => setEditing({ draft: baseDraft(), isNew: true });
  const openEdit = (item) => setEditing({ draft: { ...item }, isNew: false });

  const save = async () => {
    setSaving(true);
    setError('');
    try {
      const payload = { ...editing.draft };
      if (!isEvent) payload.keyPoints = String(payload.keyPoints || '')
        .split('\n').map((s) => s.trim()).filter(Boolean);
      let next;
      if (editing.isNew) {
        next = isEvent ? await api.createEvent(payload) : await api.createSermon(payload);
      } else {
        next = isEvent ? await api.updateEvent(editing.draft.id, payload) : await api.updateSermon(editing.draft.id, payload);
      }
      setItems(next.items || []);
      setEditing(null);
    } catch (err) {
      if (err.message === 'unauthorized') onRequireLogin();
      else setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    try {
      const next = isEvent ? await api.deleteEvent(confirmId) : await api.deleteSermon(confirmId);
      setItems(next.items || []);
      setConfirmId(null);
    } catch (err) {
      if (err.message === 'unauthorized') onRequireLogin();
      setConfirmId(null);
    }
  };

  const set = (key, value) => setEditing((e) => ({ ...e, draft: { ...e.draft, [key]: value } }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-[#736369] font-semibold">{items.length} {isEvent ? 'events' : 'sermons'} on the website</p>
        <button onClick={openNew} className={btnPrimary}>+ Add {label}</button>
      </div>
      {error && <p className="text-xs font-semibold text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
      {loading ? (
        <Spinner label={`Loading ${isEvent ? 'events' : 'sermons'}…`} />
      ) : items.length === 0 ? (
        <EmptyState text={`No ${isEvent ? 'events' : 'sermons'} yet`} />
      ) : (
        <Card>
          <ul className="divide-y divide-stone-100">
            {items.map((item) => (
              <li key={item.id} className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#1C1518] truncate">{item.title}</p>
                  <p className="text-[11px] text-[#736369] mt-0.5 truncate">
                    {item.date || '—'}{item.time ? ` • ${item.time}` : ''} {!isEvent && item.speaker ? ` • ${item.speaker}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button className={btnGhost} onClick={() => openEdit(item)}>Edit</button>
                  <button className={btnDanger} onClick={() => setConfirmId(item.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {editing && (
        <Modal title={`${editing.isNew ? 'Add' : 'Edit'} ${label}`} onClose={() => setEditing(null)}>
          <div className="space-y-4">
            <Field label="Title *">
              <input className={inputCls} value={editing.draft.title || ''} onChange={(e) => set('title', e.target.value)} placeholder={isEvent ? 'e.g. Freshers Welcome Night' : 'e.g. Rooted in Faith, Thriving on Campus'} />
            </Field>

            {isEvent ? (
              <>
                <Field label="Category">
                  <select className={inputCls} value={editing.draft.category || 'Prayer'} onChange={(e) => set('category', e.target.value)}>
                    <option>Prayer</option>
                    <option>Discipleship</option>
                    <option>Regular Services</option>
                    <option>Special Programmes</option>
                  </select>
                </Field>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Date"><input className={inputCls} value={editing.draft.date || ''} onChange={(e) => set('date', e.target.value)} placeholder="Every Sunday / Aug 23, 2026" /></Field>
                  <Field label="Time"><input className={inputCls} value={editing.draft.time || ''} onChange={(e) => set('time', e.target.value)} placeholder="10:30 AM" /></Field>
                </div>
                <Field label="Location"><input className={inputCls} value={editing.draft.location || ''} onChange={(e) => set('location', e.target.value)} placeholder="Sarbah Chapel, Legon" /></Field>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Speaker"><input className={inputCls} value={editing.draft.speaker || ''} onChange={(e) => set('speaker', e.target.value)} /></Field>
                  <Field label="Highlight"><input className={inputCls} value={editing.draft.highlight || ''} onChange={(e) => set('highlight', e.target.value)} placeholder="e.g. Celebration & Divine Encounter" /></Field>
                </div>
                <Field label="Short Description"><textarea rows={3} className={inputCls} value={editing.draft.shortDesc || ''} onChange={(e) => set('shortDesc', e.target.value)} /></Field>
                <label className="flex items-center gap-2 text-sm font-semibold text-[#4A3E43] cursor-pointer">
                  <input type="checkbox" checked={!!editing.draft.isWhatsAppNotice} onChange={(e) => set('isWhatsAppNotice', e.target.checked)} className="accent-[#7A1F3D] w-4 h-4" />
                  Details are communicated on the WhatsApp page
                </label>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Series"><input className={inputCls} value={editing.draft.series || ''} onChange={(e) => set('series', e.target.value)} /></Field>
                  <Field label="Date"><input className={inputCls} value={editing.draft.date || ''} onChange={(e) => set('date', e.target.value)} placeholder="August 23, 2026" /></Field>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Speaker"><input className={inputCls} value={editing.draft.speaker || ''} onChange={(e) => set('speaker', e.target.value)} /></Field>
                  <Field label="Role"><input className={inputCls} value={editing.draft.role || ''} onChange={(e) => set('role', e.target.value)} placeholder="Chaplain – E.P. Church Legon" /></Field>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Scripture"><input className={inputCls} value={editing.draft.scripture || ''} onChange={(e) => set('scripture', e.target.value)} placeholder="Colossians 2:6-7" /></Field>
                  <Field label="Duration"><input className={inputCls} value={editing.draft.duration || ''} onChange={(e) => set('duration', e.target.value)} placeholder="42 mins" /></Field>
                </div>
                <Field label="Image path" hint="Relative URL inside /public/images, e.g. /images/patron-full.jpg">
                  <input className={inputCls} value={editing.draft.image || ''} onChange={(e) => set('image', e.target.value)} />
                </Field>
                <Field label="Audio URL" hint="Optional link to the audio file (mp3).">
                  <input className={inputCls} value={editing.draft.audioUrl || ''} onChange={(e) => set('audioUrl', e.target.value)} placeholder="https://…/sermon.mp3" />
                </Field>
                <Field label="Video URL" hint="Optional YouTube or Vimeo link (e.g. https://youtu.be/ID or https://vimeo.com/ID).">
                  <input className={inputCls} value={editing.draft.videoUrl || ''} onChange={(e) => set('videoUrl', e.target.value)} placeholder="https://youtu.be/…" />
                </Field>
                <Field label="Description"><textarea rows={3} className={inputCls} value={editing.draft.description || ''} onChange={(e) => set('description', e.target.value)} /></Field>
                <Field label="Key Points" hint="One point per line.">
                  <textarea rows={4} className={inputCls} value={(editing.draft.keyPoints || []).join('\n')} onChange={(e) => set('keyPoints', e.target.value)} />
                </Field>
                <label className="flex items-center gap-2 text-sm font-semibold text-[#4A3E43] cursor-pointer">
                  <input type="checkbox" checked={!!editing.draft.featured} onChange={(e) => set('featured', e.target.checked)} className="accent-[#7A1F3D] w-4 h-4" />
                  Featured sermon (shown first on the site)
                </label>
              </>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button className={btnGhost} onClick={() => setEditing(null)}>Cancel</button>
              <button className={btnPrimary} onClick={save} disabled={saving || !editing.draft.title?.trim()}>
                {saving ? 'Saving…' : editing.isNew ? `Add ${label}` : 'Save Changes'}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {confirmId && (
        <ConfirmDialog
          title={`Delete this ${isEvent ? 'event' : 'sermon'}?`}
          message="It will be removed from the website immediately. This cannot be undone."
          onConfirm={remove}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main app shell
// ---------------------------------------------------------------------------
export default function AdminApp() {
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    (async () => {
      if (getToken()) {
        try {
          const s = await api.stats();
          setStats(s);
          setAuthed(true);
        } catch {
          setToken('');
        }
      }
      setChecking(false);
    })();
  }, []);

  const logout = () => {
    setToken('');
    setAuthed(false);
    setTab('overview');
  };

  const requireLogin = useCallback(() => {
    setToken('');
    setAuthed(false);
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FDFBFB]">
        <Spinner label="Checking session…" />
      </div>
    );
  }

  if (!authed) return (
    <Login onSuccess={async () => {
      // Fetch stats right after login so Overview never receives null
      try {
        const s = await api.stats();
        setStats(s);
      } catch {
        setStats(EMPTY_STATS);
      }
      setAuthed(true);
      setTab('overview');
    }} />
  );

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'submissions', label: 'Submissions' },
    { id: 'events', label: 'Events' },
    { id: 'sermons', label: 'Sermons' },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBFB]">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#5A1630] via-[#7A1F3D] to-[#3D0B1C] text-white sticky top-0 z-40 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <WineBadge />
          <div className="flex items-center gap-3">
            {stats && <span className="hidden sm:block text-[11px] font-semibold text-[#F5E1E8]/80">{stats.unread} unread</span>}
            <button onClick={logout} className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold transition-colors">
              Sign out
            </button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <nav className="flex gap-1 overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-colors whitespace-nowrap ${
                  tab === t.id ? 'bg-[#FDFBFB] text-[#7A1F3D]' : 'text-[#F5E1E8]/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {tab === 'overview' && <Overview stats={stats} onGoTo={setTab} />}
        {tab === 'submissions' && <SubmissionsTab onRequireLogin={requireLogin} />}
        {tab === 'events' && <ContentTab kind="events" onRequireLogin={requireLogin} />}
        {tab === 'sermons' && <ContentTab kind="sermons" onRequireLogin={requireLogin} />}
      </main>

      <footer className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 text-center text-[11px] text-[#A08C94]">
        EPSU Legon Admin • One in Christ, At peace with all
      </footer>
    </div>
  );
}
