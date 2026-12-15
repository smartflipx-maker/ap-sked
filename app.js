(function () {
'use strict';

/* ---------- constants ---------- */
var KEY = 'apsked.v1';
var VER = '1.6';
var PUBURL = 'https://smartflipx-maker.github.io/ap-sked/';
var VKEY = 'apsked.view';
var BK = ['hem', 'uri', 'che', 'ed', 'er'];
var VM = null;
var DEFTEST = 'Test from AP Sked. If you can read this, notifications are working.';
var BENCH = {
  hem: { n: 'Hematology Bench', s: 'HEM', c: '#E11D48', campus: 'tampa', label: 'Hematology Bench (Tampa)' },
  uri: { n: 'Urinalysis Bench', s: 'URI', c: '#D97706', campus: 'tampa', label: 'Urinalysis Bench (Tampa)' },
  che: { n: 'Chemistry Bench', s: 'CHE', c: '#2563EB', campus: 'tampa', label: 'Chemistry Bench (Tampa)' },
  ed: { n: 'ED', s: 'ED', c: '#7C3AED', campus: 'tampa', label: 'ED (Tampa) • Solo coverage', solo: true },
  er: { n: 'ER', s: 'ER', c: '#0D9488', campus: 'northdale', label: 'ER (Northdale) • Solo coverage', solo: true }
};
var TAMPA = ['hem', 'uri', 'che', 'ed'];
var OFFC = '#94A3B8', PUC = '#DB2777', XC = '#EA580C';
var DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
var DOWL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

var IC = {
  home: 'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  cal: 'M4 5h16v16H4zM4 10h16M9 3v4M15 3v4',
  list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  pencil: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  left: 'M15 18l-6-6 6-6', right: 'M9 18l6-6-6-6', check: 'M20 6L9 17l-5-5', x: 'M18 6L6 18M6 6l12 12', plus: 'M12 5v14M5 12h14',
  flask: 'M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3',
  login: 'M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
  clock: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  send: 'M22 2L11 13M22 2l-7 20-4-9-9-4z',
  help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  refresh: 'M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5',
  plus2: 'M12 8v8M8 12h8M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  trash: 'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  unlock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 7.5-2',
  file: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h8',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM19 19v2H6',
  video: 'M3 6h12v12H3zM15 10l6-3v10l-6-3',
  play: 'M7 4l13 8-13 8z',
  image: 'M4 4h16v16H4zM4 15l4-4 5 5 3-3 4 4M9 8h.01'
};
function ic(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + IC[n] + '"/></svg>'; }

/* ---------- helpers ---------- */
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function pd(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function addD(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, d.getHours(), d.getMinutes()); }
function at(ds, hm) { var p = hm.split(':'); var d = pd(ds); d.setHours(+p[0], +p[1], 0, 0); return d; }
function hm12(d) { var h = d.getHours(), m = d.getMinutes(), ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return pad(h) + ':' + pad(m) + ' ' + ap; }
function t12(hm) { var p = hm.split(':'); var d = new Date(); d.setHours(+p[0], +p[1], 0, 0); return hm12(d); }
function hmOf(d) { return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function dtl(d) { return ymd(d) + 'T' + hmOf(d); }
function dur(min) { min = Math.max(0, Math.round(min)); return Math.floor(min / 60) + 'h ' + pad(min % 60) + 'm'; }
function hrs(min) { return (min / 60).toFixed(1); }
function dayLabel(ds) { var d = pd(ds); return DOW[d.getDay()] + ', ' + MON[d.getMonth()].slice(0, 3) + ' ' + d.getDate(); }
function shortDate(ds) { var d = pd(ds); return MON[d.getMonth()].slice(0, 3) + ' ' + d.getDate(); }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function now() { return new Date(); }
function lastSunday() { var d = now(); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - d.getDay()); return ymd(d); }
function standalone() { return window.navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches); }

/* ---------- state ---------- */
function defaults() {
  return {
    settings: { name: '', receiver: '', token: '', chatId: '', periodStart: lastSunday(), pAnch: null, periodSet: false, target: 72, breakMin: 30, graceMin: 15, defStart: '19:00', defEnd: '07:30', testText: DEFTEST },
    schedule: {}, days: {}, extras: [], pickups: [], log: [], reports: [],
    ui: { tourDone: false, walkDone: false, checkHidden: false, installHidden: false, installed: false, hintCal: false }
  };
}
var S = load();
function load() {
  var d = defaults();
  try {
    var r = JSON.parse(localStorage.getItem(KEY));
    if (r && r.settings) {
      for (var k in d) if (!(k in r)) r[k] = d[k];
      for (var s in d.settings) if (!(s in r.settings)) r.settings[s] = d.settings[s];
      for (var u in d.ui) if (!(u in r.ui)) r.ui[u] = d.ui[u];
      return r;
    }
  } catch (e) {}
  return d;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save. Storage may be full or blocked.'); } }

/* ---------- shift math ---------- */
function sched(ds) { return S.schedule[ds]; }
function win(ds) {
  var s = sched(ds);
  if (!s || s.type !== 'work') return null;
  var st = at(ds, s.start), en = at(ds, s.end);
  if (en <= st) en = addD(en, 1);
  return { st: st, en: en };
}
function brk() { return +S.settings.breakMin || 0; }
function shiftState(ds, t) {
  var w = win(ds); if (!w) return null;
  t = t || now();
  var r = S.days[ds] || {};
  var inT = r.in ? new Date(r.in) : null, outT = r.out ? new Date(r.out) : null;
  var graceEnd = new Date(w.en.getTime() + (+S.settings.graceMin || 0) * 60000);
  var st = inT || w.st, en = null, status;
  if (outT) { status = 'done'; en = outT; }
  else if (t >= graceEnd) { status = 'auto'; en = w.en; }
  else if (inT) status = 'on';
  else status = 'ready';
  var final = !!en;
  var effSt = st < w.st ? w.st : st, effEn = en && en > w.en ? w.en : en;
  var paid = final ? Math.max(0, (effEn - effSt) / 60000 - brk()) : 0;
  var schedPaid = Math.max(0, (w.en - w.st) / 60000 - brk());
  return { ds: ds, w: w, r: r, inT: inT, outT: outT, st: st, en: en, status: status, final: final, paid: paid, schedPaid: schedPaid, graceEnd: graceEnd };
}
function homeShift(t) {
  var y = ymd(addD(t, -1)), td = ymd(t);
  var sy = shiftState(y, t);
  if (sy && (sy.status === 'on' || sy.status === 'ready')) return y;
  if (sy && sy.status === 'done' && sy.outT && (t - sy.outT) < 4 * 3600000) return y;
  return td;
}
function dnum(ds) { var p = ds.split('-'); return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000); }
function dfrom(n) { var d = new Date(n * 86400000); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
function validDs(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); }
function anchors() {
  var a = (S.settings.pAnch || []).filter(function (x) { return x && validDs(x.start); });
  if (!a.length) a = [{ start: validDs(S.settings.periodStart) ? S.settings.periodStart : lastSunday(), len: 14 }];
  return a.slice().sort(function (x, y) { return dnum(x.start) - dnum(y.start); });
}
function periodDs(ds) {
  var d = dnum(ds), A = anchors(), i = -1, st, len, nxt = Infinity;
  for (var k = 0; k < A.length; k++) if (dnum(A[k].start) <= d) i = k;
  if (i < 0) { var f = dnum(A[0].start); st = f - Math.ceil((f - d) / 14) * 14; len = 14; nxt = f; }
  else {
    st = dnum(A[i].start); len = Math.max(1, +A[i].len || 14);
    if (i + 1 < A.length) nxt = dnum(A[i + 1].start);
    if (d >= st + len) { st += len; len = 14; st += Math.floor((d - st) / 14) * 14; }
  }
  var en = Math.min(st + len - 1, nxt - 1);
  return { stDs: dfrom(st), enDs: dfrom(en), st: pd(dfrom(st)), en: pd(dfrom(en)), n: en - st + 1 };
}
function periodFor(date) { return periodDs(ymd(date)); }
function periodNext(per) { return periodDs(dfrom(dnum(per.enDs) + 1)); }
function periodPrev(per) { return periodDs(dfrom(dnum(per.stDs) - 1)); }
function totals(per) {
  var t = { sched: 0, actual: 0, extra: 0, pick: 0, nSched: 0, avg: 720 };
  var tn = now();
  for (var i = 0; i < per.n; i++) {
    var ds = ymd(addD(per.st, i));
    var ss = shiftState(ds, tn);
    if (!ss) continue;
    t.sched += ss.schedPaid; t.nSched++;
    if (ss.final) t.actual += ss.paid;
  }
  var a = per.stDs, b = per.enDs;
  S.extras.forEach(function (x) { if (x.date >= a && x.date <= b) t.extra += x.minutes; });
  S.pickups.forEach(function (x) { if (x.date >= a && x.date <= b) t.pick += x.minutes; });
  t.total = t.actual + t.extra + t.pick;
  t.target = (+S.settings.target || 0) * 60;
  t.left = Math.max(0, t.target - t.total);
  if (t.nSched) t.avg = t.sched / t.nSched;
  t.shiftsLeft = t.avg > 0 ? Math.ceil(t.left / t.avg) : 0;
  t.pct = t.target ? Math.min(100, t.total / t.target * 100) : 0;
  return t;
}
function curPeriodTotals() { return totals(periodFor(now())); }
function resolveOut(ds, hm) {
  var w = win(ds), r = S.days[ds] || {};
  var st = r.in ? new Date(r.in) : w.st;
  st = new Date(st.getFullYear(), st.getMonth(), st.getDate(), st.getHours(), st.getMinutes());
  var d = at(ds, hm);
  while (d < st) d = addD(d, 1);
  return d;
}
function resolveIn(ds, hm) {
  var w = win(ds), d = at(ds, hm);
  if (w.st - d > 8 * 3600000) d = addD(d, 1);
  return d;
}

/* ---------- telegram ---------- */
function who() { return S.settings.name ? esc(S.settings.name) : 'She'; }
function hoursBlock() {
  var t = curPeriodTotals();
  return '\n\n📊 <b>BIWEEKLY HOURS</b>\nProgress: ' + hrs(t.total) + ' / ' + hrs(t.target) + ' hrs (' + t.pct.toFixed(1) + '%)\nHours left: ' + hrs(t.left) + ' hrs (' + t.shiftsLeft + ' shift' + (t.shiftsLeft === 1 ? '' : 's') + ')';
}
function foot() { return '\n\n<i>Sent via AP Sked</i>'; }
function entry(type, title, detail, html) {
  var e = { id: uid(), ts: Date.now(), type: type, title: title, detail: detail || '', html: html || '', status: html ? 'queued' : 'local' };
  S.log.unshift(e);
  if (S.log.length > 400) S.log.length = 400;
  save();
  return e;
}
var inflight = {};
function deliver(e) {
  if (!e.html) return Promise.resolve();
  if (inflight[e.id]) return inflight[e.id];
  if (!S.settings.token || !S.settings.chatId) { e.status = 'unsent'; save(); return Promise.resolve(); }
  if (navigator.onLine === false) { e.status = 'queued'; save(); return Promise.resolve(); }
  var p = fetch('https://api.telegram.org/bot' + encodeURIComponent(S.settings.token.trim()) + '/sendMessage', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: S.settings.chatId.trim(), text: e.html, parse_mode: 'HTML' })
  }).then(function (r) { return r.json(); }).then(function (j) {
    if (j && j.ok) { e.status = 'sent'; e.err = ''; }
    else { e.status = (j && j.error_code >= 400 && j.error_code < 500 && j.error_code !== 429) ? 'failed' : 'queued'; e.err = (j && j.description) || 'Telegram refused the message'; }
    save();
  }).catch(function () { e.status = 'queued'; e.err = 'No connection'; save(); });
  inflight[e.id] = p;
  p.then(function () { delete inflight[e.id]; });
  return p;
}
function push(type, title, detail, html) {
  var e = entry(type, title, detail, html);
  return deliver(e).then(function () { render(); return e; });
}
var flushing = false;
function flush() {
  if (flushing) return Promise.resolve();
  var q = S.log.filter(function (e) { return e.status === 'queued' && !inflight[e.id]; }).reverse();
  if (!q.length) return Promise.resolve();
  flushing = true;
  var p = Promise.resolve();
  q.forEach(function (e) { p = p.then(function () { if (e.status === 'queued') return deliver(e); }); });
  return p.then(function () { flushing = false; render(); }, function () { flushing = false; });
}
function queuedCount() { return S.log.filter(function (e) { return e.status === 'queued'; }).length; }
function connState() {
  if (!S.settings.token || !S.settings.chatId) return 'off';
  return queuedCount() ? 'wait' : 'ok';
}

/* ---------- ui state ---------- */
var tab = 'home';
var cal = { mode: 'month', y: now().getFullYear(), m: now().getMonth(), sel: ymd(now()), brush: null, quick: false };
var logFilter = 'all';
var perRef = null, logMode = 'period', monthRef = null;
var repLocked = true, repFilter = 'all', rep = null, det = null, walking = false, walkI = 0;
var pick = { open: false, campus: 'tampa', bench: 'hem', date: ymd(now()), start: '19:00', end: '07:30', note: '' };
var form = {};
var upLocked = true, swOpen = null, swMoved = false, swipe = null, undoBuf = null;
var sheetFn = null, sheetCb = null;

function toast(msg) {
  var t = $('toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.h); toast.h = setTimeout(function () { t.hidden = true; }, 3200);
}

/* ---------- sheets ---------- */
function showSheet(fn) { sheetFn = fn; drawSheet(); }
function drawSheet() {
  var w = $('sheetwrap');
  var top = w.querySelector('.sh'); var sc = top ? top.scrollTop : 0;
  w.innerHTML = '<div class="ov" data-a="closeSheet"></div><div class="sh"><div class="grab"></div>' + sheetFn() + '</div>';
  w.hidden = false;
  var n = w.querySelector('.sh'); if (n) n.scrollTop = sc;
}
function closeSheet() {
  if (sheetFn === repSheet) cleanRep();
  if (sheetFn === detSheet) cleanDet();
  $('sheetwrap').hidden = true; $('sheetwrap').innerHTML = ''; sheetFn = null; form = {};
}
function sheetOpen() { return !$('sheetwrap').hidden; }
function shHead(t) { return '<div class="shh"><h2>' + esc(t) + '</h2><button class="ib" data-a="closeSheet" aria-label="Close">' + ic('x') + '</button></div>'; }
function confirmSheet(title, msg, yesLabel, cb, danger) {
  sheetCb = cb;
  showSheet(function () {
    return shHead(title) + '<p>' + esc(msg) + '</p><div class="two"><button class="btn out" data-a="closeSheet">Cancel</button><button class="btn' + (danger ? ' dark' : '') + '" data-a="confirmYes">' + esc(yesLabel) + '</button></div>';
  });
}

/* ---------- chips ---------- */
function chip(code, sel, act, v) {
  var b = BENCH[code];
  return '<span class="chip' + (sel ? ' sel' : '') + '" style="background:' + b.c + '" data-a="' + act + '" data-v="' + (v || code) + '">' + (sel ? '✓ ' : '') + esc(b.n === 'ED' ? 'ED' : b.n.replace(' Bench', '')) + '</span>';
}
function benchChip(code) { var b = BENCH[code]; return '<span class="chip" style="background:' + b.c + ';cursor:default">' + esc(b.label) + '</span>'; }
function tagFor(ds) {
  var s = sched(ds), h = '';
  if (s) h += s.type === 'off' ? '<span class="tag" style="background:' + OFFC + '">OFF</span>' : '<span class="tag" style="background:' + BENCH[s.bench].c + '">' + BENCH[s.bench].s + '</span>';
  if (S.pickups.some(function (p) { return p.date === ds; })) h += '<span class="tag" style="background:' + PUC + '">PU</span>';
  if (S.extras.some(function (p) { return p.date === ds; })) h += '<span class="tag" style="background:' + XC + '">+EX</span>';
  return h;
}

/* ---------- render ---------- */
function render() { if (VM) { vRender(); return; } header(); banner(); tabsBar(); view(); }
function header() {
  var cs = connState();
  var txt = cs === 'ok' ? 'Telegram connected' : cs === 'wait' ? queuedCount() + ' waiting to send' : 'Telegram not set up';
  $('hdr').innerHTML = '<svg class="lgo" viewBox="0 0 100 100" aria-hidden="true"><use href="#lg"/></svg><div class="hn"><b>AP Sked</b><span>by APLabs</span></div>' +
    '<div class="hr"><b>' + esc(S.settings.name || 'Your name') + '</b><span><i class="dot ' + cs + '"></i>' + txt + '</span></div>' +
    '<button class="ib" data-a="help" aria-label="How to Use">' + ic('help') + '</button>';
}
function tabsBar() {
  var T = [['home', 'Home', 'home'], ['cal', 'Calendar', 'cal'], ['log', 'Shift Log', 'list'], ['rep', 'Reports', 'file'], ['set', 'Settings', 'gear']];
  var cur = (tab === 'guide' || tab === 'about') ? 'set' : tab;
  $('tabs').innerHTML = T.map(function (t) { return '<button class="' + (cur === t[0] ? 'on' : '') + '" data-a="tab" data-v="' + t[0] + '">' + ic(t[2]) + t[1] + '</button>'; }).join('');
}
var deferredInstall = null;
function inAppOrOtherIOS() { return isIOS() && /CriOS|FxiOS|EdgiOS|FBAN|FBAV|Instagram|Line\/|Messenger|GSA/i.test(navigator.userAgent); }
function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
function banner() {
  if (VM) return;
  var h = '';
  if (!standalone() && !S.ui.installHidden && (isIOS() || deferredInstall)) {
    h = '<div class="banner"><div><b>Install AP Sked</b><br>' + (isIOS() ? 'Add it to your Home Screen to open it like an app.' : 'Install it to open it like an app.') + '</div><button class="btn sm" data-a="installHelp">' + (isIOS() ? 'How' : 'Install') + '</button><button class="ib" data-a="hideInstall" aria-label="Dismiss">' + ic('x') + '</button></div>';
  }
  $('banner').innerHTML = h;
}
function view() {
  if (VM) return;
  var v = $('view'); swOpen = null;
  if (tab === 'home') v.innerHTML = viewHome();
  else if (tab === 'cal') v.innerHTML = viewCal();
  else if (tab === 'log') v.innerHTML = viewLog();
  else if (tab === 'rep') v.innerHTML = viewRep();
  else if (tab === 'guide') v.innerHTML = viewGuide();
  else if (tab === 'about') v.innerHTML = viewAbout();
  else v.innerHTML = viewSet();
}

/* ----- Home ----- */
function checklist() {
  var m = ymd(now()).slice(0, 7);
  var items = [
    { id: 'tg', t: 'Connect Telegram', done: !!(S.settings.token && S.settings.chatId), a: 'goGuide' },
    { id: 'test', t: 'Send a Test Message', done: hasSentTest(), a: 'goSet' },
    { id: 'per', t: 'Set Your Pay Period Start Date', done: !!S.settings.periodSet, a: 'periodSheet' },
    { id: 'sch', t: 'Add This Month’s Schedule', done: Object.keys(S.schedule).some(function (k) { return k.slice(0, 7) === m; }), a: 'goCal' },
    { id: 'ins', t: 'Add AP Sked to Your Home Screen', done: standalone() || S.ui.installed, a: 'installHelp' }
  ];
  return items;
}
function swRow(ds, inner, locked) { return swRow2(ds, inner, locked, 'editDay', 'swDel'); }
function comingUp(afterDs) {
  return Object.keys(S.schedule).filter(function (k) { return k > afterDs && S.schedule[k].type === 'work'; }).sort().slice(0, 3);
}
function upCard(afterDs) {
  var list = comingUp(afterDs);
  var h = '<div class="card" id="cardUp"><div class="row"><div><h3>Coming Up</h3><div class="mut">' + (upLocked ? 'Next 3 working days' : 'Swipe left to delete a day') + '</div></div><button class="lkb ' + (upLocked ? 'l' : 'u') + '" data-a="upLock">' + ic(upLocked ? 'lock' : 'unlock') + (upLocked ? 'Locked' : 'Unlocked') + '</button></div>';
  if (!list.length) return h + '<div class="empty" style="padding:12px 0"><b>Nothing scheduled ahead</b>Add your working days in Calendar.</div><button class="btn out" data-a="goCal">Open Calendar</button></div>';
  h += '<div style="margin-top:6px">';
  list.forEach(function (ds) {
    var s = sched(ds), d = pd(ds);
    h += swRow(ds, '<div class="dn">' + DOW[d.getDay()] + '<span>' + shortDate(ds) + '</span></div><div style="flex:1">' + benchChip(s.bench) + '<div class="mut">' + t12(s.start) + ' – ' + t12(s.end) + '</div></div>' + (upLocked ? '<span style="color:#94A3B8">' + ic('lock') + '</span>' : ic('right')), upLocked);
  });
  return h + '</div>' + (upLocked ? '<div class="note">Unlock to swipe and delete. Tap a day to edit it.</div>' : '') + '</div>';
}
function viewHome() {
  var t = now(), ds = homeShift(t), ss = shiftState(ds, t), h = '';
  var cl = checklist(), nd = cl.filter(function (x) { return x.done; }).length;
  h += testCard();
  if (!S.ui.checkHidden && nd < cl.length) {
    h += '<div class="card"><div class="row"><h3>Get Started</h3><span class="mut">' + nd + ' of ' + cl.length + '</span></div><div class="bar"><i style="width:' + (nd / cl.length * 100) + '%"></i></div>' +
      cl.map(function (x) { return '<button class="ck' + (x.done ? ' done' : '') + '" data-a="' + x.a + '" data-v="' + x.id + '"><span class="cb">' + (x.done ? ic('check') : '') + '</span><span class="tx">' + x.t + '</span>' + ic('right') + '</button>'; }).join('') +
      '<button class="link" data-a="hideCheck">Hide This List</button></div>';
  }
  var s = sched(ds);
  if (!ss) {
    h += '<div class="card" id="cardShift"><h3>Today’s Shift</h3><div class="empty" style="padding:12px 0"><b>' + (s && s.type === 'off' ? 'Day off' : 'No shift set for today') + '</b>' + (s && s.type === 'off' ? 'Enjoy the rest.' : 'Add today’s bench and hours, or log a pick-up shift.') + '</div><div class="two"><button class="btn out" data-a="editDay" data-v="' + ds + '">' + (s ? 'Change Day' : 'Set Today’s Shift') + '</button><button class="btn pink" data-a="goPick" style="margin-top:10px">Log Pick-Up</button></div></div>';
    h += photoCard() + upCard(ds) + syncCard();
    return h;
  }
  var sc = s;
  h += '<div class="card" id="cardShift"><h3>' + (ds === ymd(t) ? 'Today’s Shift' : 'Current Shift') + '</h3><div class="mut">' + DOWL[pd(ds).getDay()] + ' • ' + (sc.campus === 'northdale' ? 'Northdale' : 'Tampa Core Lab') + '</div>' +
    '<div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">' + benchChip(sc.bench) + '<button class="btn out sm" data-a="editDay" data-v="' + ds + '">Change</button></div>' +
    '<button class="tm" data-a="editTime" data-v="' + ds + '">' + t12(sc.start) + ' – ' + t12(sc.end) + ' ' + ic('pencil') + '</button>' +
    '<div class="mut">' + dur((ss.w.en - ss.w.st) / 60000) + ' shift, ' + brk() + ' min unpaid break, ' + hrs(ss.schedPaid) + ' paid hrs</div></div>';
  h += '<div class="card" id="cardTk"><h3>Time Tracker</h3>';
  if (ss.status === 'ready') {
    h += '<div class="mut">' + (t < ss.w.st ? 'Not clocked in. Your shift starts at ' + hm12(ss.w.st) + '.' : 'Not clocked in. Your shift started at ' + hm12(ss.w.st) + '.') + '</div>' +
      '<button class="btn big" data-a="clockIn" data-v="' + ds + '">' + ic('login').replace('class="ic"', 'class="ic" style="vertical-align:-4px;margin-right:6px"') + 'Clock In</button>' +
      '<div class="two" style="margin-top:6px"><button class="link" data-a="lateSheet" data-v="' + ds + '">Set a Different Start Time</button></div>' +
      '<div class="mut">Tapping sends the time to Telegram. If you forget, ' + hm12(ss.w.st) + ' is used and nothing is sent.</div>';
  } else if (ss.status === 'on') {
    var el = (t - ss.st) / 60000, tot = (ss.w.en - ss.st) / 60000, pc = Math.max(0, Math.min(100, el / Math.max(1, tot) * 100));
    h += '<span class="pill ok">Clocked in ' + hm12(ss.st) + '</span><div class="bar"><i style="width:' + pc + '%"></i></div>' +
      '<div class="row"><span>' + dur(el) + ' elapsed</span><span class="mut">ends ' + hm12(ss.w.en) + '</span></div>' +
      '<button class="btn dark big" data-a="clockOut" data-v="' + ds + '">' + ic('logout').replace('class="ic"', 'class="ic" style="vertical-align:-4px;margin-right:6px"') + 'Clock Out</button>' +
      '<div class="two" style="margin-top:8px"><button class="btn outr" style="margin-top:0" data-a="earlySheet" data-v="' + ds + '">Leaving Early</button><button class="btn outo" style="margin-top:0" data-a="extraSheet" data-v="' + ds + '">Add Extra Time</button></div>' +
      '<div class="note">Break: ' + brk() + ' min unpaid, take it any time in your shift. It comes off your hours automatically.</div>';
  } else {
    h += '<div class="row"><span>Clocked in</span><b>' + (ss.inT ? hm12(ss.inT) : hm12(ss.w.st) + ' (scheduled)') + '</b></div>' +
      '<div class="row"><span>Clocked out</span><b>' + hm12(ss.en) + (ss.status === 'auto' ? ' (scheduled)' : '') + '</b></div>' +
      '<div class="row"><span>Unpaid break</span><b>− ' + dur(brk()) + '</b></div>' +
      '<div class="row" style="border-top:1px solid var(--line);margin-top:4px;padding-top:6px"><b>Paid hours</b><b style="color:var(--teal)">' + dur(ss.paid) + '</b></div>';
    if (ss.status === 'auto') h += '<div class="note">No clock out was tapped by ' + hm12(ss.graceEnd) + ', so the scheduled end was used. Nothing was sent to Telegram for it.</div>';
    if ((ss.inT && ss.inT < ss.w.st - 60000) || (ss.outT && ss.outT > ss.w.en + 60000)) h += '<div class="note">Hours count inside your scheduled shift. Time outside it counts only as Extra Time.</div>';
    h += '<div class="two" style="margin-top:8px"><button class="btn outo" style="margin-top:0" data-a="extraSheet" data-v="' + ds + '">Add Extra Time</button>' +
      (ss.status === 'done' ? '<button class="btn out" style="margin-top:0" data-a="undoOut" data-v="' + ds + '">Undo Clock Out</button>' : '') + '</div>';
  }
  h += '</div>' + photoCard() + upCard(ds) + syncCard();
  return h;
}
function syncCard() {
  var last = S.log.filter(function (e) { return e.html; })[0], txt, c = 'gr';
  if (!last) txt = 'Nothing sent yet';
  else if (last.status === 'sent') { txt = 'Last message sent and delivered'; c = 'ok'; }
  else if (last.status === 'queued') { txt = 'Queued. It sends when you are back online.'; c = 'wait'; }
  else if (last.status === 'unsent') { txt = 'Not sent. Set up Telegram in Settings.'; c = 'wait'; }
  else txt = 'Not delivered: ' + esc(last.err || 'check Settings');
  return '<div class="card"><h3>Sync Status</h3><div class="sync"><i class="dot ' + (c === 'ok' ? 'ok' : c === 'wait' ? 'wait' : '') + '"></i>' + txt + '</div></div>';
}

/* ----- Calendar ----- */
function viewCal() {
  var h = '<div class="calhd"><h2>Calendar</h2><button class="shb" data-a="shareSched">' + ic('send') + 'Share Schedule</button></div><div class="seg">' + ['month', 'week', 'day'].map(function (m) { return '<button class="' + (cal.mode === m ? 'on' : '') + '" data-a="mode" data-v="' + m + '">' + m[0].toUpperCase() + m.slice(1) + '</button>'; }).join('') + '</div>';
  if (cal.mode === 'month') h += calMonth();
  else if (cal.mode === 'week') h += calWeek();
  else h += calDay();
  return h;
}
function calMonth() {
  var y = cal.y, m = cal.m, first = new Date(y, m, 1), lead = (first.getDay() + 6) % 7, dim = new Date(y, m + 1, 0).getDate(), td = ymd(now());
  var h = '<div class="card"><div class="cnav"><button class="ib" data-a="prev" aria-label="Previous month">' + ic('left') + '</button><b>' + MON[m] + ' ' + y + '</b><span style="display:flex;gap:6px;align-items:center"><button class="link" data-a="today">Today</button><button class="ib" data-a="next" aria-label="Next month">' + ic('right') + '</button></span></div><div class="cal">';
  ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(function (d) { h += '<div class="wd">' + d + '</div>'; });
  for (var i = 0; i < lead; i++) h += '<div class="d x"></div>';
  for (var d = 1; d <= dim; d++) {
    var ds = y + '-' + pad(m + 1) + '-' + pad(d);
    h += '<button class="d' + (ds === td ? ' today' : '') + (ds === cal.sel ? ' sel' : '') + '" data-a="pickDay" data-v="' + ds + '">' + d + tagFor(ds) + '</button>';
  }
  h += '</div><div class="mut" style="margin-top:8px">HEM Hematology, URI Urinalysis, CHE Chemistry, ED Solo coverage, ER Northdale Solo coverage, PU Pick-up, EX Extra time</div></div>';
  if (!S.ui.hintCal && !Object.keys(S.schedule).length) h += '<div class="note" style="margin:0 0 10px">Tap any day to choose its bench or mark it OFF. Use Quick Fill below to paint a whole month faster.</div>';
  h += '<div class="card"><div class="row"><h3>Quick Fill</h3><button class="sw' + (cal.quick ? ' on' : '') + '" data-a="quick" aria-label="Quick fill"></button></div>';
  if (cal.quick) {
    h += '<div class="mut">Pick a bench, then tap days to paint them.</div><div class="chips">' +
      ['hem', 'uri', 'che', 'ed', 'er'].map(function (c) { return '<span class="chip' + (cal.brush === c ? ' sel' : cal.brush ? ' dim' : '') + '" style="background:' + BENCH[c].c + '" data-a="brush" data-v="' + c + '">' + BENCH[c].s + '</span>'; }).join('') +
      '<span class="chip' + (cal.brush === 'off' ? ' sel' : cal.brush ? ' dim' : '') + '" style="background:' + OFFC + '" data-a="brush" data-v="off">OFF</span>' +
      '<span class="chip' + (cal.brush === 'clear' ? ' sel' : cal.brush ? ' dim' : '') + '" style="background:#475569" data-a="brush" data-v="clear">Erase</span></div>' +
      '<div class="mut">Painted days use ' + t12(S.settings.defStart) + ' – ' + t12(S.settings.defEnd) + '. You can change the default in Settings.</div>';
  }
  h += '</div>';
  h += selCard();
  return h;
}
function selCard() {
  var ds = cal.sel, s = sched(ds);
  var h = '<div class="card"><h3>Selected: ' + DOWL[pd(ds).getDay()] + ', ' + shortDate(ds) + '</h3>';
  if (!s) h += '<div class="mut">Nothing scheduled.</div>';
  else if (s.type === 'off') h += '<div class="mut">Day off</div>';
  else h += '<div class="mut">' + (s.campus === 'northdale' ? 'Northdale' : 'Tampa Core Lab') + ' • ' + esc(BENCH[s.bench].label) + '</div><div class="mut">' + t12(s.start) + ' – ' + t12(s.end) + (win(ds) && win(ds).en.getDate() !== pd(ds).getDate() ? ' (overnight)' : '') + '</div>';
  var ss = shiftState(ds);
  if (ss && ss.r.in) h += '<div class="mut"><i class="dot ok"></i>Clocked in ' + hm12(new Date(ss.r.in)) + (ss.r.out ? ', out ' + hm12(new Date(ss.r.out)) : '') + '</div>';
  h += '<button class="btn out" data-a="editDay" data-v="' + ds + '">' + (s ? 'Edit This Day' : 'Set This Day') + '</button></div>';
  return h;
}
function weekStart(ds) { var d = pd(ds); var off = (d.getDay() + 6) % 7; return addD(d, -off); }
function calWeek() {
  var ws = weekStart(cal.sel), we = addD(ws, 6);
  var h = '<div class="card"><div class="cnav"><button class="ib" data-a="prev" aria-label="Previous week">' + ic('left') + '</button><b>' + shortDate(ymd(ws)) + ' – ' + shortDate(ymd(we)) + '</b><span style="display:flex;gap:6px;align-items:center"><button class="link" data-a="today">Today</button><button class="ib" data-a="next" aria-label="Next week">' + ic('right') + '</button></span></div>';
  for (var i = 0; i < 7; i++) {
    var d = addD(ws, i), ds = ymd(d), s = sched(ds);
    var wkIn = '<div class="dn">' + DOW[d.getDay()] + '<span>' + d.getDate() + '</span></div><div style="flex:1">';
    if (!s) wkIn += '<span class="mut">Not set. Tap to add.</span>';
    else if (s.type === 'off') wkIn += '<span class="chip" style="background:' + OFFC + ';cursor:pointer">OFF</span>';
    else wkIn += benchChip(s.bench) + '<div class="mut">' + (s.campus === 'northdale' ? 'Northdale' : 'Tampa') + (BENCH[s.bench].solo ? ' • Solo' : '') + ' • ' + t12(s.start) + ' – ' + t12(s.end) + '</div>';
    var tg = tagFor(ds).replace(/<span class="tag" style="background:#(?:E11D48|D97706|2563EB|7C3AED|0D9488|94A3B8)">[A-Z]+<\/span>/, '');
    if (tg) wkIn += '<div style="display:flex;gap:4px;width:70px;margin-top:2px">' + tg + '</div>';
    wkIn += '</div>' + ic('right');
    h += s ? swRow(ds, wkIn, false) : '<div class="wk" data-a="editDay" data-v="' + ds + '">' + wkIn + '</div>';
  }
  h += '</div><button class="btn" data-a="sendWeek">Send Weekly Summary to Telegram</button><button class="btn out" data-a="repeatWeek">Repeat This Week for the Next 3 Weeks</button>';
  return h;
}
function calDay() {
  var ds = cal.sel, s = sched(ds);
  var h = '<div class="card"><div class="cnav"><button class="ib" data-a="prev" aria-label="Previous day">' + ic('left') + '</button><b>' + DOWL[pd(ds).getDay()] + ', ' + shortDate(ds) + '</b><span style="display:flex;gap:6px;align-items:center"><button class="link" data-a="today">Today</button><button class="ib" data-a="next" aria-label="Next day">' + ic('right') + '</button></span></div>';
  if (!s) h += '<div class="empty"><b>Nothing scheduled</b>Set a bench and hours for this day.</div>';
  else if (s.type === 'off') h += '<span class="chip" style="background:' + OFFC + '">OFF</span><div class="mut" style="margin-top:6px">Day off</div>';
  else {
    var w = win(ds);
    h += '<div class="mut">' + (s.campus === 'northdale' ? 'Northdale' : 'Tampa Core Lab') + '</div><div style="margin:6px 0">' + benchChip(s.bench) + '</div>' +
      '<button class="tm" data-a="editTime" data-v="' + ds + '">' + t12(s.start) + ' – ' + t12(s.end) + ' ' + ic('pencil') + '</button>' +
      '<div class="mut">' + dur((w.en - w.st) / 60000) + ' shift, ' + hrs(Math.max(0, (w.en - w.st) / 60000 - brk())) + ' paid hrs</div>';
  }
  h += '<button class="btn" data-a="editDay" data-v="' + ds + '">' + (s ? 'Change Bench or Day Off' : 'Set This Day') + '</button></div>';
  return h;
}

/* ----- Shift log ----- */
function viewLog() {
  var h = '<div class="seg"><button class="' + (logMode === 'period' ? 'on' : '') + '" data-a="logMode" data-v="period">Pay Period</button><button class="' + (logMode === 'month' ? 'on' : '') + '" data-a="logMode" data-v="month">Month</button></div>';
  if (logMode === 'month') return h + monthView();
  return h + periodView() + pickAndLog();
}
function periodView() {
  var cur = periodFor(now()), per = perRef ? periodDs(perRef) : cur, t = totals(per), nx = periodNext(per), cn = periodNext(cur);
  var isCur = per.stDs === cur.stDs, isNxt = per.stDs === cn.stDs;
  return '<div class="card"><div class="row"><div style="display:flex;gap:6px"><button class="fp' + (isCur ? ' on' : '') + '" data-a="perCur">Current</button><button class="fp' + (isNxt ? ' on' : '') + '" data-a="perNxt">Next</button></div><button class="link" data-a="periodSheet">Change Start Date</button></div>' +
    '<div class="cnav" style="margin-top:6px"><button class="ib" data-a="perPrev" aria-label="Previous pay period">' + ic('left') + '</button><div style="text-align:center"><h3>Biweekly Pay Period Hours</h3><div class="mut">' + shortDate(per.stDs) + ' – ' + shortDate(per.enDs) + ' • ' + hrs(t.target) + '-hour target</div></div><button class="ib" data-a="perNext" aria-label="Next pay period">' + ic('right') + '</button></div>' +
    (per.n !== 14 ? '<div class="mut" style="text-align:center">This period is ' + per.n + ' days.</div>' : '') +
    '<div class="bar"><i style="width:' + t.pct + '%"></i></div><div class="row"><b>' + hrs(t.total) + ' / ' + hrs(t.target) + ' hrs (' + hrs(t.left) + ' left)</b><b style="color:var(--teal)">' + t.pct.toFixed(1) + '%</b></div>' +
    '<div style="border-top:1px solid var(--line);margin-top:6px;padding-top:6px">' +
    '<div class="row"><span>Regular scheduled (whole period)</span><b>' + hrs(t.sched) + ' hrs</b></div>' +
    '<div class="row"><span>Regular logged so far</span><b>' + hrs(t.actual) + ' hrs</b></div>' +
    '<div class="row"><span style="color:var(--ex)">Extra time</span><b style="color:var(--ex)">+' + hrs(t.extra) + ' hrs</b></div>' +
    '<div class="row"><span style="color:var(--vio)">Pick-up shifts</span><b style="color:var(--vio)">+' + hrs(t.pick) + ' hrs</b></div>' +
    '<div class="row"><span>Remaining target</span><b>' + hrs(t.left) + ' hrs (' + t.shiftsLeft + ' shift' + (t.shiftsLeft === 1 ? '' : 's') + ')</b></div></div>' +
    '<div class="mut" style="margin-top:6px">Hours count inside your scheduled shift, with the ' + brk() + '-minute break off. Time outside it counts as Extra Time. Next period: ' + shortDate(nx.stDs) + ' – ' + shortDate(nx.enDs) + '.</div></div>';
}
function monthTotals(y, m) {
  var dim = new Date(y, m + 1, 0).getDate(), tn = now(), pre = y + '-' + pad(m + 1), r = { actual: 0, extra: 0, pick: 0, worked: 0, left: 0, leftHrs: 0 };
  for (var d = 1; d <= dim; d++) {
    var ds = pre + '-' + pad(d), ss = shiftState(ds, tn);
    if (!ss) continue;
    if (ss.final) { r.worked++; r.actual += ss.paid; } else { r.left++; r.leftHrs += ss.schedPaid; }
  }
  S.extras.forEach(function (x) { if (x.date.slice(0, 7) === pre) r.extra += x.minutes; });
  S.pickups.forEach(function (x) { if (x.date.slice(0, 7) === pre) r.pick += x.minutes; });
  r.total = r.actual + r.extra + r.pick;
  return r;
}
function monthView() {
  var t0 = now(); if (!monthRef) monthRef = { y: t0.getFullYear(), m: t0.getMonth() };
  var y = monthRef.y, m = monthRef.m, M = monthTotals(y, m), dim = new Date(y, m + 1, 0).getDate(), pre = y + '-' + pad(m + 1), td = dnum(ymd(t0));
  var rows = '', p = periodDs(pre + '-01'), last = dnum(pre + '-' + pad(dim));
  for (var g = 0; g < 4; g++) {
    var tt = totals(p), live = dnum(p.stDs) <= td && td <= dnum(p.enDs);
    rows += '<div class="row"><span>' + shortDate(p.stDs) + ' – ' + shortDate(p.enDs) + '</span><b>' + hrs(tt.total) + ' hrs' + (live ? ' so far' : '') + '</b></div>';
    if (dnum(p.enDs) >= last) break;
    p = periodNext(p);
  }
  return '<div class="card"><div class="cnav"><button class="ib" data-a="monPrev" aria-label="Previous month">' + ic('left') + '</button><b>' + MON[m] + ' ' + y + '</b><button class="ib" data-a="monNext" aria-label="Next month">' + ic('right') + '</button></div>' +
    '<div style="text-align:center;margin:8px 0"><div style="font-size:30px;font-weight:700;color:var(--teal)">' + hrs(M.total) + ' hrs</div><div class="mut">Counted so far this month</div></div>' +
    '<div style="border-top:1px solid var(--line);padding-top:6px">' +
    '<div class="row"><span>Regular logged</span><b>' + hrs(M.actual) + ' hrs</b></div>' +
    '<div class="row"><span style="color:var(--ex)">Extra time</span><b style="color:var(--ex)">+' + hrs(M.extra) + ' hrs</b></div>' +
    '<div class="row"><span style="color:var(--vio)">Pick-up shifts</span><b style="color:var(--vio)">+' + hrs(M.pick) + ' hrs</b></div>' +
    '<div class="row"><span>Shifts worked</span><b>' + M.worked + '</b></div>' +
    '<div class="row"><span>Still scheduled</span><b>' + M.left + ' shift' + (M.left === 1 ? '' : 's') + ' (' + hrs(M.leftHrs) + ' hrs)</b></div></div>' +
    '<div class="mut" style="margin-top:6px">A night shift counts in the month it starts.</div></div>' +
    '<div class="card"><h3 style="margin-bottom:4px">By Pay Period</h3>' + rows + '</div>' +
    '<button class="btn out" data-a="copyMonth">' + ic('copy').replace('class="ic"', 'class="ic" style="vertical-align:-4px;margin-right:6px"') + 'Copy Month Summary</button>';
}
function monthSummary() {
  var t0 = now(), r = monthRef || { y: t0.getFullYear(), m: t0.getMonth() }, M = monthTotals(r.y, r.m);
  return 'AP Sked ' + MON[r.m] + ' ' + r.y + '\nCounted: ' + hrs(M.total) + ' hrs\nRegular logged: ' + hrs(M.actual) + ' | Extra: ' + hrs(M.extra) + ' | Pick-up: ' + hrs(M.pick) + '\nShifts worked: ' + M.worked + ' | Still scheduled: ' + M.left + ' (' + hrs(M.leftHrs) + ' hrs)';
}
function pickAndLog() {
  var h = '<div class="card" id="pickCard"><div class="row"><div><h3>Pick-Up Shift</h3><div class="mut">Extra shift / overtime</div></div><button class="sw' + (pick.open ? ' on' : '') + '" data-a="pickToggle" aria-label="Pick-up shift"></button></div>';
  if (pick.open) {
    h += '<div class="seg"><button class="' + (pick.campus === 'tampa' ? 'on' : '') + '" data-a="pkCampus" data-v="tampa">Tampa</button><button class="' + (pick.campus === 'northdale' ? 'on' : '') + '" data-a="pkCampus" data-v="northdale">Northdale</button></div>';
    if (pick.campus === 'tampa') h += '<div class="chips">' + TAMPA.map(function (c) { return chip(c, pick.bench === c, 'pkBench'); }).join('') + '</div>';
    else h += '<div class="chips">' + benchChip('er') + '</div>';
    h += '<label class="l">Date the shift starts</label><input type="date" id="pkDate" data-p="date" value="' + pick.date + '">' +
      '<div class="two"><div><label class="l">Start</label><input type="time" data-p="start" value="' + pick.start + '"></div><div><label class="l">End</label><input type="time" data-p="end" value="' + pick.end + '"></div></div>' +
      '<div class="mut" id="pkHrs">' + pkHours() + '</div><label class="l" style="margin-top:8px">Note (optional)</label><input type="text" data-p="note" value="' + esc(pick.note) + '" placeholder="Covering for a coworker">' +
      '<button class="btn pink" data-a="pkSave">Log Pick-Up Shift and Notify</button>';
  }
  h += '</div>';
  var f = { all: 'All', early: 'Early Outs', pick: 'Pick-Ups', extra: 'Extra Time', queued: 'Queued' };
  h += '<div class="card"><h3 style="margin-bottom:8px">Shift Log</h3><div class="fl">' + Object.keys(f).map(function (k) { return '<button class="fp' + (logFilter === k ? ' on' : '') + '" data-a="filter" data-v="' + k + '">' + f[k] + '</button>'; }).join('') + '</div>';
  var items = S.log.filter(function (e) {
    if (logFilter === 'all') return true;
    if (logFilter === 'early') return e.type === 'early';
    if (logFilter === 'pick') return e.type === 'pickup';
    if (logFilter === 'extra') return e.type === 'extra';
    return e.status === 'queued' || e.status === 'unsent' || e.status === 'failed';
  });
  if (!items.length) h += '<div class="empty"><b>' + (S.log.length ? 'Nothing here' : 'No activity yet') + '</b>' + (S.log.length ? 'Try another filter.' : 'Clock-ins, clock-outs, early outs, extra time and pick-ups show up here.') + '</div>';
  items.slice(0, 80).forEach(function (e) { h += logRow(e); });
  h += '<button class="btn out" data-a="copySummary">' + ic('copy').replace('class="ic"', 'class="ic" style="vertical-align:-4px;margin-right:6px"') + 'Copy Pay-Period Summary</button></div>';
  return h;
}
function pkHours() {
  var a = at('2000-01-01', pick.start), b = at('2000-01-01', pick.end); if (b <= a) b = addD(b, 1);
  var m = (b - a) / 60000;
  return 'Shift ' + dur(m) + ', ' + brk() + ' min break off = ' + hrs(Math.max(0, m - brk())) + ' hrs counted';
}
var LOGI = { in: ['login', '#16A34A'], out: ['logout', '#0F172A'], early: ['logout', '#DC2626'], extra: ['plus2', '#EA580C'], pickup: ['plus2', '#DB2777'], sched: ['cal', '#0F766E'], test: ['send', '#0F766E'], week: ['cal', '#0F766E'], bench: ['refresh', '#0F766E'], late: ['clock', '#B45309'] };
function logRow(e) {
  var i = LOGI[e.type] || ['clock', '#64748B'], d = new Date(e.ts);
  var chipc = e.status === 'sent' ? 'ok' : e.status === 'local' ? 'gr' : e.status === 'failed' ? 'bad' : 'warn';
  var lab = { sent: 'Sent', queued: 'Queued', unsent: 'Not sent', failed: 'Failed', local: 'Saved' }[e.status];
  return '<div class="le"><span style="color:' + i[1] + '">' + ic(i[0]) + '</span><div><b style="font-weight:600">' + esc(e.title) + '</b><div class="mut">' + esc(e.detail) + '</div><div class="mut">' + shortDate(ymd(d)) + ' • ' + hm12(d) + (e.err && e.status !== 'sent' && e.status !== 'local' ? ' • ' + esc(e.err) : '') + '</div>' +
    ((e.status === 'queued' || e.status === 'unsent' || e.status === 'failed') && e.html ? '<button class="link" data-a="resend" data-v="' + e.id + '">Resend</button>' : '') + '</div><span class="pill ' + chipc + '" style="align-self:flex-start;font-size:12px;padding:2px 8px">' + lab + '</span></div>';
}

/* ----- Settings ----- */
function viewSet() {
  var s = S.settings, q = queuedCount(), per = periodFor(now());
  function f(label, key, type, ph, extra) { return '<label class="l">' + label + '</label><input type="' + type + '" data-s="' + key + '" value="' + esc(s[key]) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + (extra || '') + '>'; }
  var lastTest = S.log.filter(function (e) { return e.type === 'test' && e.status === 'sent'; })[0];
  return '<div class="card"><h3>You and Your Receiver</h3>' + f('Your name (shown in messages)', 'name', 'text', 'Your name') + f('Receiver name (shown on the test message card)', 'receiver', 'text', 'Partner') + '</div>' +
    '<div class="card" id="cardTg"><h3>Telegram</h3><div class="mut">Stored only on this phone.</div>' +
    '<button class="btn out" data-a="goGuide" style="margin-top:8px">' + ic('book').replace('class="ic"', 'class="ic" style="vertical-align:-4px;margin-right:6px"') + 'Step By Step Setup Guide</button>' +
    '<label class="l">Bot token</label><input type="password" id="tokf" data-s="token" value="' + esc(s.token) + '" placeholder="123456:ABC-DEF..." autocomplete="off" autocapitalize="off" spellcheck="false">' +
    '<button class="link" data-a="showTok">Show or Hide Token</button>' + f('Chat ID', 'chatId', 'text', '-1001234567890', ' inputmode="text" autocomplete="off"') +
    f('Test message text', 'testText', 'text', '', ' maxlength="300"') +
    '<button class="btn" data-a="testTg">Send Test Notification</button><div id="tgres"></div>' +
    (lastTest ? '<div class="pill ok" style="margin-top:8px">Last test sent ' + shortDate(ymd(new Date(lastTest.ts))) + ', ' + hm12(new Date(lastTest.ts)) + '</div>' : '') + '</div>' +
    '<div class="card"><h3>Pay Period and Hours</h3><div class="mut">Periods repeat every 14 days on their own.</div><div class="row" style="margin-top:6px"><span>Current period</span><b>' + shortDate(per.stDs) + ' – ' + shortDate(per.enDs) + '</b></div>' +
    '<button class="btn out" data-a="periodSheet">Change Pay Period Dates</button>' +
    f('Target hours per 14 days', 'target', 'number', '72', ' inputmode="decimal" min="0" step="0.5"') + f('Unpaid break per shift (minutes)', 'breakMin', 'number', '30', ' inputmode="numeric" min="0"') +
    f('Grace after scheduled end (minutes)', 'graceMin', 'number', '15', ' inputmode="numeric" min="0"') +
    '<div class="mut">If you do not clock out within the grace time, the scheduled end is used.</div>' +
    '<div class="two"><div><label class="l">Default start</label><input type="time" data-s="defStart" value="' + esc(s.defStart) + '"></div><div><label class="l">Default end</label><input type="time" data-s="defEnd" value="' + esc(s.defEnd) + '"></div></div></div>' +
    '<div class="card"><h3>Offline Queue</h3><div class="row"><span>Waiting to send</span><b>' + q + ' message' + (q === 1 ? '' : 's') + '</b></div><div class="mut">Messages sent with no signal are saved with their real time and go out when you are back online, or when you open the app.</div><button class="btn out" data-a="retry">Retry Now</button></div>' +
    '<div class="card"><h3>Help</h3><div class="two"><button class="btn out" data-a="help">How to Use</button><button class="btn out" data-a="tour">Replay Welcome</button></div><button class="btn out" data-a="walk">Replay Walkthrough</button></div>' +
    '<div class="card"><h3>Your Data</h3><div class="mut">Everything lives on this phone. The backup file does not include your bot token, photos or videos.</div><div class="two"><button class="btn out" data-a="export">Export Backup</button><button class="btn out" data-a="importPick">Import Backup</button></div><input type="file" id="impf" accept="application/json,.json" hidden><button class="btn outr" data-a="clearAll">Erase All Data on This Phone</button></div>' +
    '<button class="card abr" data-a="goAbout"><svg class="lgo" viewBox="0 0 100 100" aria-hidden="true"><use href="#lg"/></svg><span style="flex:1"><b>About AP Sked</b><span class="mut" style="display:block">Version ' + VER + ' • By APLabs</span></span>' + ic('right') + '</button>';
}

/* ---------- sheets: day, time, late, early, extra ---------- */
function openDay(ds) {
  var s = sched(ds) || {};
  form = { ds: ds, off: s.type === 'off', campus: s.campus || 'tampa', bench: s.bench || 'hem', start: s.start || S.settings.defStart, end: s.end || S.settings.defEnd, existed: !!s.type };
  showSheet(daySheet);
}
function daySheet() {
  var f = form, h = shHead(DOWL[pd(f.ds).getDay()] + ', ' + shortDate(f.ds));
  h += '<div class="row" style="border:1px solid #CBD5E1;border-radius:10px;padding:8px 10px"><b>Day off</b><button class="sw' + (f.off ? ' on' : '') + '" data-a="edOff" aria-label="Day off"></button></div>';
  if (!f.off) {
    h += '<div class="seg"><button class="' + (f.campus === 'tampa' ? 'on' : '') + '" data-a="edCampus" data-v="tampa">Tampa</button><button class="' + (f.campus === 'northdale' ? 'on' : '') + '" data-a="edCampus" data-v="northdale">Northdale</button></div>';
    if (f.campus === 'tampa') h += '<div class="mut">Core lab bench or ED</div><div class="chips">' + TAMPA.map(function (c) { return chip(c, f.bench === c, 'edBench'); }).join('') + '</div>' + (f.bench === 'ed' ? '<div class="note" style="margin:0 0 8px">ED is solo coverage. You are the only tech on this bench.</div>' : '');
    else h += '<div class="note" style="margin:0 0 8px">Northdale is solo coverage. The assignment is set to ER (Northdale) automatically.</div><div class="chips">' + benchChip('er') + '</div>';
    h += '<div class="two"><div><label class="l">Start</label><input type="time" data-f="start" value="' + f.start + '"></div><div><label class="l">End</label><input type="time" data-f="end" value="' + f.end + '"></div></div>';
  }
  h += '<div class="two">' + (f.existed ? '<button class="btn outr" data-a="edClear">Remove This Day</button>' : '') + '<button class="btn" style="flex:2" data-a="edSave">Save Day</button></div>';
  return h;
}
function saveDay() {
  var f = form, ds = f.ds, old = sched(ds), oldBench = old && old.bench;
  if (f.off) S.schedule[ds] = { type: 'off' };
  else {
    var bench = f.campus === 'northdale' ? 'er' : f.bench;
    S.schedule[ds] = { type: 'work', campus: f.campus, bench: bench, start: f.start || S.settings.defStart, end: f.end || S.settings.defEnd };
  }
  var s = sched(ds), label = s.type === 'off' ? 'Day off' : BENCH[s.bench].label + ', ' + t12(s.start) + ' – ' + t12(s.end);
  var ss = shiftState(ds), live = ss && ss.status === 'on' && oldBench && oldBench !== s.bench;
  save(); closeSheet();
  if (live) {
    push('bench', 'Bench changed', label, '🔄 <b>BENCH CHANGED</b>\n' + who() + ' moved to ' + esc(BENCH[s.bench].label) + '\nTime: ' + hm12(now()) + foot());
  } else { entry('sched', 'Schedule updated', dayLabel(ds) + ': ' + label); render(); }
  toast('Saved ' + dayLabel(ds));
}
function removeDay(ds) {
  var r = S.days[ds];
  confirmSheet('Remove ' + dayLabel(ds) + '?', 'This day goes back to nothing scheduled.' + (r && r.in ? ' You are already clocked in, so its clock times are removed too. Telegram messages already sent stay in the chat.' : ''), 'Remove', function () {
    undoBuf = { ds: ds, s: S.schedule[ds], d: S.days[ds] };
    delete S.schedule[ds]; delete S.days[ds]; save();
    entry('sched', 'Day removed', dayLabel(ds)); render();
    var t = $('toast'); t.innerHTML = esc('Removed ' + dayLabel(ds)) + ' <button class="tu" data-a="undo">Undo</button>'; t.hidden = false;
    clearTimeout(toast.h); toast.h = setTimeout(function () { t.hidden = true; undoBuf = null; }, 6000);
  }, true);
}
function openTime(ds) {
  var s = sched(ds); if (!s || s.type !== 'work') { openDay(ds); return; }
  form = { ds: ds, start: s.start, end: s.end, scope: 'day' };
  showSheet(timeSheet);
}
function timeSheet() {
  var f = form, a = at(f.ds, f.start || '00:00'), b = at(f.ds, f.end || '00:00'); if (b <= a) b = addD(b, 1);
  var m = (b - a) / 60000, dn = DOWL[pd(f.ds).getDay()];
  return shHead('Edit Shift Times') + '<div class="two"><div><label class="l">Start</label><input type="time" data-f="start" data-r="1" value="' + f.start + '"></div><div><label class="l">End</label><input type="time" data-f="end" data-r="1" value="' + f.end + '"></div></div>' +
    '<label class="l">Apply to</label><div class="seg"><button class="' + (f.scope === 'day' ? 'on' : '') + '" data-a="tmScope" data-v="day">This Day</button><button class="' + (f.scope === 'dow' ? 'on' : '') + '" data-a="tmScope" data-v="dow">Every ' + dn.slice(0, 3) + '</button><button class="' + (f.scope === 'month' ? 'on' : '') + '" data-a="tmScope" data-v="month">Whole Month</button></div>' +
    '<div class="mut">' + dur(m) + ' shift, ' + brk() + ' min break off = ' + hrs(Math.max(0, m - brk())) + ' paid hrs. "Every ' + dn.slice(0, 3) + '" and "Whole month" change only work days in this month.</div>' +
    '<button class="btn" data-a="tmSave">Save Times</button><button class="btn out" data-a="closeSheet">Cancel</button>';
}
function saveTime() {
  var f = form, mo = f.ds.slice(0, 7), n = 0;
  if (!f.start || !f.end) { toast('Enter both times.'); return; }
  Object.keys(S.schedule).forEach(function (ds) {
    var s = S.schedule[ds]; if (s.type !== 'work') return;
    var hit = ds === f.ds || (f.scope === 'dow' && ds.slice(0, 7) === mo && pd(ds).getDay() === pd(f.ds).getDay()) || (f.scope === 'month' && ds.slice(0, 7) === mo);
    if (hit) { s.start = f.start; s.end = f.end; n++; }
  });
  save(); closeSheet(); entry('sched', 'Shift times updated', n + ' day' + (n === 1 ? '' : 's') + ' set to ' + t12(f.start) + ' – ' + t12(f.end)); render(); toast('Times saved for ' + n + ' day' + (n === 1 ? '' : 's'));
}

function msgShiftLine(ss) { return esc(BENCH[sched(ss.ds).bench].label) + '\nShift: ' + hm12(ss.w.st) + ' – ' + hm12(ss.w.en); }
function doClockIn(ds, d, note, late) {
  var r = S.days[ds] || (S.days[ds] = {}); r.in = d.toISOString(); r.out = null; save();
  var ss = shiftState(ds);
  var html = '🟢 <b>CLOCKED IN</b>' + (late ? ' (set manually)' : '') + '\n' + who() + '\nTime: ' + hm12(d) + '\nCampus: ' + (sched(ds).campus === 'northdale' ? 'Northdale' : 'Tampa Core Lab') + '\n' + msgShiftLine(ss) + (note ? '\nNote: ' + esc(note) : '') + foot();
  var lateMin = (d - ss.w.st) / 60000;
  return push('in', 'Clocked in ' + hm12(d), BENCH[sched(ds).bench].label + (lateMin > 5 ? ', ' + dur(lateMin) + ' after start' : ''), html);
}
function doClockOut(ds, d, early, note) {
  var r = S.days[ds] || (S.days[ds] = {}); r.out = d.toISOString(); save();
  var ss = shiftState(ds);
  var em = (ss.w.en - d) / 60000;
  var isEarly = em > 10 || early;
  var html = (isEarly ? '🚨 <b>EARLY OUT ALERT</b>\n' : '🔴 <b>CLOCKED OUT</b>\n') + who() + '\nTime: ' + hm12(d) + (isEarly && em > 0 ? ' (left ' + dur(em) + ' early)' : '') + '\nCampus: ' + (sched(ds).campus === 'northdale' ? 'Northdale' : 'Tampa Core Lab') + '\n' + msgShiftLine(ss) + '\nPaid: ' + dur(ss.paid) + (note ? '\nNote: "' + esc(note) + '"' : '') + hoursBlock() + foot();
  return push(isEarly ? 'early' : 'out', (isEarly ? 'Early out ' : 'Clocked out ') + hm12(d), isEarly && em > 0 ? dur(em) + ' early • paid ' + dur(ss.paid) : 'Paid ' + dur(ss.paid), html);
}
function openLate(ds) {
  var w = win(ds);
  form = { ds: ds, time: hmOf(now() < w.st ? w.st : now()), note: '' };
  showSheet(function () {
    return shHead('Set Start Time') + '<div class="mut">Use this if you started at a different time than you are tapping now. Telegram gets the time you choose.</div><label class="l">Started at</label><input type="time" data-f="time" value="' + form.time + '"><label class="l">Quick note (optional)</label><input type="text" data-f="note" placeholder="Traffic, started late">' +
      '<button class="btn" data-a="lateSave">Confirm and Notify Telegram</button><button class="btn out" data-a="closeSheet">Cancel</button>';
  });
}
function openEarly(ds) {
  form = { ds: ds, time: hmOf(now()), note: '' };
  showSheet(earlySheet);
}
function earlySheet() {
  var f = form, w = win(f.ds), d = resolveOut(f.ds, f.time || hmOf(now())), em = (w.en - d) / 60000;
  return shHead('Leaving Early') + '<label class="l">Left at</label><input type="time" data-f="time" data-r="1" value="' + f.time + '">' +
    '<div style="color:' + (em > 0 ? 'var(--bad)' : 'var(--mut)') + ';font-weight:600;margin:-2px 0 8px">' + (em > 0 ? 'Early out (' + dur(em) + ' early)' : 'This is at or after your scheduled end') + '</div>' +
    '<label class="l">Quick note (optional)</label><input type="text" data-f="note" placeholder="Done with STAT bench, heading out" value="' + esc(f.note) + '">' +
    '<button class="btn" data-a="earlySave">Confirm and Notify Telegram</button><button class="btn out" data-a="closeSheet">Cancel</button>';
}
function openExtra(ds) {
  var ss = ds ? shiftState(ds) : null, base;
  if (ss) base = ss.w.en; else base = now();
  form = { ds: ds || ymd(now()), kind: 'after', from: dtl(base), to: dtl(new Date(base.getTime() + 3600000)), note: '', mins: 60 };
  showSheet(extraSheet);
}
function extraSheet() {
  var f = form, a = new Date(f.from), b = new Date(f.to), m = (b - a) / 60000;
  var ch = [[30, '+30 min'], [60, '+1 hour'], [120, '+2 hours']];
  return shHead('Add Extra Time') + '<div class="mut">When you were asked to stay or come in early.</div><div class="seg"><button class="' + (f.kind === 'after' ? 'on' : '') + '" data-a="exKind" data-v="after">After Shift</button><button class="' + (f.kind === 'before' ? 'on' : '') + '" data-a="exKind" data-v="before">Before Shift</button><button class="' + (f.kind === 'other' ? 'on' : '') + '" data-a="exKind" data-v="other">Other</button></div>' +
    '<label class="l">How much</label><div class="chips">' + ch.map(function (c) { return '<span class="chip" style="background:' + (f.mins === c[0] ? 'var(--ex)' : '#94A3B8') + '" data-a="exQuick" data-v="' + c[0] + '">' + c[1] + '</span>'; }).join('') + '</div>' +
    '<div class="two"><div><label class="l">From</label><input type="datetime-local" data-f="from" data-r="1" value="' + f.from + '"></div><div><label class="l">To</label><input type="datetime-local" data-f="to" data-r="1" value="' + f.to + '"></div></div>' +
    '<label class="l">Reason or who asked (optional)</label><input type="text" data-f="note" value="' + esc(f.note) + '" placeholder="Stat batch, supervisor asked">' +
    (m > 0 ? '<div class="mut">No break is taken off extra time. Counts as ' + hrs(m) + ' hrs (' + dur(m) + ').</div>' : '<div class="err">The end must be after the start.</div>') +
    '<button class="btn orange" data-a="exSave">Save and Notify Telegram</button><button class="btn out" data-a="closeSheet">Cancel</button>';
}
function saveExtra() {
  var f = form, a = new Date(f.from), b = new Date(f.to), m = Math.round((b - a) / 60000);
  if (!(m > 0)) { toast('The end must be after the start'); return; }
  var ds = ymd(a), ss = f.ds ? shiftState(f.ds) : null;
  var x = { id: uid(), date: ds, from: a.toISOString(), to: b.toISOString(), minutes: m, kind: f.kind, note: f.note };
  S.extras.push(x); save(); closeSheet();
  var html = '⏱ <b>EXTRA TIME LOGGED</b>\n' + who() + ' ' + (f.kind === 'before' ? 'came in early' : f.kind === 'after' ? 'stayed after shift' : 'logged extra time') + '.\n' + (ss ? esc(BENCH[sched(ss.ds).bench].label) + '\n' : '') + hm12(a) + ' – ' + hm12(b) + ' (' + dur(m) + ')' + (f.note ? '\nReason: ' + esc(f.note) : '') + hoursBlock() + foot();
  push('extra', 'Extra time +' + hrs(m) + ' hrs', hm12(a) + ' – ' + hm12(b) + (f.note ? ' • ' + f.note : ''), html);
}
function savePick() {
  var p = pick, bench = p.campus === 'northdale' ? 'er' : p.bench;
  if (!p.date || !p.start || !p.end) { toast('Choose the date, start and end'); return; }
  var a = at(p.date, p.start), b = at(p.date, p.end); if (b <= a) b = addD(b, 1);
  var total = (b - a) / 60000, net = Math.max(0, total - brk());
  S.pickups.push({ id: uid(), date: p.date, campus: p.campus, bench: bench, start: p.start, end: p.end, minutes: net, note: p.note }); save();
  var html = '📣 <b>PICK-UP SHIFT LOGGED</b>\n' + who() + ' picked up an extra shift!\nCampus: ' + (p.campus === 'northdale' ? 'Northdale' : 'Tampa Core Lab') + '\nAssignment: ' + esc(BENCH[bench].label) + '\nDate: ' + dayLabel(p.date) + '\nShift: ' + t12(p.start) + ' – ' + t12(p.end) + ' (' + hrs(net) + ' hrs)' + (p.note ? '\nNote: ' + esc(p.note) : '') + hoursBlock() + foot();
  pick.note = ''; pick.open = false;
  push('pickup', 'Pick-up shift, ' + BENCH[bench].s, dayLabel(p.date) + ' • +' + hrs(net) + ' hrs', html);
  toast('Pick-up shift logged');
}

/* ---------- summaries ---------- */
function periodSummary() {
  var per = perRef ? periodDs(perRef) : periodFor(now()), t = totals(per), L = [];
  L.push('AP Sked pay period ' + shortDate(per.stDs) + ' - ' + shortDate(per.enDs));
  L.push('Counted: ' + hrs(t.total) + ' / ' + hrs(t.target) + ' hrs (' + t.pct.toFixed(1) + '%), ' + hrs(t.left) + ' left');
  L.push('Regular logged: ' + hrs(t.actual) + ' | Extra: ' + hrs(t.extra) + ' | Pick-up: ' + hrs(t.pick));
  for (var i = 0; i < per.n; i++) {
    var ds = ymd(addD(per.st, i)), s = sched(ds); if (!s) continue;
    var ss = shiftState(ds);
    L.push(DOW[pd(ds).getDay()] + ' ' + shortDate(ds) + ': ' + (s.type === 'off' ? 'OFF' : BENCH[s.bench].s + ' ' + t12(s.start) + '-' + t12(s.end) + (ss && ss.final ? ' = ' + hrs(ss.paid) + ' hrs' : '')));
  }
  return L.join('\n');
}
function weekMessage() {
  var ws = weekStart(cal.sel), L = ['🗓 <b>WEEKLY SCHEDULE</b>', shortDate(ymd(ws)) + ' – ' + shortDate(ymd(addD(ws, 6))) + '\n'];
  for (var i = 0; i < 7; i++) {
    var ds = ymd(addD(ws, i)), s = sched(ds);
    L.push(DOW[pd(ds).getDay()] + ' ' + pd(ds).getDate() + ': ' + (!s ? '-' : s.type === 'off' ? 'OFF' : esc(BENCH[s.bench].label) + ', ' + t12(s.start) + ' – ' + t12(s.end)));
  }
  return L.join('\n') + foot();
}
function copyText(txt, quiet) {
  if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt).then(function () { if (!quiet) toast('Copied'); }, fb);
  fb();
  function fb() { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); if (!quiet) toast('Copied'); } catch (e) { toast('Could not copy'); } ta.remove(); }
}

/* ---------- onboarding and help ---------- */
var TOUR = [
  ['clock', 'Welcome to AP Sked', 'Track your shifts and hours. Your partner gets a Telegram message when you clock in and out.'],
  ['login', 'Tap In, Tap Out', 'Tap Clock In when you start and Clock out when you leave. If you forget, your scheduled times are used.'],
  ['cal', 'Add Your Monthly Schedule', 'Tap a day to pick a bench or mark it OFF. Quick fill paints a whole month in a minute.'],
  ['list', 'Watch Your 72 Hours', 'The Shift log shows your biweekly total. Add pick-up shifts and extra time when you work more.'],
  ['send', 'Connect Telegram First', 'Open Settings, tap Step By Step Setup Guide, paste your Bot Token and Chat ID, then send a test. The checklist on Home walks you through it.']
];
function showTour(i) {
  i = i || 0;
  var t = TOUR[i], last = i === TOUR.length - 1;
  var n = $('tourlayer'); if (!n) { n = document.createElement('div'); n.id = 'tourlayer'; document.body.appendChild(n); }
  n.innerHTML = '<div class="tour"><div style="text-align:right"><button class="link" data-a="tourSkip">Skip</button></div><div class="art"><div class="big">' + ic(t[0]) + '</div><h1>' + t[1] + '</h1><p>' + t[2] + '</p></div><div class="dots">' + TOUR.map(function (x, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '</div><button class="btn" data-a="tourNext" data-v="' + i + '">' + (last ? 'Get Started' : 'Next') + '</button></div>';
}
function endTour() {
  var n = $('tourlayer'); if (n) n.remove(); S.ui.tourDone = true; save(); render();
  if (!S.ui.walkDone) setTimeout(function () { startWalk(0); }, 300);
}
function helpSheet() {
  return shHead('How to Use AP Sked') +
    '<details open><summary>Quick Start</summary><ol><li>Open Settings and connect Telegram.</li><li>Set your pay period start date.</li><li>Open Calendar and add this month’s schedule.</li><li>On Home, tap Clock In when you start and Clock Out when you leave.</li></ol></details>' +
    '<details><summary>Clocking In and Out</summary><p>Tap Clock In at the start of your shift and Clock Out at the end. Each tap sends a Telegram message with the time you tapped. If you forget to clock in, the scheduled start is used. If you do not clock out within ' + (S.settings.graceMin || 15) + ' minutes after the scheduled end, the scheduled end is used. Nothing is sent to Telegram for a forgotten tap.</p></details>' +
    '<details><summary>Started Late or Leaving Early</summary><p>Use "Set a Different Start Time" before you clock in, or "Leaving Early" while on shift. Telegram gets the time you choose and a short note if you add one.</p></details>' +
    '<details><summary>Breaks and Paid Hours</summary><p>Your ' + brk() + '-minute break is unpaid and mandatory. You can take it any time in your shift. It comes off every shift automatically, so a 7:00 PM to 7:30 AM shift counts as 12.0 paid hours. Change the break length in Settings. Hours count inside your scheduled shift, so time before the start or after the end counts only as Extra Time.</p></details>' +
    '<details><summary>Extra Time and Pick-Up Shifts</summary><p>Extra time is minutes before or after a regular shift, added from Home with Add Extra Time. A pick-up shift is a whole extra shift, logged from the Shift Log tab. Both count toward your biweekly target and send a Telegram message.</p></details>' +
    '<details><summary>Setting Your Schedule</summary><p>In Calendar, tap a day to choose Tampa (Hematology, Urinalysis, Chemistry, ED), Northdale (ER, solo coverage) or OFF. Tap the times to edit them for one day, every same weekday, or the whole month. Quick Fill paints many days fast, and Repeat This Week copies a week forward.</p></details>' +
    '<details><summary>Biweekly Hours</summary><p>The Shift Log tab counts hours in pay periods that repeat every 14 days, against your target (72 by default). Use Current and Next to switch periods, the arrows for earlier ones, and Month for monthly totals. Change Start Date moves the repeat, or adjusts a single period. Early outs are applied automatically.</p></details>' +
    '<details><summary>Photo and Video Reports</summary><p>Open the Reports tab, or tap Take Photo on Home. A report holds up to 3 photos or 1 video of up to 60 seconds, with a purpose, date, time and notes. Reports stay on this phone. Send one to Telegram or share it from the report. Do not capture patient information.</p></details>' +
    '<details><summary>Set Up Telegram</summary><p>The setup guide walks through BotFather, your Bot Token and your Chat ID, with copy buttons.</p><button class="btn out" data-a="goGuide">Open The Setup Guide</button></details>' +
    '<details><summary>No Signal at Work</summary><p>Messages sent with no signal are saved with their real time and shown as Queued. They send when your phone is back online and you open the app. You can also tap Retry Now in Settings.</p></details>' +
    '<details><summary>Add to Your Home Screen</summary><p><b>iPhone:</b> open the app link in Safari, tap the Share button, then Add to Home Screen. <b>Android:</b> in Chrome tap the menu, then Install app.</p></details>' +
    '<details><summary>Your Data and Privacy</summary><p>Everything is stored on this phone only. The only thing sent out is your Telegram messages. Export a backup from Settings before changing phones. Backups do not include your bot token.</p></details>' +
    '<div class="two" style="margin-top:10px"><button class="btn out" data-a="tour">Replay Welcome</button><button class="btn out" data-a="walk">Replay Walkthrough</button></div><button class="btn out" data-a="sample">Try a Sample Month</button>' +
    (S.ui.checkHidden ? '<button class="btn out" data-a="showCheck">Show the Getting Started List</button>' : '');
}
function installSheet() {
  if (!isIOS() && deferredInstall) {
    return shHead('Install AP Sked') + '<p>Install it to open like an app, with no browser bar.</p><button class="btn" data-a="doInstall">Install</button>';
  }
  return shHead('Add to Home Screen') + (inAppOrOtherIOS() ? '<div class="note" style="margin:0 0 8px"><b>You are not in Safari.</b> Tap the browser menu and choose Open in Safari, then follow the steps.</div>' : '') + '<ol style="padding-left:20px"><li>Open this page in <b>Safari</b> (not inside another app).</li><li>Tap the <b>Share</b> button at the bottom of the screen.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>. AP Sked now opens like any other app.</li></ol><div class="two"><button class="btn out" data-a="installDone">I Did This</button><button class="btn" data-a="closeSheet">Close</button></div>';
}
function loadSample() {
  var y = now().getFullYear(), m = now().getMonth(), dim = new Date(y, m + 1, 0).getDate(), pat = ['hem', 'uri', 'che', 'ed', 'off', 'off', 'off'], n = 0;
  for (var d = 1; d <= dim; d++) {
    var ds = y + '-' + pad(m + 1) + '-' + pad(d);
    if (sched(ds)) continue;
    var p = pat[(d - 1) % 7];
    S.schedule[ds] = p === 'off' ? { type: 'off' } : { type: 'work', campus: 'tampa', bench: p, start: '19:00', end: '07:30' };
    n++;
  }
  save(); closeSheet(); tab = 'cal'; render(); toast('Added a sample schedule on ' + n + ' empty days');
}

/* ---------- actions ---------- */
function act(a, el) {
  var v = el.getAttribute('data-v');
  if (VM) { vAct(a, v); return; }
  switch (a) {
    case 'shareSched': openShare(); break;
    case 'shRange': form.rng = v; form.link = ''; drawSheet(); break;
    case 'shDates': form.link = ''; drawSheet(); break;
    case 'shLink': shMakeLink(); break;
    case 'shIcs': shMakeIcs(); break;
    case 'shSend': shSendLink(); break;
    case 'shCopy': shCopyLink(); break;
    case 'tab': tab = v; upLocked = true; repLocked = true; render(); window.scrollTo(0, 0); break;
    case 'goSet': closeSheet(); tab = 'set'; render(); window.scrollTo(0, 0); break;
    case 'goCal': tab = 'cal'; cal.mode = 'month'; render(); break;
    case 'goPick': tab = 'log'; pick.open = true; render(); break;
    case 'closeSheet': closeSheet(); break;
    case 'confirmYes': var cb = sheetCb; sheetCb = null; closeSheet(); if (cb) cb(); break;
    case 'help': showSheet(helpSheet); break;
    case 'tour': closeSheet(); showTour(0); break;
    case 'tourSkip': endTour(); break;
    case 'tourNext': var i = +v; if (i >= TOUR.length - 1) endTour(); else showTour(i + 1); break;
    case 'hideCheck': S.ui.checkHidden = true; save(); render(); break;
    case 'showCheck': S.ui.checkHidden = false; save(); closeSheet(); tab = 'home'; render(); break;
    case 'hideInstall': S.ui.installHidden = true; save(); render(); break;
    case 'installHelp': showSheet(installSheet); break;
    case 'installDone': S.ui.installed = true; save(); closeSheet(); render(); break;
    case 'doInstall': if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; } closeSheet(); render(); break;
    case 'sample': confirmSheet('Try a Sample Month', 'This fills only the empty days of this month with a sample pattern. Days you already set are kept. You can clear any day later.', 'Add Sample', loadSample); break;
    /* calendar */
    case 'mode': cal.mode = v; render(); break;
    case 'prev': navCal(-1); break;
    case 'next': navCal(1); break;
    case 'today': var t = now(); cal.y = t.getFullYear(); cal.m = t.getMonth(); cal.sel = ymd(t); render(); break;
    case 'pickDay':
      cal.sel = v; S.ui.hintCal = true;
      if (cal.quick && cal.brush) { paint(v); render(); } else { render(); openDay(v); }
      break;
    case 'quick': cal.quick = !cal.quick; if (!cal.quick) cal.brush = null; render(); break;
    case 'brush': cal.brush = cal.brush === v ? null : v; render(); break;
    case 'editDay': cal.sel = v; openDay(v); break;
    case 'editTime': cal.sel = v; openTime(v); break;
    case 'edOff': form.off = !form.off; drawSheet(); break;
    case 'edCampus': form.campus = v; if (v === 'northdale') form.bench = 'er'; else if (form.bench === 'er') form.bench = 'hem'; drawSheet(); break;
    case 'edBench': form.bench = v; drawSheet(); break;
    case 'edSave': saveDay(); break;
    case 'edClear': var rd = form.ds; closeSheet(); removeDay(rd); break;
    case 'upLock': upLocked = !upLocked; render(); break;
    case 'swDel': removeDay(v); break;
    case 'undo': if (undoBuf) { var u = undoBuf; undoBuf = null; if (u.s) S.schedule[u.ds] = u.s; if (u.d) S.days[u.ds] = u.d; save(); $('toast').hidden = true; entry('sched', 'Day restored', dayLabel(u.ds)); render(); toast('Restored ' + dayLabel(u.ds)); } break;
    case 'tmScope': form.scope = v; drawSheet(); break;
    case 'tmSave': saveTime(); break;
    case 'sendWeek': push('week', 'Weekly summary sent', shortDate(ymd(weekStart(cal.sel))) + ' week', weekMessage()).then(function (e) { toast(e.status === 'sent' ? 'Weekly summary sent' : e.status === 'queued' ? 'Queued, will send when online' : 'Not sent. Check Telegram settings.'); }); break;
    case 'repeatWeek': confirmSheet('Repeat This Week', 'Copy this week’s bench and times onto the same weekdays for the next 3 weeks? Days already set there will be replaced.', 'Repeat', repeatWeek); break;
    /* home */
    case 'clockIn': doClockIn(v, now(), '', false).then(function (e) { toast(e.status === 'sent' ? 'Clock in sent to Telegram' : e.status === 'queued' ? 'Clocked in. Queued for Telegram.' : 'Clocked in. Telegram is not set up yet.'); }); break;
    case 'clockOut': doClockOut(v, now(), false, '').then(function (e) { toast(e.status === 'sent' ? 'Clock out sent to Telegram' : e.status === 'queued' ? 'Clocked out. Queued for Telegram.' : 'Clocked out. Telegram is not set up yet.'); }); break;
    case 'undoOut': confirmSheet('Undo Clock Out', 'This removes your clock out so you are on shift again. A Telegram message that was already sent stays in the chat.', 'Undo', function () { S.days[v].out = null; save(); render(); }); break;
    case 'lateSheet': openLate(v); break;
    case 'lateSave': var lf = form; if (!lf.time) { toast('Enter the start time.'); break; } closeSheet(); doClockIn(lf.ds, resolveIn(lf.ds, lf.time), lf.note, true); break;
    case 'earlySheet': openEarly(v); break;
    case 'earlySave': var ef = form; if (!ef.time) { toast('Enter the time you left.'); break; } closeSheet(); doClockOut(ef.ds, resolveOut(ef.ds, ef.time), true, ef.note); break;
    case 'extraSheet': openExtra(v); break;
    case 'exKind': changeKind(v); break;
    case 'exQuick': form.mins = +v; form.to = dtl(new Date(new Date(form.from).getTime() + (+v) * 60000)); drawSheet(); break;
    case 'exSave': saveExtra(); break;
    /* log */
    case 'perPrev': perRef = periodPrev(perRef ? periodDs(perRef) : periodFor(now())).stDs; render(); break;
    case 'perNext': perRef = periodNext(perRef ? periodDs(perRef) : periodFor(now())).stDs; render(); break;
    case 'perCur': perRef = null; render(); break;
    case 'perNxt': perRef = periodNext(periodFor(now())).stDs; render(); break;
    case 'logMode': logMode = v; render(); break;
    case 'monPrev': case 'monNext':
      if (!monthRef) { var mt = now(); monthRef = { y: mt.getFullYear(), m: mt.getMonth() }; }
      monthRef.m += a === 'monNext' ? 1 : -1; if (monthRef.m < 0) { monthRef.m = 11; monthRef.y--; } if (monthRef.m > 11) { monthRef.m = 0; monthRef.y++; }
      render(); break;
    case 'copyMonth': copyText(monthSummary()); break;
    case 'periodSheet': openPeriodSheet(); break;
    case 'pdMode': form.mode = v; drawSheet(); break;
    case 'pdNext': form.step = 'edit'; drawSheet(); break;
    case 'pdBack': form.step = 'pick'; drawSheet(); break;
    case 'pdSave': savePeriod(); break;
    /* reports */
    case 'repLock': repLocked = !repLocked; render(); break;
    case 'repFilter': repFilter = v; render(); break;
    case 'addMedia': showSheet(mediaSheet); break;
    case 'homePhoto': $('fPhoto').click(); break;
    case 'pickPhoto': if (sheetFn === mediaSheet) closeSheet(); $('fPhoto').click(); break;
    case 'pickVideo': if (sheetFn === mediaSheet) closeSheet(); $('fVideo').click(); break;
    case 'pickGalleryP': if (sheetFn === mediaSheet) closeSheet(); $('fPhotoG').click(); break;
    case 'pickGalleryV': if (sheetFn === mediaSheet) closeSheet(); $('fVideoG').click(); break;
    case 'repKind':
      if (rep && v !== rep.kind) { if (rep.photos.length) { toast('Remove the photos first.'); break; } if (rep.video) { toast('Remove the video first.'); break; } rep.kind = v; drawSheet(); }
      break;
    case 'repRm': if (rep) { var rp = rep.photos.splice(+v, 1)[0]; if (rp) URL.revokeObjectURL(rp.url); drawSheet(); } break;
    case 'repRmV': if (rep && rep.video) { URL.revokeObjectURL(rep.video.url); rep.video = null; drawSheet(); } break;
    case 'repTg': form.tg = !form.tg; drawSheet(); break;
    case 'repSave': saveReport(); break;
    case 'openRep': openRep(v); break;
    case 'repDel': repDelAsk(v); break;
    case 'repDelD': if (det) { var did = det.rec.id; cleanDet(); closeSheet(); repDelAsk(did); } break;
    case 'repSend':
      if (det && !det.busy) { var dr = det.rec; det.busy = 'send'; drawSheet(); sendRep(dr).then(function (x) { if (det && det.rec.id === x.id) { det.busy = ''; if (sheetFn === detSheet) drawSheet(); } render(); toast(x.tg === 'sent' ? (x.tgNote || 'Report sent to Telegram') : x.tg === 'unsent' ? 'Set up Telegram in Settings first' : 'Not delivered: ' + (x.tgErr || 'check Settings')); }); }
      break;
    case 'repShare': repShare(); break;
    case 'undoRep': undoRep(); break;
    /* guide, about, walkthrough, test */
    case 'goGuide': closeSheet(); tab = 'guide'; render(); window.scrollTo(0, 0); break;
    case 'goAbout': tab = 'about'; render(); window.scrollTo(0, 0); break;
    case 'cpy':
      var ctx2 = CPY[v] || ''; copyText(ctx2, true);
      var cb2 = el, old2 = cb2.textContent; cb2.textContent = 'Copied'; cb2.classList.add('done');
      setTimeout(function () { cb2.textContent = old2; cb2.classList.remove('done'); }, 1500);
      break;
    case 'openUrl': var tk = (S.settings.token || '').trim(); if (tk) openExternal('https://api.telegram.org/bot' + tk + '/getUpdates'); break;
    case 'walk': closeSheet(); tab = 'home'; render(); window.scrollTo(0, 0); startWalk(0); break;
    case 'walkNext': walkI++; if (walkI >= WALK.length) endWalk(); else walkShow(); break;
    case 'walkBack': if (walkI > 0) { walkI--; walkShow(); } break;
    case 'walkSkip': endWalk(); break;
    case 'testHome':
      readSettingsFromDom();
      push('test', 'Test notification', 'Connection check', testHtml()).then(function (e) { toast(e.status === 'sent' ? 'Test message sent to Telegram' : e.status === 'queued' ? 'No connection. Test queued.' : 'Not delivered: ' + (e.err || 'check Settings')); });
      break;
    case 'pickToggle': pick.open = !pick.open; render(); break;
    case 'pkCampus': pick.campus = v; if (v === 'tampa' && pick.bench === 'er') pick.bench = 'hem'; render(); break;
    case 'pkBench': pick.bench = v; render(); break;
    case 'pkSave': savePick(); break;
    case 'filter': logFilter = v; render(); break;
    case 'resend': var e = S.log.filter(function (x) { return x.id === v; })[0]; if (e) { e.status = 'queued'; deliver(e).then(function () { render(); toast(e.status === 'sent' ? 'Sent' : e.status === 'unsent' ? 'Set up Telegram in Settings first' : e.status === 'failed' ? 'Not delivered: ' + (e.err || 'check Settings') : 'Still queued'); }); } break;
    case 'copySummary': copyText(periodSummary()); break;
    /* settings */
    case 'showTok': var tf = $('tokf'); if (tf) tf.type = tf.type === 'password' ? 'text' : 'password'; break;
    case 'testTg': testTelegram(); break;
    case 'retry': flush().then(function () { toast(queuedCount() ? 'Still waiting. Check your connection.' : 'Nothing waiting to send'); }); break;
    case 'export': exportData(); break;
    case 'importPick': $('impf').click(); break;
    case 'clearAll': confirmSheet('Erase All Data', 'This deletes your schedule, hours, log, reports, photos, videos and settings from this phone. It cannot be undone. Export a backup first if you want to keep it.', 'Erase Everything', function () { localStorage.removeItem(KEY); try { if (DB) { DB.close(); DB = null; } if (window.indexedDB) indexedDB.deleteDatabase('apsked-media'); } catch (e) {} S = defaults(); S.ui.tourDone = true; S.ui.walkDone = true; save(); render(); toast('Erased'); }, true); break;
  }
}
function navCal(n) {
  if (cal.mode === 'month') { cal.m += n; if (cal.m < 0) { cal.m = 11; cal.y--; } if (cal.m > 11) { cal.m = 0; cal.y++; } cal.sel = cal.y + '-' + pad(cal.m + 1) + '-01'; }
  else { var d = addD(pd(cal.sel), cal.mode === 'week' ? 7 * n : n); cal.sel = ymd(d); cal.y = d.getFullYear(); cal.m = d.getMonth(); }
  render();
}
function paint(ds) {
  var b = cal.brush;
  if (b === 'clear') delete S.schedule[ds];
  else if (b === 'off') S.schedule[ds] = { type: 'off' };
  else S.schedule[ds] = { type: 'work', campus: BENCH[b].campus, bench: b, start: S.settings.defStart, end: S.settings.defEnd };
  save();
}
function repeatWeek() {
  var ws = weekStart(cal.sel);
  for (var w = 1; w <= 3; w++) for (var i = 0; i < 7; i++) {
    var src = sched(ymd(addD(ws, i))), dst = ymd(addD(ws, 7 * w + i));
    if (src) S.schedule[dst] = JSON.parse(JSON.stringify(src)); else delete S.schedule[dst];
  }
  save(); entry('sched', 'Week repeated', 'Copied to the next 3 weeks'); render(); toast('Copied to the next 3 weeks');
}
function changeKind(k) {
  form.kind = k;
  var ss = form.ds ? shiftState(form.ds) : null, base;
  if (k === 'after') base = ss ? ss.w.en : now();
  else if (k === 'before') base = ss ? new Date(ss.w.st.getTime() - 3600000) : new Date(now().getTime() - 3600000);
  else base = new Date(now().getTime() - 3600000);
  form.from = dtl(base); form.to = dtl(new Date(base.getTime() + (form.mins || 60) * 60000));
  drawSheet();
}
function testTelegram() {
  var out = $('tgres'); readSettingsFromDom();
  if (!S.settings.token || !S.settings.chatId) { out.innerHTML = '<div class="err">Enter the bot token and chat ID first.</div>'; return; }
  out.innerHTML = '<div class="mut">Sending...</div>';
  push('test', 'Test notification', 'Connection check', testHtml()).then(function (e) {
    var o = $('tgres'); if (!o) return;
    o.innerHTML = e.status === 'sent' ? '<div class="pill ok">Sent. Check your Telegram chat.</div>' : '<div class="err">' + (e.status === 'queued' ? 'No connection. Queued for later.' : 'Not delivered: ' + esc(e.err || 'check the token and chat ID')) + '</div>';
  });
}
function exportData() {
  var c = JSON.parse(JSON.stringify(S)); c.settings.token = '';
  var fname = 'ap-sked-backup-' + ymd(now()) + '.json';
  if (window.ApSkedAndroid && window.ApSkedAndroid.saveText) {
    toast(window.ApSkedAndroid.saveText(fname, JSON.stringify(c, null, 1)) ? 'Backup saved in Downloads' : 'Could not save the backup');
    return;
  }
  var blob = new Blob([JSON.stringify(c, null, 1)], { type: 'application/json' });
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname;
  document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast('Backup saved');
}
function importData(file) {
  var r = new FileReader();
  r.onload = function () {
    try {
      var j = JSON.parse(r.result);
      if (!j || !j.settings || !j.schedule) throw new Error('bad');
      confirmSheet('Import Backup', 'This replaces everything on this phone with the backup. Your bot token stays as it is now.', 'Replace', function () {
        var tok = S.settings.token; localStorage.setItem(KEY, JSON.stringify(j)); S = load(); S.settings.token = tok; S.ui.tourDone = true; save(); render(); toast('Backup restored');
      });
    } catch (e) { toast('That file is not an AP Sked backup'); }
  };
  r.readAsText(file);
}
function readSettingsFromDom() {
  [].forEach.call(document.querySelectorAll('[data-s]'), function (i) { setSetting(i); });
}
function setSetting(i) {
  var k = i.getAttribute('data-s'), v = i.value;
  if (k === 'target' || k === 'breakMin' || k === 'graceMin') { v = parseFloat(v); if (isNaN(v) || v < 0) v = defaults().settings[k]; }
  else if (k === 'defStart' || k === 'defEnd') { if (!/^\d{2}:\d{2}$/.test(v)) { i.value = S.settings[k]; return; } }
  else if (k === 'testText') { v = v.trim() || DEFTEST; i.value = v; }
  else if (typeof v === 'string' && (k === 'token' || k === 'chatId')) v = v.trim();
  S.settings[k] = v;
  save();
}

/* ---------- test message card and photo shortcut ---------- */
function tgReady() { return !!(S.settings.token && S.settings.chatId); }
function hasSentTest() { return S.log.some(function (e) { return e.type === 'test' && e.status === 'sent'; }); }
function testHtml() { return '✅ <b>AP SKED TEST</b>\n' + esc(S.settings.testText || DEFTEST) + foot(); }
function testCard() {
  if (!tgReady() || hasSentTest()) return '';
  var last = S.log.filter(function (e) { return e.type === 'test'; })[0], who2 = S.settings.receiver ? esc(S.settings.receiver) : 'your partner', st = '';
  if (last && last.status === 'queued') st = '<div class="note">A test is waiting. It sends when you are back online.</div>';
  else if (last && last.status === 'failed') st = '<div class="err">Not delivered: ' + esc(last.err || 'check Settings') + '</div>';
  if (navigator.onLine === false && !(last && last.status === 'queued')) st += '<div class="note">No connection. The test is queued and sends when you are online.</div>';
  return '<div class="card tcard" id="cardTest"><h3><i class="dot ok"></i>Telegram Is Connected</h3><div class="mut" style="margin-bottom:6px">Send a test to check it reaches ' + who2 + '. You can edit the text.</div>' +
    '<input type="text" data-s="testText" value="' + esc(S.settings.testText || DEFTEST) + '" maxlength="300" aria-label="Test message text">' + st +
    '<button class="btn" style="margin-top:2px" data-a="testHome">' + ic('send').replace('class="ic"', 'class="ic" style="vertical-align:-4px;margin-right:6px"') + 'Send Test Message</button><div class="mut" style="margin-top:6px">This card goes away after the test is sent.</div></div>';
}
function photoCard() {
  return '<button class="card pcard" id="cardPhoto" data-a="homePhoto"><span class="pci">' + ic('camera') + '</span><span style="flex:1"><b>Take Photo</b><span class="mut" style="display:block">Opens The Camera, Saves To Reports</span></span>' + ic('right') + '</button>';
}

/* ---------- pay period change ---------- */
function openPeriodSheet() {
  var cur = perRef ? periodDs(perRef) : periodFor(now());
  form = { step: 'pick', mode: 'move', st: cur.stDs, en: cur.enDs, ns: cur.stDs };
  showSheet(periodSheet);
}
function withAnch(tmp, fn) { var old = S.settings.pAnch; S.settings.pAnch = tmp; try { return fn(); } finally { S.settings.pAnch = old; } }
function newAnch(f) {
  var A = anchors();
  if (f.mode === 'move') { A = A.filter(function (a) { return dnum(a.start) < dnum(f.ns); }); A.push({ start: f.ns, len: 14 }); }
  else {
    var n = dnum(f.en) - dnum(f.st) + 1;
    A = A.filter(function (a) { var d = dnum(a.start); return d < dnum(f.st) || d > dnum(f.en); });
    A.push({ start: f.st, len: n });
  }
  return A;
}
function pdValid(f) {
  if (f.mode === 'move') return validDs(f.ns);
  return validDs(f.st) && validDs(f.en) && dnum(f.en) >= dnum(f.st) && dnum(f.en) - dnum(f.st) < 31;
}
function pdRows(f) {
  if (!pdValid(f)) return '';
  return withAnch(newAnch(f), function () {
    var base = periodDs(f.mode === 'move' ? f.ns : f.st), n1 = periodNext(base), n2 = periodNext(n1);
    function r(tag, cls, p) { return '<div class="pdr"><span class="pdt ' + cls + '">' + tag + '</span>' + shortDate(p.stDs) + ' – ' + shortDate(p.enDs) + '</div>'; }
    return '<div class="mut" style="margin-top:8px">What your periods become</div>' + r(f.mode === 'move' ? 'Starts' : 'Changed', 'ch', base) + r('Next', 'nx', n1) + r('Then', 'th', n2);
  });
}
function periodSheet() {
  var f = form, h = shHead('Change Pay Period Dates');
  function rad(v, t, d) { return '<button class="rad' + (f.mode === v ? ' on' : '') + '" data-a="pdMode" data-v="' + v + '"><span class="rd"></span><span><b>' + t + '</b><span class="mut" style="display:block">' + d + '</span></span></button>'; }
  if (f.step === 'pick') {
    return h + '<div class="mut">Periods repeat every 14 days on their own. Choose what to change.</div>' +
      rad('move', 'Move The Repeat', 'Pick a new start date. Every period from then on repeats from it. Earlier periods stay as they are.') +
      rad('adj', 'Adjust Only This Period', 'Change the start or end of one period. The periods after it continue 14 days from its new end.') +
      '<div class="two"><button class="btn out" data-a="closeSheet">Cancel</button><button class="btn" data-a="pdNext">Continue</button></div>';
  }
  if (f.mode === 'move') {
    h += '<label class="l">New start date</label><input type="date" data-f="ns" data-r="1" value="' + esc(f.ns) + '">' + pdRows(f) +
      '<div class="note">Earlier periods stay as they are. From this date, periods repeat every 14 days.</div>';
  } else {
    var n = pdValid(f) ? dnum(f.en) - dnum(f.st) + 1 : 0;
    h += '<label class="l">Start</label><input type="date" data-f="st" data-r="1" value="' + esc(f.st) + '"><label class="l">End</label><input type="date" data-f="en" data-r="1" value="' + esc(f.en) + '">' +
      (n ? '<div style="font-weight:600;color:' + (n === 14 ? 'var(--mut)' : 'var(--ex)') + '">This period becomes ' + n + ' days</div>' : '<div class="err">Choose a start and an end. The end cannot be before the start.</div>') + pdRows(f) +
      '<div class="note">Later periods keep repeating every 14 days from the new end.</div>';
  }
  return h + '<div class="two"><button class="btn out" data-a="pdBack">Back</button><button class="btn" data-a="pdSave"' + (pdValid(f) ? '' : ' disabled') + '>Save Period</button></div>';
}
function savePeriod() {
  var f = form; if (!pdValid(f)) return;
  var A = newAnch(f);
  S.settings.pAnch = A; S.settings.periodSet = true; save(); perRef = null; closeSheet(); render(); toast('Pay period dates saved');
}

/* ---------- media storage (IndexedDB) ---------- */
var DB = null;
function idb() {
  return new Promise(function (res, rej) {
    if (DB) return res(DB);
    if (!window.indexedDB) return rej(new Error('no idb'));
    var r;
    try { r = indexedDB.open('apsked-media', 1); } catch (e) { return rej(e); }
    r.onupgradeneeded = function () { r.result.createObjectStore('m'); };
    r.onsuccess = function () { DB = r.result; res(DB); };
    r.onerror = function () { rej(r.error); };
  });
}
function mPut(id, val) { return idb().then(function (db) { return new Promise(function (res, rej) { var t = db.transaction('m', 'readwrite'); t.objectStore('m').put(val, id); t.oncomplete = function () { res(); }; t.onerror = t.onabort = function () { rej(t.error || new Error('abort')); }; }); }); }
function mGet(id) { return idb().then(function (db) { return new Promise(function (res, rej) { var q = db.transaction('m', 'readonly').objectStore('m').get(id); q.onsuccess = function () { res(q.result); }; q.onerror = function () { rej(q.error); }; }); }); }
function mDel(id) { return idb().then(function (db) { return new Promise(function (res) { var t = db.transaction('m', 'readwrite'); t.objectStore('m').delete(id); t.oncomplete = t.onerror = t.onabort = function () { res(); }; }); }, function () {}); }
function blobBuf(b) {
  if (b.arrayBuffer) return b.arrayBuffer();
  return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; r.readAsArrayBuffer(b); });
}

/* ---------- reports ---------- */
var PURP = [['incident', 'Incident Report', '#DC2626'], ['proof', 'Proof Of Work', '#16A34A'], ['equip', 'Equipment Issue', '#D97706'], ['sched', 'Schedule Change', '#2563EB'], ['safety', 'Safety Concern', '#7C3AED'], ['cover', 'Coverage Request', '#0D9488'], ['other', 'Other', '#64748B']];
function purp(id) { for (var i = 0; i < PURP.length; i++) if (PURP[i][0] === id) return { id: id, n: PURP[i][1], c: PURP[i][2] }; return { id: 'other', n: 'Other', c: '#64748B' }; }
function fmtDur(s) { s = Math.round(s || 0); return Math.floor(s / 60) + ':' + pad(s % 60); }
function fmtMB(b) { return (b / 1048576).toFixed(b < 10485760 ? 1 : 0) + ' MB'; }
function findRep(id) { for (var i = 0; i < S.reports.length; i++) if (S.reports[i].id === id) return S.reports[i]; return null; }
function swRow2(id, inner, locked, openA, delA) {
  return '<div class="swr"><button class="del" data-a="' + delA + '" data-v="' + id + '">' + ic('trash') + 'Delete</button><div class="swi it" data-a="' + openA + '" data-v="' + id + '" data-lock="' + (locked ? 1 : 0) + '">' + inner + '</div></div>';
}
function repRow(r) {
  var p = purp(r.purpose), d = new Date(r.ts);
  var th = r.thumb ? '<span class="thm"><img src="' + r.thumb + '" alt="">' + (r.kind === 'video' ? '<i class="pl">' + ic('play') + '</i>' : '') + '</span>' : '<span class="thm ph">' + ic(r.kind === 'video' ? 'play' : 'image') + '</span>';
  var cnt = r.kind === 'video' ? 'Video ' + fmtDur(r.dur) : r.n + ' photo' + (r.n === 1 ? '' : 's');
  var inner = th + '<div style="flex:1;min-width:0"><span class="pc" style="background:' + p.c + '">' + esc(p.n) + '</span><div style="font-weight:600">' + shortDate(ymd(d)) + ' • ' + hm12(d) + '</div><div class="mut rn">' + esc(r.note || 'No notes') + '</div></div><div class="mut" style="text-align:right;flex:none">' + cnt + (r.tg === 'sent' ? '<br><span style="color:var(--ok)">Sent</span>' : '') + '</div>';
  return swRow2(r.id, inner, repLocked, 'openRep', 'repDel');
}
function viewRep() {
  var F = [['all', 'All'], ['incident', 'Incident'], ['proof', 'Proof'], ['equip', 'Equipment'], ['other', 'Other']];
  var list = S.reports.filter(function (r) {
    if (repFilter === 'all') return true;
    if (repFilter === 'other') return ['incident', 'proof', 'equip'].indexOf(r.purpose) < 0;
    return r.purpose === repFilter;
  });
  var h = '<div class="card"><div class="row"><div><h3>Reports</h3><div class="mut">Photo and video notes from your shifts</div></div><button class="lkb ' + (repLocked ? 'l' : 'u') + '" data-a="repLock">' + ic(repLocked ? 'lock' : 'unlock') + (repLocked ? 'Locked' : 'Unlocked') + '</button></div>' +
    '<button class="btn" data-a="addMedia">' + ic('camera').replace('class="ic"', 'class="ic" style="vertical-align:-4px;margin-right:6px"') + 'Take Photo Or Video</button>' +
    '<div class="fl" style="margin-top:10px">' + F.map(function (x) { return '<button class="fp' + (repFilter === x[0] ? ' on' : '') + '" data-a="repFilter" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
  if (!list.length) h += '<div class="empty"><b>' + (S.reports.length ? 'Nothing here' : 'No reports yet') + '</b>' + (S.reports.length ? 'Try another filter.' : 'Take a photo or a video, then add a purpose and a note.') + '</div>';
  else h += '<div>' + list.map(repRow).join('') + '</div>' + (repLocked ? '<div class="note">Unlock to swipe left and delete. Tap a report to open it.</div>' : '<div class="note">Swipe a report left to delete it.</div>');
  var sz = 0; S.reports.forEach(function (r) { sz += r.size || 0; });
  return h + (S.reports.length ? '<div class="mut" style="margin-top:8px">Reports use ' + fmtMB(sz) + ' on this phone.</div>' : '') + '</div>';
}
function mediaSheet() {
  var I = function (n) { return ic(n).replace('class="ic"', 'class="ic" style="vertical-align:-4px;margin-right:6px"'); };
  return shHead('Add To Report') + '<button class="btn" data-a="pickPhoto">' + I('camera') + 'Take Photo</button><button class="btn" data-a="pickVideo">' + I('video') + 'Record Video (Up To 60 Seconds)</button>' +
    '<button class="btn out" data-a="pickGalleryP">' + I('image') + 'Photo From Gallery</button><button class="btn out" data-a="pickGalleryV">' + I('image') + 'Video From Gallery</button>' +
    '<div class="note">A report holds up to 3 photos or 1 video. Do not capture patient information.</div>';
}
function newRepState() {
  var t = now();
  rep = { kind: 'photo', photos: [], video: null, busy: false };
  form = { purpose: 'incident', date: ymd(t), time: hmOf(t), note: '', tg: false };
}
function cleanRep() {
  if (!rep) return;
  rep.photos.forEach(function (p) { try { URL.revokeObjectURL(p.url); } catch (e) {} });
  if (rep.video) { try { URL.revokeObjectURL(rep.video.url); } catch (e) {} }
  rep = null;
}
function readImage(file) {
  return new Promise(function (res, rej) {
    var url = URL.createObjectURL(file), im = new Image();
    im.onload = function () {
      try {
        var w = im.naturalWidth, h = im.naturalHeight, sc = Math.min(1, 1600 / Math.max(w, h)), cw = Math.max(1, Math.round(w * sc)), ch = Math.max(1, Math.round(h * sc));
        var c = document.createElement('canvas'); c.width = cw; c.height = ch; c.getContext('2d').drawImage(im, 0, 0, cw, ch);
        var tc = document.createElement('canvas'), ts = 120 / Math.max(cw, ch); tc.width = Math.max(1, Math.round(cw * ts)); tc.height = Math.max(1, Math.round(ch * ts));
        tc.getContext('2d').drawImage(c, 0, 0, tc.width, tc.height);
        var thumb = tc.toDataURL('image/jpeg', 0.7);
        c.toBlob(function (b) { URL.revokeObjectURL(url); if (!b) return rej(new Error('blob')); res({ blob: b, url: URL.createObjectURL(b), thumb: thumb }); }, 'image/jpeg', 0.85);
      } catch (e) { URL.revokeObjectURL(url); rej(e); }
    };
    im.onerror = function () { URL.revokeObjectURL(url); rej(new Error('img')); };
    im.src = url;
  });
}
function readVideo(file) {
  return new Promise(function (res, rej) {
    if (file.type && file.type.indexOf('video') !== 0) return rej(new Error('That file is not a video.'));
    if (file.size > 200 * 1048576) return rej(new Error('That video is over 200 MB. Record a shorter one.'));
    var url = URL.createObjectURL(file), v = document.createElement('video'), done = false, to;
    function fin(thumb, dur) { if (done) return; done = true; clearTimeout(to); res({ file: file, url: url, thumb: thumb || '', dur: dur || 0, size: file.size }); }
    function bad(msg) { if (done) return; done = true; clearTimeout(to); URL.revokeObjectURL(url); rej(new Error(msg)); }
    v.preload = 'metadata'; v.muted = true; v.setAttribute('playsinline', '');
    to = setTimeout(function () { fin('', 0); }, 4000);
    v.onloadedmetadata = function () {
      var dur = v.duration;
      if (isFinite(dur) && dur > 61) return bad('That video is longer than 60 seconds. Record a shorter one.');
      v.onseeked = function () {
        var thumb = '';
        try { var vw = v.videoWidth || 120, vh = v.videoHeight || 120, sc = 120 / Math.max(vw, vh), c = document.createElement('canvas'); c.width = Math.round(vw * sc); c.height = Math.round(vh * sc); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); thumb = c.toDataURL('image/jpeg', 0.7); } catch (e) {}
        fin(thumb, isFinite(dur) ? dur : 0);
      };
      try { v.currentTime = 0.1; } catch (e) { fin('', isFinite(dur) ? dur : 0); }
    };
    v.onerror = function () { fin('', 0); };
    v.src = url;
  });
}
function onMedia(kind, file) {
  if (!file) return;
  if (!rep) newRepState();
  var had = rep.photos.length || rep.video;
  if (kind === 'photo') {
    if (rep.video) { toast('Remove the video first.'); return; }
    if (rep.photos.length >= 3) { toast('A report holds up to 3 photos.'); return; }
    readImage(file).then(function (r) { if (!rep) return; rep.photos.push(r); rep.kind = 'photo'; showSheet(repSheet); }, function () { toast('Could not read that photo.'); if (!had) cleanRep(); });
  } else {
    if (rep.photos.length) { toast('Remove the photos first.'); return; }
    readVideo(file).then(function (r) { if (!rep) return; if (rep.video) { try { URL.revokeObjectURL(rep.video.url); } catch (e) {} } rep.video = r; rep.kind = 'video'; showSheet(repSheet); }, function (err) { toast(err && err.message ? err.message : 'Could not read that video.'); if (!had) cleanRep(); });
  }
}
function linkShift(d) {
  var c = [ymd(d), ymd(addD(d, -1))];
  for (var i = 0; i < c.length; i++) { var w = win(c[i]); if (w && d >= new Date(w.st.getTime() - 3600000) && d <= new Date(w.en.getTime() + 3600000)) return c[i]; }
  return '';
}
function shiftText(ds) { return ds ? dayLabel(ds) + ' • ' + BENCH[sched(ds).bench].label : 'No shift at that time'; }
function repSheet() {
  var f = form, r = rep || { photos: [], video: null, kind: 'photo' }, h = shHead('New Report'), I = function (n) { return ic(n); };
  h += '<div class="seg"><button class="' + (r.kind === 'photo' ? 'on' : '') + '" data-a="repKind" data-v="photo">Photos (Up To 3)</button><button class="' + (r.kind === 'video' ? 'on' : '') + '" data-a="repKind" data-v="video">Video (Up To 60 s)</button></div>';
  if (r.kind === 'photo') {
    h += '<div class="slots">';
    for (var i = 0; i < 3; i++) {
      if (r.photos[i]) h += '<div class="slot"><img src="' + r.photos[i].url + '" alt="Photo ' + (i + 1) + '"><button class="slx" data-a="repRm" data-v="' + i + '" aria-label="Remove photo ' + (i + 1) + '">' + I('x') + '</button></div>';
      else if (i === r.photos.length) h += '<button class="slot add" data-a="pickPhoto" aria-label="Add a photo">' + I('camera') + '</button>';
      else h += '<div class="slot emp"></div>';
    }
    h += '</div><div class="mut">' + r.photos.length + ' of 3 photos added. <button class="link" data-a="pickGalleryP">Choose From Gallery</button></div>';
  } else if (r.video) {
    h += '<div class="vcard">' + (r.video.thumb ? '<img src="' + r.video.thumb + '" alt="">' : '<span class="thm ph">' + I('play') + '</span>') + '<div style="flex:1"><b>Video ' + (r.video.dur ? fmtDur(r.video.dur) : '') + '</b><div class="mut">' + fmtMB(r.video.size) + ' • Saved on this phone</div><button class="link" data-a="pickVideo">Retake</button> <button class="link" data-a="repRmV">Remove</button></div></div>' +
      (r.video.size > 49 * 1048576 ? '<div class="note">This video is over 49 MB. Telegram gets the text only.</div>' : '');
  } else {
    h += '<button class="btn out" data-a="pickVideo">' + I('video').replace('class="ic"', 'class="ic" style="vertical-align:-4px;margin-right:6px"') + 'Record Video</button><div class="mut" style="margin-top:6px">Up to 60 seconds. <button class="link" data-a="pickGalleryV">Choose From Gallery</button></div>';
  }
  var d = f.date && f.time ? at(f.date, f.time) : now();
  h += '<label class="l">Purpose</label><select data-f="purpose">' + PURP.map(function (p) { return '<option value="' + p[0] + '"' + (f.purpose === p[0] ? ' selected' : '') + '>' + p[1] + '</option>'; }).join('') + '</select>' +
    '<div class="two"><div><label class="l">Date</label><input type="date" data-f="date" data-r="1" value="' + esc(f.date) + '"></div><div><label class="l">Time</label><input type="time" data-f="time" data-r="1" value="' + esc(f.time) + '"></div></div>' +
    '<label class="l">Linked shift</label><div class="fld">' + esc(shiftText(linkShift(d))) + '</div>' +
    '<label class="l">Notes</label><textarea data-f="note" rows="3" placeholder="What happened, who was told">' + esc(f.note) + '</textarea>' +
    '<div class="row" style="margin-top:6px"><span><b>Send To Telegram</b><span class="mut" style="display:block">' + (tgReady() ? 'Sends the ' + (r.kind === 'video' ? 'video' : 'photos') + ' with the note' : 'Set up Telegram in Settings first') + '</span></span><button class="sw' + (f.tg ? ' on' : '') + '" data-a="repTg" aria-label="Send to Telegram"></button></div>' +
    '<div class="note">Reports are saved on this phone only. Do not capture patient information.</div>' +
    '<button class="btn" data-a="repSave">Save Report</button><button class="btn out" data-a="closeSheet">Cancel</button>';
  return h;
}
function saveReport() {
  if (!rep || rep.busy) return;
  var f = form, kind = rep.kind, blobs = kind === 'photo' ? rep.photos.map(function (x) { return x.blob; }) : (rep.video ? [rep.video.file] : []);
  if (!blobs.length) { toast('Add a photo or a video first.'); return; }
  if (!f.date || !f.time) { toast('Enter the date and time.'); return; }
  rep.busy = true;
  var id = uid(), d = at(f.date, f.time), size = 0, thumb = kind === 'photo' ? rep.photos[0].thumb : rep.video.thumb, dur = kind === 'video' ? rep.video.dur : 0, wantTg = !!f.tg;
  Promise.all(blobs.map(function (b) { size += b.size; return blobBuf(b).then(function (buf) { return { type: b.type || (kind === 'photo' ? 'image/jpeg' : 'video/mp4'), buf: buf }; }); }))
    .then(function (arr) { return mPut(id, { items: arr }); })
    .then(function () {
      var r = { id: id, ts: d.getTime(), purpose: f.purpose, note: (f.note || '').trim(), shift: linkShift(d), kind: kind, n: blobs.length, dur: dur, size: size, thumb: thumb || '', tg: 'none', tgErr: '' };
      S.reports.unshift(r); save();
      entry('report', 'Report: ' + purp(r.purpose).n, (kind === 'video' ? 'Video' : r.n + ' photo' + (r.n === 1 ? '' : 's')) + ' • ' + dayLabel(ymd(d)));
      closeSheet(); repFilter = 'all'; tab = 'rep'; render(); window.scrollTo(0, 0); toast('Report saved');
      if (wantTg) sendRep(r).then(function (x) { render(); toast(x.tg === 'sent' ? (x.tgNote || 'Report sent to Telegram') : x.tg === 'unsent' ? 'Saved. Set up Telegram to send it.' : 'Saved. Not delivered: ' + (x.tgErr || 'check Settings')); });
    })
    .catch(function () { if (rep) rep.busy = false; toast('Could not save. This phone may have blocked photo storage.'); });
}
function repCaption(r) {
  var p = purp(r.purpose), d = new Date(r.ts);
  var base = (r.kind === 'video' ? '🎞' : '📷') + ' <b>' + esc(p.n.toUpperCase()) + '</b>\n' + who() + '\n' + DOW[d.getDay()] + ', ' + MON[d.getMonth()].slice(0, 3) + ' ' + d.getDate() + ', ' + d.getFullYear() + ' • ' + hm12(d) +
    (r.shift && sched(r.shift) && sched(r.shift).bench ? '\nShift: ' + esc(BENCH[sched(r.shift).bench].label) : '');
  var tail = '\n\n<i>Sent via AP Sked</i>', note = r.note ? '\n\n' + esc(r.note.slice(0, 600)) : '';
  return base + note + tail;
}
function tgUrl(m) { return 'https://api.telegram.org/bot' + encodeURIComponent(S.settings.token.trim()) + '/' + m; }
function sendRep(r) {
  r.tgNote = '';
  if (!tgReady()) { r.tg = 'unsent'; r.tgErr = ''; save(); return Promise.resolve(r); }
  if (navigator.onLine === false) { r.tg = 'failed'; r.tgErr = 'No connection'; save(); return Promise.resolve(r); }
  return mGet(r.id).then(function (m) {
    var items = (m && m.items) || [], fd = new FormData(), cap = repCaption(r), chat = S.settings.chatId.trim();
    if (!items.length) throw new Error('The photos were not found on this phone');
    fd.append('chat_id', chat);
    if (r.kind === 'video') {
      var it = items[0];
      if (it.buf.byteLength > 49 * 1048576) {
        r.tgNote = 'Sent as text only. The video is too large.';
        return fetch(tgUrl('sendMessage'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chat, text: cap + '\n\n🎞 The video is too large to send. It is saved on the phone.', parse_mode: 'HTML' }) });
      }
      fd.append('caption', cap); fd.append('parse_mode', 'HTML'); fd.append('supports_streaming', 'true');
      fd.append('video', new Blob([it.buf], { type: it.type }), 'report.mp4');
      return fetch(tgUrl('sendVideo'), { method: 'POST', body: fd });
    }
    if (items.length === 1) {
      fd.append('caption', cap); fd.append('parse_mode', 'HTML'); fd.append('photo', new Blob([items[0].buf], { type: items[0].type }), 'report.jpg');
      return fetch(tgUrl('sendPhoto'), { method: 'POST', body: fd });
    }
    var media = items.map(function (x, i) { fd.append('p' + i, new Blob([x.buf], { type: x.type }), 'report' + (i + 1) + '.jpg'); var o = { type: 'photo', media: 'attach://p' + i }; if (i === 0) { o.caption = cap; o.parse_mode = 'HTML'; } return o; });
    fd.append('media', JSON.stringify(media));
    return fetch(tgUrl('sendMediaGroup'), { method: 'POST', body: fd });
  }).then(function (resp) { return resp.json(); }).then(function (j) {
    if (j && j.ok) { r.tg = 'sent'; r.tgErr = ''; } else { r.tg = 'failed'; r.tgErr = (j && j.description) || 'Telegram refused the report'; r.tgNote = ''; }
    save(); return r;
  }).catch(function (e) { r.tg = 'failed'; r.tgNote = ''; r.tgErr = e && e.message ? e.message : 'No connection'; save(); return r; });
}
function cleanDet() { if (det && det.items) det.items.forEach(function (x) { try { URL.revokeObjectURL(x.url); } catch (e) {} }); det = null; }
function openRep(id) {
  var rec = findRep(id); if (!rec) return;
  cleanDet(); det = { rec: rec, items: null, busy: '' };
  showSheet(detSheet);
  mGet(id).then(function (m) {
    if (!det || det.rec.id !== id) return;
    det.items = ((m && m.items) || []).map(function (it) { var b = new Blob([it.buf], { type: it.type }); return { blob: b, url: URL.createObjectURL(b), type: it.type }; });
    if (sheetFn === detSheet) drawSheet();
  }, function () { if (det && det.rec.id === id) { det.items = []; if (sheetFn === detSheet) drawSheet(); } });
}
function detSheet() {
  if (!det) return '';
  var r = det.rec, p = purp(r.purpose), d = new Date(r.ts), h = shHead('Report');
  h += '<span class="pc" style="background:' + p.c + '">' + esc(p.n) + '</span><div style="font-weight:600;margin-top:4px">' + DOW[d.getDay()] + ', ' + MON[d.getMonth()].slice(0, 3) + ' ' + d.getDate() + ', ' + d.getFullYear() + ' • ' + hm12(d) + '</div><div class="mut">' + esc(shiftText(r.shift)) + '</div>';
  if (r.note) h += '<div class="note" style="white-space:pre-wrap">' + esc(r.note) + '</div>';
  h += '<div class="dmed">';
  if (!det.items) h += (r.thumb ? '<img class="dimg" src="' + r.thumb + '" alt="">' : '') + '<div class="mut">Loading...</div>';
  else if (!det.items.length) h += '<div class="err">The photos or video were not found on this phone.</div>';
  else if (r.kind === 'video') h += '<video class="dimg" controls playsinline preload="metadata" src="' + det.items[0].url + '"></video>';
  else h += det.items.map(function (x, i) { return '<img class="dimg" src="' + x.url + '" alt="Photo ' + (i + 1) + '">'; }).join('');
  h += '</div>';
  var st = r.tg === 'sent' ? '<span class="pill ok">Sent to Telegram</span>' : r.tg === 'failed' ? '<div class="err">Not delivered: ' + esc(r.tgErr || 'check Settings') + '</div>' : r.tg === 'unsent' ? '<div class="mut">Telegram is not set up.</div>' : '';
  h += '<div style="margin-top:8px">' + st + (r.tgNote ? '<div class="mut">' + esc(r.tgNote) + '</div>' : '') + '</div>';
  h += '<button class="btn" data-a="repSend"' + (det.busy ? ' disabled' : '') + '>' + (det.busy === 'send' ? 'Sending...' : r.tg === 'sent' ? 'Send To Telegram Again' : 'Send To Telegram') + '</button>' +
    '<button class="btn out" data-a="repShare"' + (det.busy || !det.items || !det.items.length ? ' disabled' : '') + '>' + (det.busy === 'share' ? 'Preparing...' : r.kind === 'video' ? 'Share Video' : 'Share Card') + '</button>' +
    '<button class="btn outr" data-a="repDelD">Delete Report</button>';
  return h;
}
function loadImg(blob) { return new Promise(function (res, rej) { var u = URL.createObjectURL(blob), im = new Image(); im.onload = function () { res({ im: im, u: u }); }; im.onerror = function () { URL.revokeObjectURL(u); rej(new Error('img')); }; im.src = u; }); }
function wrapLines(ctx, text, maxW, maxLines) {
  var out = [];
  String(text).split(/\n/).forEach(function (para) {
    var line = '';
    para.split(/\s+/).forEach(function (w) { var t = line ? line + ' ' + w : w; if (line && ctx.measureText(t).width > maxW) { out.push(line); line = w; } else line = t; });
    out.push(line);
  });
  if (out.length > maxLines) { out = out.slice(0, maxLines); out[maxLines - 1] = out[maxLines - 1].replace(/.{0,2}$/, '') + '…'; }
  return out;
}
function makeCard(r, items) {
  return Promise.all(items.map(function (it) { return loadImg(it.blob); })).then(function (ims) {
    var W = 1080, p = purp(r.purpose), d = new Date(r.ts), n = ims.length, boxes = [], y = 0;
    function ratio(o) { return o.im.naturalHeight / o.im.naturalWidth; }
    if (n === 1) { var h1 = Math.max(300, Math.min(1100, Math.round(W * ratio(ims[0])))); boxes.push([0, 0, W, h1]); y = h1; }
    else if (n === 2) { boxes.push([0, 0, 540, 540], [540, 0, 540, 540]); y = 540; }
    else { var h3 = Math.max(300, Math.min(720, Math.round(W * ratio(ims[0])))); boxes.push([0, 0, W, h3], [0, h3, 540, 540], [540, h3, 540, 540]); y = h3 + 540; }
    var c = document.createElement('canvas'); c.width = W; var ctx = c.getContext('2d'), PADX = 48;
    var sans = '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif';
    ctx.font = '400 38px ' + sans;
    var meta = DOW[d.getDay()] + ', ' + MON[d.getMonth()].slice(0, 3) + ' ' + d.getDate() + ', ' + d.getFullYear() + ' • ' + hm12(d), shiftL = r.shift && sched(r.shift) && sched(r.shift).bench ? BENCH[sched(r.shift).bench].label : '';
    var lines = r.note ? wrapLines(ctx, r.note, W - PADX * 2, 9) : [];
    var textH = 14 + 40 + 62 + 46 + (shiftL ? 46 : 0) + (lines.length ? 24 + lines.length * 52 : 0) + 40 + 40 + 40;
    c.height = y + textH; ctx = c.getContext('2d');
    ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, W, y);
    ims.forEach(function (o, i) { var b = boxes[i], s = Math.min(b[2] / o.im.naturalWidth, b[3] / o.im.naturalHeight), w = o.im.naturalWidth * s, h = o.im.naturalHeight * s; ctx.drawImage(o.im, b[0] + (b[2] - w) / 2, b[1] + (b[3] - h) / 2, w, h); if (i > 0 || n === 1) { ctx.fillStyle = '#0F172A'; } });
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, y, W, textH);
    ctx.fillStyle = '#0F766E'; ctx.fillRect(0, y, W, 14);
    var ty = y + 14 + 40;
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = p.c; ctx.font = '700 52px ' + sans; ty += 40; ctx.fillText(p.n, PADX, ty);
    ctx.fillStyle = '#334155'; ctx.font = '400 34px ' + sans; ty += 54; ctx.fillText(meta, PADX, ty);
    if (shiftL) { ty += 46; ctx.fillStyle = '#64748B'; ctx.fillText(shiftL, PADX, ty); }
    if (lines.length) { ty += 24; ctx.fillStyle = '#0F172A'; ctx.font = '400 38px ' + sans; lines.forEach(function (ln) { ty += 52; ctx.fillText(ln, PADX, ty); }); }
    ty += 64; ctx.fillStyle = '#0F766E'; ctx.font = '700 30px ' + sans; ctx.fillText('AP Sked by APLabs', PADX, ty);
    ims.forEach(function (o) { URL.revokeObjectURL(o.u); });
    return new Promise(function (res, rej) { c.toBlob(function (b) { b ? res(b) : rej(new Error('card')); }, 'image/jpeg', 0.9); });
  });
}
function androidShare(blob, name, mime, text) {
  var A = window.ApSkedAndroid;
  return new Promise(function (res, rej) {
    if (!A.beginFile(name)) return rej(new Error('share'));
    var pos = 0, CH = 510000;
    function next() {
      if (pos >= blob.size) { return A.shareFile(mime, text || '') ? res() : rej(new Error('share')); }
      var rd = new FileReader();
      rd.onload = function () { var s = String(rd.result); if (!A.appendFile(s.slice(s.indexOf(',') + 1))) return rej(new Error('share')); pos += CH; setTimeout(next, 0); };
      rd.onerror = function () { rej(new Error('share')); };
      rd.readAsDataURL(blob.slice(pos, pos + CH));
    }
    next();
  });
}
function shareBlob(blob, name, mime, text) {
  if (window.ApSkedAndroid && window.ApSkedAndroid.beginFile) return androidShare(blob, name, mime, text);
  var file; try { file = new File([blob], name, { type: mime }); } catch (e) { file = null; }
  if (file && navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file], text: text, title: 'AP Sked' });
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800); toast('Saved to your downloads'); return Promise.resolve();
}
function repShare() {
  if (!det || !det.items || !det.items.length || det.busy) return;
  var r = det.rec, items = det.items; det.busy = 'share'; drawSheet();
  var p = r.kind === 'video' ? Promise.resolve({ blob: items[0].blob, name: 'ap-sked-report.mp4', mime: items[0].type || 'video/mp4' }) : makeCard(r, items).then(function (b) { return { blob: b, name: 'ap-sked-report.jpg', mime: 'image/jpeg' }; });
  p.then(function (o) { return shareBlob(o.blob, o.name, o.mime, purp(r.purpose).n + (r.note ? ': ' + r.note.slice(0, 200) : '')); })
    .catch(function (e) { if (e && e.name === 'AbortError') return; toast('Could not share this report.'); })
    .then(function () { if (det) { det.busy = ''; if (sheetFn === detSheet) drawSheet(); } });
}
var undoRepBuf = null;
function undoToast(msg, a) {
  var t = $('toast'); t.innerHTML = esc(msg) + ' <button class="tu" data-a="' + a + '">Undo</button>'; t.hidden = false;
  clearTimeout(toast.h); toast.h = setTimeout(function () { t.hidden = true; }, 6000);
}
function repDelAsk(id) {
  var r = findRep(id); if (!r) return;
  confirmSheet('Delete This Report?', 'The ' + (r.kind === 'video' ? 'video' : 'photos') + ' and the note are removed from this phone. Anything already sent to Telegram stays in the chat.', 'Delete', function () { doRepDel(id); }, true);
}
function doRepDel(id) {
  cleanDet();
  var i = -1; S.reports.forEach(function (x, k) { if (x.id === id) i = k; });
  if (i < 0) return;
  var r = S.reports.splice(i, 1)[0]; save();
  if (undoRepBuf) { clearTimeout(undoRepBuf.t); mDel(undoRepBuf.r.id); }
  undoRepBuf = { r: r, i: i, t: setTimeout(function () { mDel(r.id); undoRepBuf = null; }, 6000) };
  entry('report', 'Report deleted', purp(r.purpose).n);
  render(); undoToast('Report deleted', 'undoRep');
}
function undoRep() {
  if (!undoRepBuf) return;
  var u = undoRepBuf; undoRepBuf = null; clearTimeout(u.t);
  S.reports.splice(Math.min(u.i, S.reports.length), 0, u.r); save(); $('toast').hidden = true; render(); toast('Report restored');
}

/* ---------- telegram guide and about ---------- */
var CPY = {};
function openExternal(url) {
  if (window.ApSkedAndroid && window.ApSkedAndroid.openUrl) { window.ApSkedAndroid.openUrl(url); return; }
  window.open(url, '_blank', 'noopener');
}
function viewGuide() {
  var tok = (S.settings.token || '').trim(), url = 'https://api.telegram.org/bot' + (tok || '<YOUR_BOT_TOKEN>') + '/getUpdates';
  CPY = { newbot: '/newbot', link: 'https://t.me/<your_bot_username>', url: url, start: '/start@<your_bot_username>' };
  function cmd(key, text, label) { return '<div class="cmd"><code>' + esc(text) + '</code><button class="cp" data-a="cpy" data-v="' + key + '">' + (label || 'Copy') + '</button></div>'; }
  return '<button class="link gb" data-a="goSet">' + ic('left').replace('class="ic"', 'class="ic" style="vertical-align:-5px"') + ' Back To Settings</button>' +
    '<div class="card"><h2 class="gh">How To Set Up Telegram</h2><div class="mut">4 steps. About 3 minutes. Your Bot Token and Chat ID stay on this phone.</div></div>' +
    '<div class="card"><div class="gs"><span class="num">1</span><b>Create A Bot With BotFather</b></div>' +
    '<ol class="gl"><li>Open <b>@BotFather</b> in Telegram.</li><li>Send this command:' + cmd('newbot', '/newbot') + '</li><li>Enter a display name, for example AP Sked.</li><li>Enter a unique username that ends in <b>bot</b>, for example &lt;your_bot_username&gt;.</li><li>Copy the <b>HTTP API token</b> it gives you. It looks like &lt;YOUR_BOT_TOKEN&gt;.</li></ol></div>' +
    '<div class="card"><div class="gs"><span class="num">2</span><b>Start Your Bot</b></div>' +
    '<ol class="gl"><li>Open your bot and tap <b>Start</b>, or send /start:' + cmd('link', 'https://t.me/<your_bot_username>') + '</li></ol>' +
    '<div class="note">Using a shared group? Create the group, add the bot, then send this in the group. The group Chat ID starts with -100.' + cmd('start', '/start@<your_bot_username>') + '</div></div>' +
    '<div class="card"><div class="gs"><span class="num">3</span><b>Find Your Chat ID</b></div>' +
    '<ol class="gl"><li>Send a message such as hi to your bot or group.</li><li>Open this link' + (tok ? '. It uses the Bot Token saved in Settings:' : ' after you replace the token:') + cmd('url', url, 'Copy URL') + (tok ? '<button class="btn out sm" data-a="openUrl" style="margin:2px 0 4px">Open Link</button>' : '') + '</li><li>Find <code>"chat":{"id":</code> and copy the number after it. A group number starts with -100.</li></ol>' +
    '<div class="note">If you see <code>"result":[]</code>, send another message in the chat and refresh the link.</div></div>' +
    '<div class="card"><div class="gs"><span class="num">4</span><b>Paste And Test</b></div>' +
    '<ol class="gl"><li>Paste the Bot Token and Chat ID into <b>Settings, Telegram</b>. Spaces at the start or end are removed for you.</li><li>Tap <b>Send Test Notification</b>.</li></ol>' +
    '<div class="note">Both values are saved on this phone only. Repeat the setup on any other phone you use.</div><button class="btn" data-a="goSet">Go To Settings</button></div>' +
    '<div class="card"><h3 style="margin-bottom:4px">Troubleshooting</h3>' +
    '<div class="ts"><b>404 Not Found</b><div class="mut">The token is cut off, or /getUpdates is missing at the end of the link.</div></div>' +
    '<div class="ts"><b>"result":[]</b><div class="mut">The bot has not received a message yet. Send one in the chat and refresh the link.</div></div>' +
    '<div class="ts"><b>Bad Request: chat not found</b><div class="mut">The bot was not started in that chat, the Chat ID is wrong, or there are extra spaces in the token or ID.</div></div></div>';
}
function viewAbout() {
  var I = function (n) { return ic(n); };
  return '<button class="link gb" data-a="goSet">' + I('left').replace('class="ic"', 'class="ic" style="vertical-align:-5px"') + ' Back To Settings</button>' +
    '<div class="card" style="text-align:center"><svg class="lgo big" viewBox="0 0 100 100" aria-hidden="true"><use href="#lg"/></svg><h2 class="gh" style="margin-top:8px">AP Sked</h2><div class="tagl">Walking in grace, shift by shift.</div></div>' +
    '<div class="card"><div class="row"><span>Version</span><b>' + VER + '</b></div><div class="row"><span>Made By</span><b>APLabs</b></div><div class="row"><span>Your Data</span><b>Stays On This Phone</b></div></div>' +
    '<div class="card"><button class="ck" data-a="help"><span class="tx">How To Use</span>' + I('right') + '</button><button class="ck" data-a="goGuide"><span class="tx">Set Up Telegram</span>' + I('right') + '</button><button class="ck" data-a="tour"><span class="tx">Replay Welcome</span>' + I('right') + '</button><button class="ck" data-a="walk"><span class="tx">Replay Walkthrough</span>' + I('right') + '</button></div>' +
    '<div class="mut" style="text-align:center">Telegram is used only to send your alerts. AP Sked has no account and no server.</div>';
}

/* ---------- walkthrough ---------- */
var WALK = [
  { tab: 'home', sel: ['#cardTk', '#cardShift'], t: 'Tap Clock In When You Start', p: 'Your partner gets a Telegram message with the time. Tap Clock Out when you leave.' },
  { tab: 'home', sel: ['#cardPhoto'], t: 'Take A Photo Or Video', p: 'Add up to 3 photos or one video of up to 60 seconds, with a purpose and a note.' },
  { tab: 'home', sel: ['#cardUp'], t: 'Unlock To Delete A Day', p: 'It starts Locked so nothing is removed by accident. Unlock, then swipe a day left.' },
  { tab: 'home', sel: ['#tabs button[data-v="cal"]'], t: 'Plan Your Month', p: 'Tap a day to pick a bench or mark it OFF. Quick Fill paints a whole month fast.' },
  { tab: 'home', sel: ['#tabs button[data-v="log"]'], t: 'Watch Your 72 Hours', p: 'See the current and next pay period, and your hours for the month.' },
  { tab: 'home', sel: ['#tabs button[data-v="rep"]'], t: 'Your Photo And Video Reports', p: 'Find every report here. Send one to Telegram or share it as a card.' },
  { tab: 'set', sel: ['#cardTg'], t: 'Connect Telegram First', p: 'Open the setup guide, paste your Bot Token and Chat ID, then send a test.' }
];
function startWalk(i) { walking = true; walkI = i || 0; walkShow(); }
function walkShow() {
  var st = WALK[walkI]; if (!st) { endWalk(); return; }
  if (st.tab && tab !== st.tab) { tab = st.tab; render(); window.scrollTo(0, 0); }
  var el = null; for (var k = 0; k < st.sel.length && !el; k++) el = document.querySelector(st.sel[k]);
  if (el && el.scrollIntoView) { try { el.scrollIntoView({ block: 'center' }); } catch (e) {} }
  setTimeout(function () { if (walking) walkPlace(st, el); }, 90);
}
function walkPlace(st, el) {
  var L = $('walk'); if (!L) { L = document.createElement('div'); L.id = 'walk'; document.body.appendChild(L); }
  var r = el ? el.getBoundingClientRect() : null, pdn = 4, vh = window.innerHeight, last = walkI === WALK.length - 1;
  var spot = r ? '<div class="wsp" style="left:' + (r.left - pdn) + 'px;top:' + (r.top - pdn) + 'px;width:' + (r.width + pdn * 2) + 'px;height:' + (r.height + pdn * 2) + 'px"></div>' : '<div class="wdim"></div>';
  L.innerHTML = spot + '<div class="wtip" id="wtip" role="dialog" aria-live="polite"><b>' + esc(st.t) + '</b><p>' + esc(st.p) + '</p><div class="wft"><div class="dots" style="margin:0">' + WALK.map(function (x, i) { return '<i class="' + (i === walkI ? 'on' : '') + '"></i>'; }).join('') + '</div><div style="display:flex;align-items:center;gap:6px">' + (walkI > 0 ? '<button class="link" data-a="walkBack">Back</button>' : '<button class="link" data-a="walkSkip">Skip</button>') + '<button class="btn sm" data-a="walkNext">' + (last ? 'Done' : 'Next') + '</button></div></div></div>';
  var tip = $('wtip'), th = tip.offsetHeight, top;
  if (!r) top = (vh - th) / 2;
  else if (r.bottom + 14 + th < vh - 8) top = r.bottom + 14;
  else if (r.top - 14 - th >= 8) top = r.top - 14 - th;
  else top = vh - th - 8;
  tip.style.top = Math.max(8, top) + 'px';
}
function endWalk() {
  var L = $('walk'); if (L) L.remove();
  walking = false; S.ui.walkDone = true; save(); tab = 'home'; render(); window.scrollTo(0, 0);
}
window.addEventListener('resize', function () { if (walking) walkShow(); });
window.apBack = function () {
  if (VM) { if (VM.st === 'ok' && VM.tab !== 'cal') { VM.tab = 'cal'; vRender(); window.scrollTo(0, 0); return true; } return false; }
  if (walking) { endWalk(); return true; }
  if (sheetOpen()) { closeSheet(); return true; }
  if (tab === 'guide' || tab === 'about') { tab = 'set'; render(); window.scrollTo(0, 0); return true; }
  if (tab !== 'home') { tab = 'home'; render(); window.scrollTo(0, 0); return true; }
  return false;
};

/* ---------- events ---------- */
function closeSw() { if (swOpen) { swOpen.style.transition = 'transform .15s'; swOpen.style.transform = 'translateX(0)'; swOpen = null; } }
var lastDown = { x: 0, y: 0 };
document.addEventListener('pointerdown', function (e) {
  lastDown = { x: e.clientX, y: e.clientY };
  var r = e.target.closest('.swi');
  if (swOpen && r !== swOpen && !e.target.closest('.del')) closeSw();
  if (!r || r.getAttribute('data-lock') === '1') return;
  swipe = { el: r, x: e.clientX, y: e.clientY, base: r === swOpen ? -78 : 0, drag: false, cur: r === swOpen ? -78 : 0 };
});
document.addEventListener('pointermove', function (e) {
  if (!swipe) return;
  var dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
  if (!swipe.drag) {
    if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { swipe.drag = true; swipe.el.style.transition = 'none'; try { swipe.el.setPointerCapture(e.pointerId); } catch (x) {} }
    else return;
  }
  swipe.cur = Math.max(-78, Math.min(0, swipe.base + dx));
  swipe.el.style.transform = 'translateX(' + swipe.cur + 'px)';
});
function endSwipe() {
  if (!swipe) return;
  if (swipe.drag) {
    swMoved = true; setTimeout(function () { swMoved = false; }, 80);
    var open = swipe.cur < -39;
    swipe.el.style.transition = 'transform .15s'; swipe.el.style.transform = open ? 'translateX(-78px)' : 'translateX(0)';
    swOpen = open ? swipe.el : null;
  }
  swipe = null;
}
document.addEventListener('pointerup', endSwipe);
document.addEventListener('pointercancel', endSwipe);
document.addEventListener('click', function (e) {
  if (swMoved) return;
  if (e.clientX && Math.hypot(e.clientX - lastDown.x, e.clientY - lastDown.y) > 12) return;
  var row = e.target.closest('.swi');
  if (row && row === swOpen) { closeSw(); return; }
  var t = e.target.closest('[data-a]'); if (!t) return;
  act(t.getAttribute('data-a'), t);
});
document.addEventListener('input', function (e) {
  var t = e.target;
  if (t.hasAttribute('data-f')) { form[t.getAttribute('data-f')] = t.value; }
  else if (t.hasAttribute('data-p')) { pick[t.getAttribute('data-p')] = t.value; var ph = $('pkHrs'); if (ph) ph.textContent = pkHours(); }
});
document.addEventListener('change', function (e) {
  var t = e.target;
  if (t.hasAttribute('data-f')) { form[t.getAttribute('data-f')] = t.value; if (t.hasAttribute('data-r') && sheetFn) { if (sheetFn === shareSheet) form.link = ''; if (t.getAttribute('data-f') === 'from' && form.mins) form.to = dtl(new Date(new Date(form.from).getTime() + form.mins * 60000)); if (t.getAttribute('data-f') === 'to') form.mins = 0; drawSheet(); } }
  else if (t.hasAttribute('data-p')) { pick[t.getAttribute('data-p')] = t.value; }
  else if (t.hasAttribute('data-s')) { setSetting(t); if (tab === 'set') { header(); banner(); } }
  else if (t.id === 'impf' && t.files && t.files[0]) { importData(t.files[0]); t.value = ''; }
  else if (t.classList && t.classList.contains('mf')) { var mf = t.files && t.files[0]; var mk = t.getAttribute('data-k'); t.value = ''; if (mf) onMedia(mk, mf); }
});
window.addEventListener('online', function () { flush(); });
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredInstall = e; banner(); });
document.addEventListener('visibilitychange', function () { if (!document.hidden) { flush(); if (!sheetOpen()) render(); } });
window.addEventListener('focus', function () { flush(); });
setInterval(function () { if (tab === 'home' && !sheetOpen() && !walking && !document.hidden) view(); }, 30000);

/* ---------- share schedule (snapshot, no cloud) ---------- */
function b64u(bytes) { var s = ''; for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function unb64u(str) { str = str.replace(/-/g, '+').replace(/_/g, '/'); while (str.length % 4) str += '='; var s = atob(str), b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; }
function streamBytes(bytes, Ctor, fmt) {
  var cs = new Ctor(fmt), w = cs.writable.getWriter(); function nop() {} w.write(bytes).catch(nop); w.close().catch(nop);
  return new Response(cs.readable).arrayBuffer().then(function (b) { return new Uint8Array(b); });
}
function packSnap(obj) {
  var bytes = new TextEncoder().encode(JSON.stringify(obj));
  if (window.CompressionStream) return streamBytes(bytes, window.CompressionStream, 'deflate-raw').then(function (z) { return 'z' + b64u(z); }).catch(function () { return 'p' + b64u(bytes); });
  return Promise.resolve('p' + b64u(bytes));
}
function unpackSnap(code) {
  return Promise.resolve().then(function () {
    var k = code.charAt(0), raw = unb64u(code.slice(1));
    if (k === 'p') return JSON.parse(new TextDecoder().decode(raw));
    if (k === 'z' && window.DecompressionStream) return streamBytes(raw, window.DecompressionStream, 'deflate-raw').then(function (b) { return JSON.parse(new TextDecoder().decode(b)); });
    throw new Error('fmt');
  });
}
function snapEntries(from, to) {
  var a = dnum(from), out = [];
  function add(ds, bench, st, en) {
    if (ds < from || ds > to) return;
    var bi = bench === 'off' ? 5 : BK.indexOf(bench); if (bi < 0) return;
    out.push([dnum(ds) - a, bi, bench === 'off' ? '' : st.replace(':', ''), bench === 'off' ? '' : en.replace(':', '')]);
  }
  Object.keys(S.schedule).forEach(function (ds) { var s = S.schedule[ds]; if (s.type === 'off') add(ds, 'off'); else add(ds, s.bench, s.start, s.end); });
  S.pickups.forEach(function (p) { if (validDs(p.date) && p.start && p.end) add(p.date, p.bench, p.start, p.end); });
  return out.sort(function (x, y) { return x[0] - y[0]; });
}
function readSnap(o) {
  if (!o || o.v !== 1 || !validDs(o.f) || !validDs(o.e) || !isFinite(o.t)) throw new Error('bad');
  var base = dnum(o.f), map = {}, cnt = 0;
  (Array.isArray(o.d) ? o.d : []).slice(0, 500).forEach(function (r) {
    if (!Array.isArray(r)) return;
    var n = +r[0], bi = +r[1];
    if (!(n >= 0 && n <= 800) || !(bi >= 0 && bi <= 5)) return;
    var e = { b: bi === 5 ? 'off' : BK[bi] };
    if (bi !== 5) {
      if (!/^\d{4}$/.test(r[2]) || !/^\d{4}$/.test(r[3])) return;
      var h1 = +r[2].slice(0, 2), m1 = +r[2].slice(2), h2 = +r[3].slice(0, 2), m2 = +r[3].slice(2);
      if (h1 > 23 || h2 > 23 || m1 > 59 || m2 > 59) return;
      e.st = r[2].slice(0, 2) + ':' + r[2].slice(2); e.en = r[3].slice(0, 2) + ':' + r[3].slice(2);
    }
    var ds = dfrom(base + n); (map[ds] = map[ds] || []).push(e); cnt++;
  });
  return { t: +o.t, n: String(o.n || '').slice(0, 40), f: o.f, e: o.e, map: map, cnt: cnt };
}
function stampLabel(t) { var d = new Date(t); return shortDate(ymd(d)) + ', ' + hm12(d); }
function icsDt(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00'; }
function icsText(sn) {
  var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//APLabs//AP Sked//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  Object.keys(sn.map).sort().forEach(function (ds) {
    sn.map[ds].forEach(function (e, i) {
      if (e.b === 'off') return;
      var st = at(ds, e.st), en = at(ds, e.en); if (en <= st) en = addD(en, 1);
      L.push('BEGIN:VEVENT', 'UID:' + ds + '-' + i + '@apsked.aplabs', 'DTSTAMP:' + stamp, 'DTSTART:' + icsDt(st), 'DTEND:' + icsDt(en), 'SUMMARY:' + BENCH[e.b].label.replace(/,/g, ' '), 'END:VEVENT');
    });
  });
  L.push('END:VCALENDAR');
  return L.join('\r\n') + '\r\n';
}
function sendIcs(sn) {
  if (!sn.cnt || !Object.keys(sn.map).some(function (k) { return sn.map[k].some(function (e) { return e.b !== 'off'; }); })) { toast('No working shifts to add'); return; }
  var blob = new Blob([icsText(sn)], { type: 'text/calendar;charset=utf-8' });
  shareBlob(blob, 'AP-Sked-Schedule.ics', 'text/calendar', 'AP Sked schedule').catch(function (e) { if (e && e.name === 'AbortError') return; toast('Could not share the calendar file.'); });
}
/* owner side */
function openShare() {
  var t = ymd(now());
  form = { rng: 'shown', from: t, to: ymd(addD(now(), 29)), link: '' };
  showSheet(shareSheet);
}
function shownMonth() { if (cal.mode === 'month') return { y: cal.y, m: cal.m }; var d = pd(cal.sel); return { y: d.getFullYear(), m: d.getMonth() }; }
function shRange() {
  var f = form, t = ymd(now()), d = now();
  if (f.rng === '30') return [t, ymd(addD(d, 29))];
  if (f.rng === 'per') { var p = periodFor(d); return [p.stDs, p.enDs]; }
  if (f.rng === 'shown') { var mv = shownMonth(); return [mv.y + '-' + pad(mv.m + 1) + '-01', mv.y + '-' + pad(mv.m + 1) + '-' + pad(new Date(mv.y, mv.m + 1, 0).getDate())]; }
  return [f.from || t, f.to || t];
}
function shareSheet() {
  var f = form, r = shRange(), n = validDs(r[0]) && validDs(r[1]) && r[0] <= r[1] ? snapEntries(r[0], r[1]).filter(function (x) { return x[1] !== 5; }).length : 0;
  function opt(v, t) { return '<button class="ck' + (f.rng === v ? ' done' : '') + '" data-a="shRange" data-v="' + v + '"><span class="cb">' + (f.rng === v ? ic('check') : '') + '</span><span class="tx">' + t + '</span></button>'; }
  var h = shHead('Share Schedule') + '<div class="mut">Send a copy of your schedule. The other person can view it but not change it. It is a copy as of now. Later changes are not sent automatically.</div>' +
    '<label class="l">What To Include</label>' + opt('shown', 'Month Shown (' + MON[shownMonth().m] + ' ' + shownMonth().y + ')') + opt('30', 'Next 30 Days') + opt('per', 'This Pay Period') + opt('pick', 'Pick Dates');
  if (f.rng === 'pick') h += '<div class="two"><div><label class="l">From</label><input type="date" data-f="from" data-r="1" value="' + esc(f.from) + '"></div><div><label class="l">To</label><input type="date" data-f="to" data-r="1" value="' + esc(f.to) + '"></div></div>';
  h += '<div class="row"><span>' + shortDate(r[0]) + ' – ' + shortDate(r[1]) + '</span><b>' + n + ' working shift' + (n === 1 ? '' : 's') + '</b></div>' +
    '<div class="note"><b>Shared:</b> shift dates, times and bench names' + (S.settings.name ? ', and your name (' + esc(S.settings.name) + ')' : '') + '.<br><b>Never shared:</b> hours, pay, reports, notes, Telegram details.<br>Anyone who gets the link or file can read it. The link cannot be turned off after it is sent.</div>';
  if (f.link) {
    h += '<label class="l">Link</label><textarea id="shlink" readonly rows="3">' + esc(f.link) + '</textarea><div class="two"><button class="btn" data-a="shSend">Share Link</button><button class="btn out" data-a="shCopy">Copy Link</button></div>';
  } else {
    h += '<button class="btn" data-a="shLink">Share As Link</button>';
  }
  h += '<button class="btn out" data-a="shIcs">Share As Calendar File</button>';
  return h;
}
function shCheck() {
  var r = shRange();
  if (!validDs(r[0]) || !validDs(r[1])) { toast('Choose the dates'); return null; }
  if (r[0] > r[1]) { toast('The end date must be after the start'); return null; }
  if (dnum(r[1]) - dnum(r[0]) > 400) { toast('Choose 13 months or less'); return null; }
  var d = snapEntries(r[0], r[1]);
  if (!d.length) { toast('Nothing is scheduled in this range'); return null; }
  return { v: 1, t: Date.now(), n: (S.settings.name || '').slice(0, 40), f: r[0], e: r[1], d: d };
}
function shMakeLink() {
  var o = shCheck(); if (!o) return;
  packSnap(o).then(function (code) { form.link = PUBURL + '#s=' + code; if (sheetFn === shareSheet) drawSheet(); }).catch(function () { toast('Could not create the link.'); });
}
function shMakeIcs() {
  var o = shCheck(); if (!o) return;
  var sn; try { sn = readSnap(o); } catch (e) { toast('Could not create the file.'); return; }
  sendIcs(sn);
}
function shSendLink() {
  var u = form.link; if (!u) return;
  if (navigator.share) navigator.share({ title: 'AP Sked Schedule', text: 'My schedule, ' + shortDate(shRange()[0]) + ' – ' + shortDate(shRange()[1]), url: u }).catch(function (e) { if (e && e.name === 'AbortError') return; shCopyLink(); });
  else shCopyLink();
}
function shCopyLink() {
  var u = form.link; if (!u) return;
  function fb() { var t = $('shlink'); if (t) { t.focus(); t.select(); try { document.execCommand('copy'); toast('Link copied'); return; } catch (e) {} } toast('Select the link and copy it'); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(function () { toast('Link copied'); }, fb); else fb();
}
/* viewer side */
function ownerHasData() { return !!(S.ui.tourDone || Object.keys(S.schedule).length || S.settings.token); }
function readSaved() { try { var r = JSON.parse(localStorage.getItem(VKEY)); return r && typeof r.code === 'string' ? r : null; } catch (e) { return null; } }
function clearHash() { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
function keepHash(code) { try { history.replaceState(null, '', location.pathname + location.search + '#s=' + code); } catch (e) {} }
function vStart(sn) {
  if (sn.code) keepHash(sn.code);
  VM.sn = sn; VM.st = 'ok'; VM.tab = 'cal';
  var t = ymd(now()), inR = t >= sn.f && t <= sn.e, ref = inR ? t : sn.f, p = ref.split('-');
  VM.y = +p[0]; VM.m = +p[1] - 1; VM.sel = ref;
  vRender();
}
function bootViewer() {
  var mh = /^#s=([A-Za-z0-9_-]+)/.exec(location.hash), saved = readSaved(), owner = ownerHasData();
  if (mh) {
    VM = { st: 'loading', tab: 'cal', preview: owner, code: mh[1], other: null };
    vRender();
    unpackSnap(mh[1]).then(readSnap).then(function (sn) {
      sn.code = VM.code;
      if (owner) { vStart(sn); return; }
      if (!saved) { try { localStorage.setItem(VKEY, JSON.stringify({ code: VM.code, t: sn.t })); } catch (e) {} vStart(sn); return; }
      if (saved.code === VM.code) { vStart(sn); return; }
      return unpackSnap(saved.code).then(readSnap).then(function (old) { old.code = saved.code; VM.other = old; VM.fresh = sn; VM.st = 'choose'; vRender(); }, function () { try { localStorage.setItem(VKEY, JSON.stringify({ code: VM.code, t: sn.t })); } catch (e) {} vStart(sn); });
    }).catch(function () { VM.st = 'bad'; vRender(); });
    return true;
  }
  if (saved && !owner && localStorage.getItem('apsked.viewoff') !== '1') {
    VM = { st: 'loading', tab: 'cal', preview: false, code: saved.code, other: null };
    vRender();
    unpackSnap(saved.code).then(readSnap).then(function (sn) { sn.code = saved.code; vStart(sn); }).catch(function () { VM = null; render(); });
    return true;
  }
  return false;
}
function vHeader() {
  var n = VM.sn && VM.sn.n;
  $('hdr').innerHTML = '<svg class="lgo" viewBox="0 0 100 100" aria-hidden="true"><use href="#lg"/></svg><div class="hn"><b>AP Sked</b><span>by APLabs</span></div>' +
    '<div class="hr"><b>' + esc(n ? n + '’s Schedule' : 'Shared Schedule') + '</b><span>View Only</span></div>';
}
function vTabs() {
  if (VM.st !== 'ok') { $('tabs').innerHTML = ''; return; }
  var T = [['cal', 'Calendar', 'cal'], ['up', 'Upcoming', 'list'], ['ics', 'Add To My Calendar', 'file']];
  $('tabs').innerHTML = T.map(function (t) { return '<button class="' + (VM.tab === t[0] ? 'on' : '') + '" data-a="vTab" data-v="' + t[0] + '">' + ic(t[2]) + t[1] + '</button>'; }).join('');
}
function vBanner() {
  var h = '';
  if (VM.st === 'ok') {
    h = '<div class="banner"><div><b>Snapshot from ' + esc(stampLabel(VM.sn.t)) + '</b><br>It may be out of date. Ask for a new link after a change.' + (VM.preview ? '<br>This is a preview of what the other person sees.' : '') + '</div></div>';
  }
  $('banner').innerHTML = h;
}
function vRender() { vHeader(); vBanner(); vTabs(); $('view').innerHTML = vView(); }
function vTags(ds) {
  var a = VM.sn.map[ds]; if (!a) return '';
  return a.map(function (e) { return e.b === 'off' ? '<span class="tag" style="background:' + OFFC + '">OFF</span>' : '<span class="tag" style="background:' + BENCH[e.b].c + '">' + BENCH[e.b].s + '</span>'; }).join('');
}
function vView() {
  var sn = VM.sn, h = '';
  if (VM.st === 'loading') return '<div class="card"><h3>Opening Schedule</h3><div class="mut">One moment.</div></div>';
  if (VM.st === 'bad') {
    var sv = readSaved();
    return '<div class="card"><h3>This Link Cannot Be Opened</h3><div class="mut">The link may be cut off or copied incorrectly. Ask for a new one.</div>' + (sv ? '<button class="btn out" data-a="vSaved">Show Saved Schedule</button>' : '') + (VM.preview ? '<button class="btn out" data-a="vBack">Back To My App</button>' : '') + '</div>';
  }
  if (VM.st === 'choose') {
    var nw = VM.fresh.t > VM.other.t;
    return '<div class="card"><h3>' + (nw ? 'Newer Snapshot Found' : 'Older Snapshot Found') + '</h3><div class="mut">This link is from ' + esc(stampLabel(VM.fresh.t)) + '. The saved one on this phone is from ' + esc(stampLabel(VM.other.t)) + '.</div>' +
      '<button class="btn" data-a="vUseNew">Use This Link</button><button class="btn out" data-a="vKeep">Keep Saved Schedule</button></div>';
  }
  if (VM.preview) h += '<button class="btn out" style="margin:0 0 10px" data-a="vBack">Back To My App</button>';
  if (VM.tab === 'cal') h += vCal();
  else if (VM.tab === 'up') h += vUp();
  else h += vIcsView();
  return h;
}
function vCal() {
  var sn = VM.sn, y = VM.y, m = VM.m, first = new Date(y, m, 1), lead = (first.getDay() + 6) % 7, dim = new Date(y, m + 1, 0).getDate(), td = ymd(now());
  var h = '<div class="card"><div class="cnav"><button class="ib" data-a="vPrev" aria-label="Previous month">' + ic('left') + '</button><b>' + MON[m] + ' ' + y + '</b><span style="display:flex;gap:6px;align-items:center"><button class="link" data-a="vToday">Today</button><button class="ib" data-a="vNext" aria-label="Next month">' + ic('right') + '</button></span></div><div class="cal">';
  ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(function (d) { h += '<div class="wd">' + d + '</div>'; });
  for (var i = 0; i < lead; i++) h += '<div class="d x"></div>';
  for (var d = 1; d <= dim; d++) {
    var ds = y + '-' + pad(m + 1) + '-' + pad(d);
    h += '<button class="d' + (ds === td ? ' today' : '') + (ds === VM.sel ? ' sel' : '') + '" data-a="vPick" data-v="' + ds + '">' + d + vTags(ds) + '</button>';
  }
  h += '</div><div class="mut" style="margin-top:8px">HEM Hematology, URI Urinalysis, CHE Chemistry, ED Solo coverage, ER Northdale Solo coverage. This snapshot covers ' + shortDate(sn.f) + ' – ' + shortDate(sn.e) + '.</div></div>';
  var ds2 = VM.sel, a = sn.map[ds2];
  h += '<div class="card"><h3>' + DOWL[pd(ds2).getDay()] + ', ' + shortDate(ds2) + '</h3>';
  if (!a) h += '<div class="mut">' + (ds2 < sn.f || ds2 > sn.e ? 'Not in this snapshot.' : 'Nothing scheduled.') + '</div>';
  else a.forEach(function (e) {
    if (e.b === 'off') { h += '<div class="mut">Day off</div>'; return; }
    var st = at(ds2, e.st), en = at(ds2, e.en); if (en <= st) en = addD(en, 1);
    h += '<div style="margin-top:6px">' + benchChip(e.b) + '</div><div class="mut" style="margin-top:4px">' + t12(e.st) + ' – ' + t12(e.en) + (en.getDate() !== st.getDate() ? ' (ends next day)' : '') + '</div>' + (BENCH[e.b].solo ? '<div class="note">Solo coverage.</div>' : '');
  });
  return h + '</div>';
}
function vUp() {
  var sn = VM.sn, t = ymd(now()), keys = Object.keys(sn.map).filter(function (k) { return k >= t && sn.map[k].some(function (e) { return e.b !== 'off'; }); }).sort(), h = '<div class="card"><h3>Upcoming</h3>';
  if (!keys.length) return h + '<div class="mut">No shifts ahead in this snapshot, which ends ' + shortDate(sn.e) + '. Ask for a new link.</div></div>';
  keys.slice(0, 31).forEach(function (ds) {
    sn.map[ds].forEach(function (e) {
      if (e.b === 'off') return;
      h += '<div class="row" style="border-bottom:1px solid var(--line);padding:8px 0"><div><b>' + dayLabel(ds) + '</b><div class="mut">' + t12(e.st) + ' – ' + t12(e.en) + '</div></div>' + benchChip(e.b) + '</div>';
    });
  });
  return h + '</div>';
}
function vIcsView() {
  var h = '<div class="card"><h3>Add To My Calendar</h3><div class="mut">Adds these shifts to your phone’s Calendar app as a copy. It does not update. Ask for a new link after a change.</div><button class="btn" data-a="vIcs">Download Calendar File</button><div class="note">Then tap the file and choose Add All.</div></div>';
  if (!VM.preview) h += '<div class="card"><h3>Saved On This Phone</h3><div class="mut">This schedule is saved in this browser until a newer link is opened. A Home Screen icon keeps its own storage and may not have it. Open the link in the browser to see it.</div></div>';
  return h;
}
function vAct(a, v) {
  switch (a) {
    case 'vTab': VM.tab = v; vRender(); window.scrollTo(0, 0); break;
    case 'vPrev': VM.m--; if (VM.m < 0) { VM.m = 11; VM.y--; } vRender(); break;
    case 'vNext': VM.m++; if (VM.m > 11) { VM.m = 0; VM.y++; } vRender(); break;
    case 'vToday': var t = now(); VM.y = t.getFullYear(); VM.m = t.getMonth(); VM.sel = ymd(t); vRender(); break;
    case 'vPick': VM.sel = v; vRender(); break;
    case 'vIcs': sendIcs(VM.sn); break;
    case 'vUseNew': try { localStorage.setItem(VKEY, JSON.stringify({ code: VM.fresh.code, t: VM.fresh.t })); } catch (e) {} vStart(VM.fresh); break;
    case 'vKeep': vStart(VM.other); break;
    case 'vSaved': var sv = readSaved(); if (sv) unpackSnap(sv.code).then(readSnap).then(function (sn) { sn.code = sv.code; vStart(sn); }).catch(function () { toast('The saved schedule could not be opened.'); }); break;
    case 'vBack': clearHash(); location.reload(); break;
  }
}

/* ---------- start ---------- */
(function () {
  var sp = $('splash'); if (!sp) return;
  var gone = false;
  function hide() { if (gone) return; gone = true; sp.classList.add('out'); setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 350); }
  sp.addEventListener('click', hide);
  setTimeout(hide, 5400);
})();
if (!bootViewer()) {
  render();
  if (!S.ui.tourDone) showTour(0);
  else if (!S.ui.walkDone) startWalk(0);
  flush();
}
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
}
if (/[?&]debug\b/.test(location.search)) window.__apsked = { S: function () { return S; }, render: render, act: act };
})();
