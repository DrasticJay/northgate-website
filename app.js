// Northgate Studios website. Prices, names and the checkout come live from Tebex (Headless API);
// data.js adds the detail for each script, config.js the store settings. No build step.
// Checkout: sign in with Cfx.re, then the Tebex checkout.
(() => {
'use strict';
const C = window.NG_CONFIG, D = window.NG_DATA;
const API = 'https://headless.tebex.io/api';
const DISCORD = C.discord;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const okIdent = s => typeof s === 'string' && /^[A-Za-z0-9-]{6,80}$/.test(s);
const money = n => Number(n) === 0 ? 'Free' : new Intl.NumberFormat('en-GB', { style: 'currency', currency: C.currency }).format(n);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = n => String(n).padStart(2, '0');
const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } },
};

// ------------------------------------------------------------------ icons (our own line icons)
const P = {
  gauge: '<path d="M4 15a8 8 0 1 1 16 0"/><path d="M12 15l4-5"/><circle cx="12" cy="15" r="1.4"/>',
  garage: '<path d="M3 10 12 4l9 6v10H3z"/><path d="M7 20v-6h10v6M7 17h10"/>',
  car: '<path d="M5 16V12l2-5h10l2 5v4"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="16" r="1.2"/><circle cx="16.5" cy="16" r="1.2"/>',
  shield: '<path d="M12 3 20 6v6c0 5-3.6 8-8 9-4.4-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  badge: '<path d="M12 2 15 5h4v4l3 3-3 3v4h-4l-3 3-3-3H5v-4l-3-3 3-3V5h4z"/><path d="m12 8 1.2 2.6 2.8.3-2.1 1.9.6 2.8L12 14.2 9.5 15.6l.6-2.8L8 10.9l2.8-.3z"/>',
  mask: '<path d="M3 7c3-2 15-2 18 0 0 7-3 11-9 11S3 14 3 7z"/><path d="M7 10.5c1-.8 2.5-.8 3.5 0M13.5 10.5c1-.8 2.5-.8 3.5 0"/>',
  key: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5L12 19a2.1 2.1 0 1 1-3-3l7.7-7.7a4 4 0 0 0-2-2z"/>',
  home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  dot: '<circle cx="12" cy="12" r="3.5"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  warn: '<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18v.5"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="1.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  plug: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>',
  gift: '<path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12"/><path d="M12 9C10 5 6 5 7 8c.5 1.5 5 1 5 1s4.5.5 5-1c1-3-3-3-5 1z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  bag: '<path d="M3 4h2l2.4 11h11l2-8H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  chev: '<path d="m9 6 6 6-6 6"/>', chevl: '<path d="m15 6-6 6 6 6"/>',
  crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  grid: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.5M4 12h.5M4 18h.5"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', play: '<path d="M7 4v16l13-8z"/>',
  map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17v.5"/>',
  fuel: '<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M7 8h5"/><path d="M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .8 3.2 2.5 3.5 5.2"/>',
  box: '<path d="m12 3 9 4.5v9L12 21l-9-4.5v-9z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',
  cam: '<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
  doc: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cash: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v6M18 9v6"/>',
  radio: '<rect x="4" y="9" width="16" height="12" rx="2"/><path d="M8 9 16 3M8 15h.5M12 15h4M12 18h4"/>',
  tablet: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h6M7 12h10M7 16h4"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  ext: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8M12 18v3"/>',
  truck: '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  plate: '<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 12h3M11 12h7"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3z"/><path d="M13 4v16"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
};
const ic = (n, s = 18, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.dot}</svg>`;
const DC_SVG = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.6 5.3A16.6 16.6 0 0 0 15.5 4l-.5 1a15 15 0 0 0-6 0l-.5-1a16.6 16.6 0 0 0-4.1 1.3C1.8 9.2 1.1 13 1.4 16.7a16.7 16.7 0 0 0 5 2.6l1.1-1.7a10.7 10.7 0 0 1-1.7-.8l.4-.3a11.9 11.9 0 0 0 11.6 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.7a16.6 16.6 0 0 0 5-2.6c.4-4.3-.7-8-2.9-11.4zM8.7 14.5c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></svg>`;
const YT_SVG = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 7.2a3 3 0 0 0-2.1-2.1C18 4.6 12 4.6 12 4.6s-6 0-7.9.5A3 3 0 0 0 2 7.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 16.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.8 31 31 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1z"/></svg>`;
// a hand-drawn underline under one word
const UL = w => `<span class="ul">${w}<svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9.5C38 4 70 12.5 104 7.2S168 3.6 197 8.4"/></svg></span>`;
const eb = (n, t) => `<span class="eb">${n ? `[${pad(n)}] · ` : ''}${esc(t)}</span>`;
const t2 = (a, b) => `${a} <em>${b}</em>`;

// ------------------------------------------------------------------ data
let products = [], items = [], byId = {}, ready = false;
// Tebex is reachable from this browser (some ad blockers and Edge "Strict" tracking prevention block it)
let live = false;
const STORE = 'https://northgate-studios.tebex.store';
function timed(url, ms) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  return fetch(url, { signal: ctl.signal, credentials: 'omit' }).finally(() => clearTimeout(t));
}
// Live prices come straight from Tebex. The copy kept on this site (store.json) is fetched at the same time,
// so the page can draw at once; when Tebex answers with different prices the page is drawn again.
const liveCat = timed(`${API}/accounts/${C.token}/categories?includePackages=1`, 6000)
  .then(r => r.ok ? r.json() : null).then(j => (j && Array.isArray(j.data) ? j : null)).catch(() => null);
const copyCat = window.NG_STORE && Array.isArray(window.NG_STORE.data) ? Promise.resolve(window.NG_STORE) : fetch('store.json').then(r => { if (!r.ok) throw new Error('store ' + r.status); return r.json(); });
const sig = j => JSON.stringify((j.data || []).flatMap(c => (c.packages || []).map(p => [p.id, p.total_price, p.sales_tax, p.discount, (p.media || []).length])).sort());
async function catalogue() {
  // whichever arrives first, as long as it's usable; the live one wins if it's quick
  const first = await new Promise(res => {
    let n = 0; const done = v => { if (v) res(v); else if (++n === 2) res(null); };
    liveCat.then(j => done(j && ['live', j]));
    copyCat.then(c => done(['copy', c]), () => done(null));
  });
  if (first && first[0] === 'live') { live = true; return first[1]; }
  if (first) {
    // drew from the copy: switch to live Tebex data when it arrives
    liveCat.then(j => { if (!j) return; const same = sig(j) === sig(first[1]); live = true; if (!same) { applyCat(j); if (ready) { const y = scrollY; route(); scrollTo(0, y); chrome(); } } renderBag(); });
    return first[1];
  }
  const j = await liveCat; if (j) { live = true; return j; }
  throw new Error('the store data could not be loaded');
}
// The Complete Pack, and the scripts inside it
let pack = null, packItems = [];
async function load() { applyCat(await catalogue()); }
function applyCat(j) {
  const B = C.bundle || {};
  const all = (j.data || []).flatMap(c => c.packages || []);
  const seen = new Set();
  products = []; pack = null;
  all.forEach(p => {
    if (seen.has(p.id)) return; seen.add(p.id);   // a package in two Tebex categories is still one product
    if (p.id === B.id) pack = { ...p, d: { ...(D.pack || {}), bundle: true } };
    else if (D.products[p.id]) products.push({ ...p, d: D.products[p.id] });
    else console.warn('[Northgate] Tebex package', p.id, p.name, 'has no entry in data.js, so it is not shown.');
  });
  Object.keys(D.products).forEach(id => { if (!seen.has(+id)) console.warn('[Northgate] data.js has', id, 'but Tebex has no package with that id.'); });
  const order = C.order || [];
  const rank = p => (order.indexOf(p.id) + 1) || 999;
  products.sort((a, b) => rank(a) - rank(b));
  items = (pack ? [pack, ...products] : products.slice()).sort((a, b) => rank(a) - rank(b));
  byId = Object.fromEntries(items.map(p => [p.id, p]));
  packItems = (B.ids || []).map(id => byId[id]).filter(Boolean);
  // Two products with the same name means a duplicate somewhere (data.js, config.js or Tebex)
  const names = {};
  items.forEach(p => { const k = p.name.trim().toLowerCase(); (names[k] = names[k] || []).push(p.id); });
  Object.entries(names).filter(([, ids]) => ids.length > 1).forEach(([n, ids]) => console.warn(`[Northgate] Two products share the name "${n}":`, ids.join(', ')));
  // a basket saved earlier can't keep scripts that aren't on sale
  bag = bag.filter(id => onSale(byId[id]));
  ls.set('ng_bag', bag);
}
const amt = p => Math.round(Number((p && p.total_price) || 0) * 100) / 100;
const packFull = () => Math.round(packItems.reduce((s, p) => s + amt(p), 0) * 100) / 100;
const packSave = () => pack ? Math.max(0, Math.round((packFull() - amt(pack)) * 100) / 100) : 0;
const inPack = id => !!pack && packItems.some(p => p.id === id);
const vatInc = p => Number(p && p.sales_tax) > 0;
const fmtDate = s => new Date(s + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const releases = id => (D.changelog || []).filter(c => c[1] === id);
const lastUpdate = p => { const c = releases(p.id)[0]; return c ? c[0] : ''; };
const title = p => p.name.replace(/^Northgate\s+/i, '');
const tagline = p => p.d.tagline || '';
const free = p => p.total_price != null && Number(p.total_price) === 0;
// On sale only when its id is in config.js -> released.
const onSale = p => !!p && (C.released || []).includes(p.id);
const ver = p => p.d.version || '';
const groupOf = p => p === pack ? 'bundles' : Object.keys(C.groups).find(k => C.groups[k].ids.includes(p.id)) || p.d.cat || 'server';
const groupLabel = k => k === 'bundles' ? 'Bundles' : (C.groups[k] || {}).label || 'Scripts';
// covers: 16:9 and square, with smaller copies made for cards
const cov = p => (p.d.covers || [])[0] || p.image;
const cov8 = p => cov(p).replace(/\.jpg$/, '-800.jpg');
const sq4 = p => ((p.d.covers || [])[1] || cov(p)).replace(/\.jpg$/, '-400.jpg');
const coverImg = (p, sizes = '(min-width: 1040px) 400px, (min-width: 640px) 50vw, 90vw', eager) => `<img src="${esc(cov8(p))}" srcset="${esc(cov8(p))} 800w, ${esc(cov(p))} 1600w" sizes="${sizes}" width="1600" height="900" alt="${esc(p.name)} cover"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
const fwChips = p => `<div class="fw">${(p.d.frameworks || []).map(f => `<span>${esc(f)}</span>`).join('')}</div>`;
let dcCount = null;

// ------------------------------------------------------------------ basket
let bag = ls.get('ng_bag', []).filter(id => typeof id === 'number');
function saveBag() { ls.set('ng_bag', bag); $('#bagCount').textContent = bag.length; $('#bagBtn').classList.toggle('has', bag.length > 0); $('#bagBtn').setAttribute('aria-label', `Open cart, ${bag.length} item${bag.length === 1 ? '' : 's'}`); renderBag(); syncButtons(); }
function add(id, open = true) {
  const p = byId[id];
  if (!onSale(p)) { toast('That script can\'t be bought right now'); return; }
  if (pack && bag.includes(pack.id) && inPack(id)) { toast(`${p.name} is already in your Complete Pack`); if (open) openBag(true); return; }
  if (pack && id === pack.id) bag = bag.filter(x => !inPack(x));
  if (!bag.includes(id)) bag.push(id);
  saveBag();
  const b = $('#bagBtn'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
  toast(`${p.name} added to your cart`);
  if (open) openBag(true);
}
function remove(id) { bag = bag.filter(x => x !== id); saveBag(); }
function swapToPack() { if (!pack) return; const s = packSwap(); bag = bag.filter(x => !inPack(x)); if (!bag.includes(pack.id)) bag.push(pack.id); saveBag(); toast(s.save > 0 ? `Swapped to the Complete Pack. You save ${money(s.save)}` : 'Swapped to the Complete Pack'); }
const shown = (el, on) => { el.setAttribute('aria-hidden', on ? 'false' : 'true'); el.inert = !on; };
function openBag(on) { document.body.classList.toggle('bag', on); shown($('#drawer'), on); if (on) $('#closeBag').focus(); }
const inBag = id => bag.includes(id) || (pack && bag.includes(pack.id) && inPack(id));
const addLabel = (id, label) => inBag(id) ? `${ic('check', 16, 2.4)} In cart` : (label || `${ic('bag', 17, 2)} Add to cart`);
function syncButtons() {
  $$('[data-add]').forEach(b => {
    const id = +b.dataset.add;
    if (b.dataset.icon) { b.innerHTML = ic(inBag(id) ? 'check' : 'bag', 18, 2.2); b.classList.toggle('in', inBag(id)); return; }
    if (!b.dataset.keep) b.innerHTML = addLabel(id, b.dataset.label);
  });
}
// Pack swap: what the pack scripts in the cart cost on their own, against the pack price
function packSwap() {
  if (!pack || bag.includes(pack.id)) return { n: 0 };
  const packed = bag.map(id => byId[id]).filter(p => p && inPack(p.id));
  const sum = Math.round(packed.reduce((s, p) => s + amt(p), 0) * 100) / 100;
  return { n: packed.length, sum, save: Math.round((sum - amt(pack)) * 100) / 100, more: Math.round((amt(pack) - sum) * 100) / 100 };
}
function renderBag() {
  const list = bag.map(id => byId[id]).filter(onSale);
  const total = Math.round(list.reduce((s, p) => s + amt(p), 0) * 100) / 100;
  const vat = list.some(vatInc);
  const sw = packSwap();
  const sugg = items.filter(p => !inBag(p.id) && p !== pack && list.some(i => (i.d.links || []).some(l => l[0] === p.id))).slice(0, 2);
  const line = p => `<div class="item"><img src="${esc(cov8(p))}" alt="" width="96" height="54" loading="lazy"><div><b>${esc(title(p))}</b><span>${p === pack ? `${packItems.length} scripts in one` : ver(p) ? 'Version ' + esc(ver(p)) : 'Script'}</span></div>
    <div><div class="lp">${money(amt(p))}</div><button class="txtbtn" data-rm="${p.id}" aria-label="Remove ${esc(p.name)}">Remove</button></div></div>`;
  $('#bagItems').innerHTML = list.length ? list.map(line).join('')
    + (sw.n >= 2 && sw.save > 0 ? `<div class="swap">${ic('gift', 24, 1.8)}<div><b>Swap to the pack and save ${money(sw.save)}</b><span>The ${sw.n} pack scripts in your cart cost ${money(sw.sum)}. The Complete Pack has all ${packItems.length} for ${money(amt(pack))}.</span></div><button class="btn p sm" data-swap="1">Swap to the Complete Pack</button></div>`
      : sw.n >= 2 && sw.more > 0 ? `<div class="swap">${ic('gift', 24, 1.8)}<div><b>All ${packItems.length} for ${money(sw.more)} more</b><span>The Complete Pack has these ${sw.n} and ${packItems.length - sw.n} more for ${money(amt(pack))}.</span></div><button class="btn sm" data-swap="1">Swap to the Complete Pack</button></div>` : '')
    + (sugg.length ? `<div class="sugg"><h3>WORKS WITH WHAT YOU PICKED</h3>${sugg.map(p => `
    <div class="item"><img src="${esc(cov8(p))}" alt="" width="96" height="54" loading="lazy"><div><b>${esc(title(p))}</b><span>${money(amt(p))}</span></div><button class="btn sm" data-add="${p.id}" data-keep="1" aria-label="Add ${esc(p.name)}">Add</button></div>`).join('')}</div>` : '')
    : `<div class="empty">${ic('bag', 34, 1.4)}<p>Your cart is empty.</p><a class="btn sm" href="#store">Browse the scripts</a></div>`;
  const tot = `<div class="tot"><span>Total${vat ? '<small>inc. VAT</small>' : ''}</span><b>${money(total)}</b></div>`;
  if (list.length && !live) {
    // This browser blocks the Tebex API (ad blocker / strict tracking prevention): finish on our Tebex store instead
    $('#bagFoot').innerHTML = `${tot}
    ${list.length === 1 ? `<button class="btn p wide lg" id="checkout">${ic('lock', 16, 2)} Checkout with Tebex</button>` : `
    <p class="small">Your browser is blocking our checkout here. Add each script on our Tebex store, then check out there:</p>
    ${list.map(p => `<a class="btn wide sm" target="_blank" rel="noopener noreferrer" href="${STORE}/checkout/packages/add/${p.id}/single">${ic('bag', 14, 2)} Add ${esc(title(p))}</a>`).join('')}
    <a class="btn p wide lg" href="${STORE}/checkout/basket" target="_blank" rel="noopener noreferrer">${ic('lock', 16, 2)} Checkout with Tebex</a>`}
    <ol class="how"><li>Pay on Tebex by card, PayPal and more. Tebex asks you to sign in with Cfx.re.</li><li>Download from the Cfx.re Portal, under Granted Assets.</li></ol>`;
    return;
  }
  $('#bagFoot').innerHTML = list.length ? `${tot}
    <button class="btn p wide lg" id="checkout">${ic('lock', 16, 2)} Checkout with Tebex</button>
    <ol class="how"><li>Sign in with Cfx.re so the scripts go to the right account.</li><li>Pay on Tebex by card, PayPal and more.</li><li>Download from the Cfx.re Portal, under Granted Assets.</li></ol>` : '';
}

// ------------------------------------------------------------------ checkout through Tebex
const here = () => location.origin + location.pathname;
async function api(path, opts) {
  const r = await fetch(API + path, Object.assign({ credentials: 'omit', headers: { 'Content-Type': 'application/json', Accept: 'application/json' } }, opts));
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.detail || j.message || j.title || ('Tebex error ' + r.status));
  return j;
}
const busy = t => { $('#overlayText').textContent = t; $('#overlay').classList.add('on'); };
const idle = () => $('#overlay').classList.remove('on');
// ------------------------------------------------------------------ Cfx.re account (a Tebex basket you signed in to)
// Signing in creates a Tebex basket and sends you to Cfx.re. When you come back we read your Cfx.re name from it,
// and checkout reuses that basket so you don't sign in twice.
let account = ls.get('ng_account', null);
if (!account || !okIdent(account.ident) || typeof account.username !== 'string') account = null;
function accountUI() {
  const b = $('#loginBtn'); if (!b) return;
  if (account && account.username) {
    b.classList.add('in');
    b.innerHTML = `<i>${esc(account.username[0].toUpperCase())}</i><span>${esc(account.username)}</span>${ic('chev', 12, 2.4)}`;
    b.setAttribute('aria-label', 'Signed in as ' + account.username);
  } else {
    b.classList.remove('in');
    b.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span>Log in with Cfx.re</span>`;
    b.setAttribute('aria-label', 'Log in with Cfx.re');
  }
  const m = $('#acctMenu'); if (m) m.classList.add('hide');
}
async function login(next) {
  if (!live) { toast('Your browser is blocking sign-in here. You can still buy: checkout takes you to our Tebex store.', true); return; }
  busy('Taking you to sign in with Cfx.re…');
  try {
    const b = await api(`/accounts/${C.token}/baskets`, { method: 'POST', body: JSON.stringify({ complete_url: here() + '#thanks', cancel_url: here() + '#store', complete_auto_redirect: true }) });
    const ident = b.data.ident;
    ls.set('ng_login', { ident, next: next || location.hash || '#home', at: Date.now() });
    const auth = await api(`/accounts/${C.token}/baskets/${ident}/auth?returnUrl=${encodeURIComponent(here() + '?nglogin=' + ident)}`);
    const list = Array.isArray(auth) ? auth : (auth.data || []);
    const cfx = list.find(a => /fivem|cfx/i.test(a.name)) || list[0];
    if (!cfx || !cfx.url) throw new Error('no sign-in link');
    goSafe(cfx.url);
  } catch (e) { idle(); ls.del('ng_login'); toast('Sign in couldn\'t start: ' + e.message, true); }
}
async function loginReturn() {
  const ident = new URLSearchParams(location.search).get('nglogin');
  if (!ident) return false;
  if (!okIdent(ident)) { history.replaceState(null, '', here() + '#home'); return false; }
  const pend = ls.get('ng_login', null);
  ls.del('ng_login');
  history.replaceState(null, '', here() + ((pend && pend.next) || '#home'));
  if (!pend || pend.ident !== ident) return false;
  try {
    const b = await api(`/accounts/${C.token}/baskets/${ident}`);
    const name = b.data && b.data.username;
    if (!name) throw new Error('not signed in');
    account = { ident, username: name, at: Date.now() };
    ls.set('ng_account', account);
    accountUI(); toast(`Signed in as ${name}`);
  } catch (e) { toast('Sign in didn\'t finish. Please try again.', true); }
  return false;
}
function logout() { account = null; ls.del('ng_account'); accountUI(); toast('Signed out'); }
// A basket we can still use: signed in, not paid for yet
async function usableBasket() {
  if (!account || !account.ident) return null;
  try {
    const b = await api(`/accounts/${C.token}/baskets/${account.ident}`);
    const d = b.data || {};
    if (!d.username || d.complete) return null;
    // Empty it, so it holds exactly what's in the cart now
    for (const p of d.packages || []) {
      try { await api(`/baskets/${account.ident}/packages/remove`, { method: 'POST', body: JSON.stringify({ package_id: p.id }) }); } catch (e) {}
    }
    return account.ident;
  } catch (e) { return null; }
}

// Only ever send people to Cfx.re or Tebex pages from data that came back from the Tebex API
function safeUrl(u) {
  try { const x = new URL(u); return x.protocol === 'https:' && /(^|\.)(tebex\.io|tebex\.store|cfx\.re)$/i.test(x.hostname) ? x.href : null; }
  catch (e) { return null; }
}
const goSafe = u => { const ok = safeUrl(u); if (!ok) throw new Error('unexpected link'); location.href = ok; };
// Browser blocks the Tebex API: finish on our Tebex store (normal page loads are never blocked)
function storeCheckout(ids) {
  busy('Taking you to our secure Tebex store…');
  location.href = ids.length === 1 ? `${STORE}/checkout/packages/add/${encodeURIComponent(ids[0])}/single` : STORE;
}
async function checkout() {
  const ids = bag.filter(id => onSale(byId[id]));
  if (!ids.length) return;
  if (!live) return storeCheckout(ids);
  busy('Getting your basket ready…');
  const ready = await usableBasket();
  if (ready) return finish(ready, ids);
  try {
    const b = await api(`/accounts/${C.token}/baskets`, { method: 'POST', body: JSON.stringify({ complete_url: here() + '#thanks', cancel_url: here() + '#store', complete_auto_redirect: true }) });
    const ident = b.data.ident;
    ls.set('ng_checkout', { ident, ids, at: Date.now() });
    const auth = await api(`/accounts/${C.token}/baskets/${ident}/auth?returnUrl=${encodeURIComponent(here() + '?ngbasket=' + ident)}`);
    const list = Array.isArray(auth) ? auth : (auth.data || []);
    const cfx = list.find(a => /fivem|cfx/i.test(a.name)) || list[0];
    if (!cfx || !cfx.url) return finish(ident, ids);
    busy('Taking you to sign in with Cfx.re…');
    goSafe(cfx.url);
  } catch (e) {
    idle();
    if (e instanceof TypeError) { live = false; return storeCheckout(ids); }   // network blocked mid-way
    toast('Checkout couldn\'t start: ' + e.message, true);
  }
}
async function finish(ident, ids) {
  busy('Adding your scripts…');
  try {
    for (const id of ids) {
      try { await api(`/baskets/${ident}/packages`, { method: 'POST', body: JSON.stringify({ package_id: id, quantity: 1 }) }); }
      catch (e) { if (!/already/i.test(e.message)) throw e; }
    }
    const b = await api(`/accounts/${C.token}/baskets/${ident}`);
    if (b.data && b.data.username) { account = { ident, username: b.data.username, at: Date.now() }; ls.set('ng_account', account); }
    const url = b.data && b.data.links && b.data.links.checkout;
    if (!url) throw new Error('no checkout link');
    busy('Taking you to secure checkout…');
    goSafe(url);
  } catch (e) {
    idle(); ls.del('ng_checkout');
    toast('Checkout failed: ' + e.message + '. Please try again.', true);
    history.replaceState(null, '', here() + '#store');
  }
}
function resume() {
  const ident = new URLSearchParams(location.search).get('ngbasket');
  if (!ident) return false;
  if (!okIdent(ident)) { history.replaceState(null, '', here() + '#store'); return false; }
  const pend = ls.get('ng_checkout', null);
  if (!pend || pend.ident !== ident || Date.now() - pend.at > 3600e3) { history.replaceState(null, '', here() + '#store'); return false; }
  finish(ident, pend.ids);
  return true;
}


// ------------------------------------------------------------------ shared bits
const addBtn = (p, cls = 'btn p', label) => `<button class="${cls}" data-add="${p.id}"${label ? ` data-label="${esc(label)}"` : ''}>${addLabel(p.id, label)}</button>`;
const cartIcon = p => `<button class="cartic${inBag(p.id) ? ' in' : ''}" data-add="${p.id}" data-icon="1" aria-label="Add ${esc(p.name)} to cart">${ic(inBag(p.id) ? 'check' : 'bag', 18, 2.2)}</button>`;
const priceHtml = (p, vat) => `<span class="price">${money(amt(p))}</span>${vat && vatInc(p) ? '<span class="vat">inc. VAT</span>' : ''}`;
// A product card: 16:9 cover, name, tagline, frameworks, price, cart icon and View
function card(p, o = {}) {
  const isPack = p === pack, flag = Number(p.discount) > 0 && !free(p) ? '<span class="flag">On sale</span>' : isPack && packSave() > 0 ? `<span class="flag">Save ${money(packSave())}</span>` : free(p) ? '<span class="flag free">Free</span>' : '';
  return `<article class="card${o.wide ? ' wide' : ''}">
    <a class="im" href="#product-${p.id}" tabindex="-1" aria-hidden="true">${coverImg(p, o.wide ? '(min-width: 900px) 600px, 90vw' : undefined)}${flag}</a>
    <div class="bd">
      ${fwChips(p)}
      <h3><a href="#product-${p.id}">${esc(title(p))}</a></h3>
      <p class="tg">${esc(tagline(p))}</p>
      ${isPack ? `<span class="ver">${packItems.length} scripts · bought separately ${money(packFull())}</span>` : ver(p) ? `<span class="ver">v${esc(ver(p))}${p.d.rebuilt ? ' · Rebuilt from scratch' : ''}</span>` : ''}
      <div class="ft"><div class="pr">${priceHtml(p)}</div>${cartIcon(p)}<a class="view" href="#product-${p.id}" aria-label="View ${esc(p.name)}">View ${ic('arrow', 15, 2.2)}</a></div>
    </div></article>`;
}
const cta = () => `<section class="wrap"><div class="cta rv">
  <div><h2>${t2('JOIN THE', 'DISCORD')}</h2><p>Setup help from the developers, release notes and first looks. Ask anything before you buy.</p></div>
  <a class="btn p lg" href="${esc(DISCORD)}" target="_blank" rel="noopener noreferrer">${DC_SVG(18)} Join the Discord${dcCount ? ` <span data-dccount>· ${dcCount} members</span>` : ''}</a></div></section>`;
const accItem = ([q, a], i) => `<details><summary><span class="n">${pad(i + 1)}</span><span>${esc(q)}</span><span class="x" aria-hidden="true">+</span></summary><p>${a.includes('<') ? a : esc(a)}</p></details>`;

// ------------------------------------------------------------------ home
const CAT_C = { jobs: '#7CF5D2', crime: '#FF9C8A', vehicles: '#8DB8FF', server: '#C9A8FF' };
function carousel(list, id) {
  return `<div class="car" data-car="${id}"><div class="track" id="${id}">${list.map(p => card(p)).join('')}</div>
    <div class="carbar"><div class="dots" role="tablist" aria-label="Carousel pages"></div>
    <div class="arr"><button class="iconbtn" data-cs="-1" aria-label="Previous">${ic('chevl', 18, 2.4)}</button><button class="iconbtn" data-cs="1" aria-label="Next">${ic('chev', 18, 2.4)}</button></div></div></div>`;
}
function latest() {
  const log = (D.changelog || []).filter(c => byId[c[1]]);
  if (!log.length) return '';
  const first = C.latestRelease ? log.find(c => c[1] === C.latestRelease) || log[0] : log[0];
  const p = byId[first[1]];
  const dt = new Date(first[0] + 'T12:00:00Z');
  const seen = new Set([p.id]), prev = [];
  log.forEach(c => { if (!seen.has(c[1]) && prev.length < 3) { seen.add(c[1]); prev.push(c); } });
  return `<div class="rel rv">
      <div class="date"><b>${pad(dt.getUTCDate())}</b><span>${dt.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }).toUpperCase()} ${dt.getUTCFullYear()}</span></div>
      <a class="pic" href="#product-${p.id}" tabindex="-1" aria-hidden="true">${coverImg(p, '(min-width: 1000px) 560px, 100vw')}</a>
      <div class="tx">
        <span class="ver small">v${esc(first[2])} · ${esc(first[3][0])}</span>
        <h3>${esc(p.name)}</h3>
        <ul class="ticks">${(p.d.highlights || []).slice(0, 3).map(h => `<li>${ic('check', 16, 2.6)}<span>${esc(h)}</span></li>`).join('')}</ul>
        ${fwChips(p)}
        <div class="buy"><div class="pr">${priceHtml(p)}</div>${cartIcon(p)}<a class="btn" href="#product-${p.id}">View script ${ic('arrow', 15, 2.2)}</a></div>
      </div>
    </div>
    <div class="prev">${prev.map(c => { const q = byId[c[1]]; return `<a href="#product-${q.id}" class="rv"><img src="${esc(cov8(q))}" alt="" width="96" height="54" loading="lazy"><div><b>${esc(title(q))}</b><span>v${esc(c[2])} · ${new Date(c[0] + 'T12:00:00Z').toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</span></div></a>`; }).join('')}</div>`;
}
const CHECK = [
  ['Delivery', 'Scripts should reach the Cfx.re account your server uses, without waiting on anyone.', 'Instant, to your Cfx.re account under Granted Assets.'],
  ['Updates', 'FiveM keeps changing. You want fixes after you buy, not just on day one.', 'Free updates for 12 months from the day you buy.'],
  ['Setup', 'A long setup costs you days before players see anything.', 'Drop it in, add one ensure line, then follow the steps on its page.'],
  ['Config access', 'You will want to change prices, text and locations to fit your server.', 'Config, locales and framework bridges are left open.'],
  ['Frameworks', 'It has to run on the framework you already use.', 'QBCore, Qbox and ESX on every script. Some also run standalone.'],
  ['Support', 'When something breaks, you want to talk to the people who wrote it.', 'Tickets on our Discord, answered by the developers.'],
  ['Works with other scripts', 'Dispatch, keys and inventories should connect without rewrites.', 'Listed on every script page, including which Northgate scripts link up.'],
];
const WIRES = [
  [7910245, 7822914, 'Drive-off alerts to dispatch'],
  [7910248, 7822914, 'Theft alerts to dispatch'],
  [7822915, 7822914, 'Robbery alerts to dispatch'],
  [7822917, 7822914, 'MOT, VIN and impounds on the MDT'],
  [7910248, 7910250, 'Boosting jobs give XP'],
  [7822917, 7910250, 'Mechanic work gives XP'],
  [7822917, 7910248, 'Underground garage removes trackers'],
  [7822475, 7817100, 'Bought cars show in the garage'],
  [7822916, 7817100, 'Keys work with the garages'],
];
const node = p => p ? `<a class="node" href="#product-${p.id}">${ic(p.d.icon, 16, 2)}${esc(title(p))}</a>` : '';
function packShow() {
  if (!pack || !packItems.length) return '';
  const rot = [-4, 3, -2, 5, 2, -5, 4, -3];
  return `<div class="packsh grid-bg rv">
      <div class="collage" aria-hidden="true">${packItems.map((p, i) => `<div class="ph" style="--rot:${rot[i % 8]}deg"><img src="${esc(sq4(p))}" alt="" width="400" height="400" loading="lazy"></div>`).join('')}</div>
      <div class="tx">${eb(0, `BUNDLE · ${packItems.length} SCRIPTS`)}
        <h2>${t2('THE COMPLETE', 'PACK')}</h2>
        <p class="lede">Every paid script in the pack arrives in your Cfx.re account on its own, exactly as if you bought each one, with the same 12 months of updates.</p>
        <div class="chips">${packItems.map(p => `<a class="chip" href="#product-${p.id}">${esc(title(p))}</a>`).join('')}</div>
        <div class="bigprice"><span class="price">${money(amt(pack))}</span>${packSave() > 0 ? `<p>Bought separately <b>${money(packFull())}</b> · you save <b class="mint">${money(packSave())}</b></p>` : ''}</div>
        <div class="btns">${addBtn(pack, 'btn p lg', `${ic('bag', 18, 2)} Add pack to cart`)}<a class="btn lg" href="#product-${pack.id}">What's inside</a></div>
      </div></div>`;
}
// The hero is drawn before the store data arrives, so the home page shows at once
function heroHtml() {
  const n = products.length || (C.released || []).filter(id => id !== (C.bundle || {}).id).length;
  const c8 = id => { const d = D.products[id]; return d && d.covers ? d.covers[0].replace(/\.jpg$/, '-800.jpg') : ''; };
  const sh = (C.shots || {})[7822914];
  return `
  <section class="hero grid-bg">
    <div class="wrap hin">
      <div class="htxt">
        <a class="hbadge" href="#store"><b>OUT NOW</b> ${n} scripts + the Complete Pack ${ic('chev', 14, 2.4)}</a>
        <p class="eb" style="margin-bottom:18px">FIVEM SCRIPTS FOR QBCORE, QBOX &amp; ESX</p>
        <h1>BUILT FOR UK RP.<span class="l2">CHECKED ON THE ${UL('SERVER.')}</span></h1>
        <p class="lede">Police, mechanics, fuel, crime, housing and the tools that run your server. ${n} scripts written from scratch, set up in game where it makes sense, with real support from the people who wrote them.</p>
        <div class="btns"><a class="btn p lg" href="#store">Browse scripts ${ic('arrow', 18, 2.2)}</a><a class="btn lg" href="${esc(DISCORD)}" target="_blank" rel="noopener noreferrer">${DC_SVG(18)} Join Discord</a></div>
        <ul class="hticks"><li>${ic('check', 18, 2.6)}Free updates for 12 months</li><li>${ic('check', 18, 2.6)}Instant delivery to your Cfx.re account</li><li>${ic('check', 18, 2.6)}Config, locales and bridges left open</li></ul>
      </div>
      <div class="hstack" aria-hidden="true">
        ${C.heroVideo && !reduced ? `<video autoplay muted loop playsinline preload="metadata" src="${esc(C.heroVideo)}"></video>` : `
        <div class="fr f1"><img src="${esc(c8(7910250))}" alt="" width="800" height="450"></div>
        <div class="fr f2"><img src="${esc(c8(7822917))}" alt="" width="800" height="450"></div>
        <div class="fr f0"><img src="${sh ? `assets/shots/${sh[0]}-1-800.webp` : esc(c8(7822914))}" alt="" width="800" height="450" fetchpriority="high"></div>`}
      </div>
    </div>
  </section>`;
}
function viewHome() {
  const hud = products.find(free);
  const g = id => byId[id];
  const featured = (C.featured || []).map(g).filter(Boolean);
  const revs = (C.reviews || []).filter(r => r && r.name && r.text);
  return `

  <section class="sec" style="padding-top:24px">
    <div class="wrap">
      <div class="cats">${Object.entries(C.groups).map(([k, v], i) => `<a class="cat rv" href="#store-${k}" style="--c:${CAT_C[k] || 'var(--mint)'}"><span class="n">${pad(i + 1)}</span><span class="tag">CATEGORY</span><h2>${esc(v.label)}</h2><p>${esc(v.text || '')}</p><div class="ft"><span>${products.filter(p => groupOf(p) === k).length} scripts</span><span>Browse ${ic('arrow', 14, 2.4)}</span></div></a>`).join('')}</div>
      <div class="qchips"><a class="chip" href="#store">All scripts <small>${items.length}</small></a>${pack ? `<a class="chip" href="#product-${pack.id}">Complete Pack</a>` : ''}${hud ? `<a class="chip" href="#product-${hud.id}">Free HUD</a>` : ''}</div>
    </div>
  </section>

  <section class="sec grid-bg"><div class="wrap">
    <div class="sh"><div>${eb(1, 'RELEASE LOG')}<h2 class="h2">${t2('LATEST', 'RELEASE')}</h2></div><a class="more" href="#changelog">Every update ${ic('arrow', 15, 2.2)}</a></div>
    ${latest()}
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="sh"><div>${eb(2, 'SCRIPTS')}<h2 class="h2">${t2('HAND', 'PICKED')}</h2></div><a class="more" href="#store">All ${items.length} scripts ${ic('arrow', 15, 2.2)}</a></div>
    ${carousel(featured, 'feat')}
  </div></section>

  <section class="sec grid-bg"><div class="wrap">
    <div class="sh"><div>${eb(3, 'WHAT YOU GET')}<h2 class="h2">${t2('WHAT TO CHECK BEFORE', 'YOU BUY ANY SCRIPT')}</h2><p class="lede">Seven things worth checking with any FiveM store, and our real answer for each.</p></div></div>
    <table class="chk rv"><thead><tr><th scope="col">What to check</th><th scope="col">Why it matters</th><th scope="col">Northgate</th></tr></thead><tbody>
      ${CHECK.map(r => `<tr><th scope="row">${esc(r[0])}</th><td data-l="Why it matters">${esc(r[1])}</td><td class="ng" data-l="Northgate"><span>${ic('check', 16, 2.8)}${esc(r[2])}</span></td></tr>`).join('')}
    </tbody></table>
  </div></section>

  <section class="sec"><div class="wrap">${packShow()}</div></section>

  <section class="sec grid-bg"><div class="wrap">
    <div class="sh"><div>${eb(4, 'INTEGRATIONS')}<h2 class="h2">${t2('BUILT TO WORK', 'TOGETHER')}</h2><p class="lede">Every script works on its own. These are the links between Northgate scripts that are built in. Tap a script to open it.</p></div></div>
    <div class="wires">${WIRES.filter(w => byId[w[0]] && byId[w[1]]).map(w => `<div class="wire rv">${node(byId[w[0]])}<span class="ln">${esc(w[2])}</span>${node(byId[w[1]])}</div>`).join('')}</div>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="sh"><div>${eb(5, 'HOW IT WORKS')}<h2 class="h2">${t2('CHECKOUT TO', 'IN GAME')}</h2></div></div>
    <ol class="steps">
      <li class="rv"><span class="n">01</span><h3>Pick your scripts</h3><p>Add what you want to the cart, or take the Complete Pack.</p></li>
      <li class="rv"><span class="n">02</span><h3>Sign in and pay</h3><p>Log in with Cfx.re, then pay on Tebex by card, PayPal and more.</p></li>
      <li class="rv"><span class="n">03</span><h3>Download</h3><p>Your scripts appear in the Cfx.re Portal under Granted Assets.</p></li>
      <li class="rv"><span class="n">04</span><h3>Play</h3><p>Drop it in resources, add <code>ensure</code> to server.cfg and follow the steps on its page.</p></li>
    </ol>
  </div></section>

  ${hud ? `<section class="sec grid-bg"><div class="wrap split">
    <div class="rv">${eb(0, 'FREE · £0')}<h2 class="h2">${t2('A FREE HUD', 'TO START WITH')}</h2>
      <p class="lede">${esc(hud.d.intro[0])}</p>
      <ul class="ticks">${hud.d.highlights.map(h => `<li>${ic('check', 16, 2.6)}<span>${esc(h)}</span></li>`).join('')}</ul>
      <div class="btns">${addBtn(hud, 'btn p lg', 'Get it free')}<a class="btn lg" href="#product-${hud.id}">See the HUD ${ic('arrow', 16, 2.2)}</a></div></div>
    <a class="pic rv" href="#product-${hud.id}" tabindex="-1" aria-hidden="true">${coverImg(hud, '(min-width: 1000px) 600px, 100vw')}</a>
  </div></section>` : ''}

  <section class="sec"><div class="wrap">
    <div class="comm rv">
      <div>${eb(6, 'COMMUNITY')}<h2 class="h2">${t2('JOIN THE NORTHGATE', 'DISCORD')}</h2><p class="lede">Setup help from the developers, release notes and first looks at what's next. Ask anything before you buy.</p>
        <div class="btns"><a class="btn p lg" href="${esc(DISCORD)}" target="_blank" rel="noopener noreferrer">${DC_SVG(18)} Join the Discord</a></div></div>
      <div class="cnt" data-dcbig${dcCount ? '' : ' hidden'}><span class="v">${dcCount || ''}</span><small>members on our Discord</small></div>
    </div>
    ${revs.length ? `<div class="revs">${revs.map(r => `<figure class="rev rv"><div class="st" aria-label="${Math.max(0, Math.min(5, +r.stars || 0))} out of 5">${'★'.repeat(Math.max(0, Math.min(5, +r.stars || 0)))}</div><p>${esc(r.text)}</p><footer>${esc(r.name)} · ${esc(r.script || '')}${r.date ? ' · ' + fmtDate(r.date) : ''}</footer></figure>`).join('')}</div>` : ''}
  </div></section>

  <section class="sec grid-bg"><div class="wrap">
    <div class="sh"><div>${eb(7, 'ROADMAP')}<h2 class="h2">${t2('WHAT WE\'RE BUILDING', 'NEXT')}</h2></div><a class="more" href="#roadmap">Roadmap ${ic('arrow', 15, 2.2)}</a></div>
    ${roadmap()}
  </div></section>

  <section class="sec"><div class="wrap faqwrap">
    <div>${eb(8, 'FAQ')}<h2 class="h2">${t2('GOT', 'QUESTIONS')}</h2><p class="lede">Can't find your answer? Ask the developers on Discord.</p>
      <div class="btns"><a class="btn p" href="${esc(DISCORD)}" target="_blank" rel="noopener noreferrer">${DC_SVG(16)} Ask in Discord</a><a class="btn" href="#faq">All questions</a></div></div>
    <div class="acc">${FAQ.slice(0, 6).map(accItem).join('')}</div>
  </div></section>`;
}

function roadmap() {
  const cls = s => s === 'In progress' ? 'prog' : s === 'Released' ? 'done' : 'plan';
  return `<div class="road">${(D.roadmap || []).map(r => `<div class="r ${cls(r[0])} rv"><span class="st">${esc(r[0])}</span><h3>${esc(r[1])}</h3><p>${esc(r[2])}</p></div>`).join('')}</div>`;
}

// ------------------------------------------------------------------ scripts page
const S = { q: '', sort: '' };
const newest = p => lastUpdate(p) || '0000';
function storeList(group) {
  const q = S.q.trim().toLowerCase();
  let list = items.slice();
  if (group === 'bundles') list = pack ? [pack] : [];
  else if (group === 'free') list = list.filter(free);
  else if (C.groups[group]) list = list.filter(p => groupOf(p) === group);
  if (q) list = list.filter(p => [p.name, tagline(p), ...(p.d.highlights || []), ...(p.d.quick || []).flatMap(x => [x[1], ...x[2]])].join(' ').toLowerCase().includes(q));
  if (S.sort === 'low') list.sort((a, b) => amt(a) - amt(b));
  if (S.sort === 'high') list.sort((a, b) => amt(b) - amt(a));
  if (S.sort === 'new') list.sort((a, b) => newest(b).localeCompare(newest(a)));
  if (S.sort === 'az') list.sort((a, b) => title(a).localeCompare(title(b)));
  return list;
}
function storeGrid(group) {
  const list = storeList(group);
  return list.length ? list.map(p => card(p, { wide: p === pack && list.length > 2 })).join('')
    : `<div class="empty">${ic('help', 30, 1.6)}<p>No scripts match "${esc(S.q)}"${group && group !== 'all' ? ` in ${esc(groupLabel(group))}` : ''}.</p><a class="btn sm" href="#store" data-clear="1">Show every script</a></div>`;
}
function viewStore(group) {
  group = group || 'all';
  const n = k => k === 'all' ? items.length : k === 'bundles' ? (pack ? 1 : 0) : k === 'free' ? items.filter(free).length : products.filter(p => groupOf(p) === k).length;
  const chips = [['all', 'Everything'], ...Object.entries(C.groups).map(([k, v]) => [k, v.label]), ['bundles', 'Bundles'], ['free', 'Free']];
  return `<div class="page grid-bg"><div class="wrap">
    ${eb(1, 'SCRIPTS')}
    <h1 class="disp">ALL ${UL('<em>SCRIPTS</em>')}</h1>
    <p class="lede">${products.length} FiveM scripts and the Complete Pack for QBCore, Qbox and ESX. Every one has instant delivery and 12 months of free updates.</p>
    <div class="toolbar">
      <nav class="chips" aria-label="Filter scripts">${chips.map(([k, l]) => `<a class="chip${group === k ? ' on' : ''}" href="#store${k === 'all' ? '' : '-' + k}"${group === k ? ' aria-current="page"' : ''}>${esc(l)} <small>${n(k)}</small></a>`).join('')}</nav>
      <input id="storeQ" type="search" placeholder="Search scripts (press /)" value="${esc(S.q)}" aria-label="Search scripts">
      <select id="storeSort" aria-label="Sort scripts">${[['', 'Featured'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['new', 'Newest'], ['az', 'A to Z']].map(([v, l]) => `<option value="${v}"${S.sort === v ? ' selected' : ''}>${l}</option>`).join('')}</select>
    </div>
    <div class="grid" id="storeGrid">${storeGrid(group)}</div>
    </div></div>`;
}

// ------------------------------------------------------------------ product page
function code(label, txt) {
  return `<div class="codeb"><div class="hd"><span>${esc(label)}</span><button data-copy="${esc(txt)}" aria-label="Copy ${esc(label)}">${ic('copy', 14, 2)} Copy</button></div><pre><code>${esc(txt)}</code></pre></div>`;
}
const shotsOf = id => { const s = (C.shots || {})[id]; return s ? Array.from({ length: s[1] }, (_, i) => `assets/shots/${s[0]}-${i + 1}.webp`) : []; };
// Gallery: trailer first, then the 16:9 cover, the UI pictures, then any extra Tebex pictures
let GAL = [], gi = 0;
function gallery(p) {
  const yt = (C.trailers || {})[p.id];
  const g = [];
  if (yt && /^[A-Za-z0-9_-]{6,20}$/.test(yt)) g.push({ yt, thumb: `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` });
  g.push({ src: cov(p), small: cov8(p) });
  shotsOf(p.id).forEach(s => g.push({ src: s, small: s.replace(/\.webp$/, '-800.webp') }));
  (p.media || []).filter(m => m && m.url && !m.primary && m.type !== 'video').forEach(m => g.push({ src: m.url, small: m.url }));
  return g;
}
function galView(i) {
  const it = GAL[i]; if (!it) return '';
  if (it.yt) return `<button class="playbtn" data-yt="${esc(it.yt)}" aria-label="Play the trailer"><span>${ic('play', 30, 2)}</span></button><img src="${esc(it.thumb)}" alt="Trailer">`;
  return `<img src="${esc(it.small)}" srcset="${esc(it.small)} 800w, ${esc(it.src)} 1600w" sizes="(min-width: 1040px) 760px, 100vw" alt="Picture ${i + 1} of ${GAL.length}" data-zoomi="${i}" width="1600" height="900"${i ? '' : ' fetchpriority="high"'}>`;
}
const galHtml = p => `<div class="gal${GAL.length > 1 ? '' : ' one'}">
    <div class="gview" id="gview">${galView(0)}
      ${GAL.length > 1 ? `<div class="gnav"><span class="c" id="gcount">1 / ${GAL.length}</span><button data-gs="-1" aria-label="Previous picture">${ic('chevl', 16, 2.4)}</button><button data-gs="1" aria-label="Next picture">${ic('chev', 16, 2.4)}</button></div>` : ''}</div>
    ${GAL.length > 1 ? `<div class="thumbs"><div class="ti">${GAL.map((it, i) => `<button data-gi="${i}" class="${i ? '' : 'on'}" aria-label="Show picture ${i + 1}"><img src="${esc(it.yt ? it.thumb : it.small)}" alt="" width="96" height="54" loading="lazy">${it.yt ? `<span class="yt">${ic('play', 18, 2)}</span>` : ''}</button>`).join('')}</div></div>` : ''}
  </div>`;
function setGal(i) {
  gi = (i + GAL.length) % GAL.length;
  const v = $('#gview'); if (!v) return;
  const nav = v.querySelector('.gnav');
  v.innerHTML = galView(gi); if (nav) v.appendChild(nav);
  const c = $('#gcount'); if (c) c.textContent = `${gi + 1} / ${GAL.length}`;
  $$('.thumbs [data-gi]').forEach(b => b.classList.toggle('on', +b.dataset.gi === gi));
}
const TRUST = `<ul class="trust"><li>${ic('zap', 16, 2)}Instant delivery to your Cfx.re account</li><li>${ic('lock', 16, 2)}Escrow protected, with config, locales and bridges open</li><li>${ic('refresh', 16, 2)}12 months of free updates</li></ul>`;
function buyBox(p, extra = '') {
  return `<div class="buybox">
    <h1>${esc(title(p))}</h1>
    <p class="one">${esc(tagline(p))}</p>
    <ul class="ticks">${(p.d.highlights || []).slice(0, 3).map(h => `<li>${ic('check', 16, 2.6)}<span>${esc(h)}</span></li>`).join('')}</ul>
    <div class="prrow"><div>${priceHtml(p, true)}</div>${fwChips(p)}</div>
    ${extra}
    <div class="acts" id="buyActs">${addBtn(p, 'btn p lg wide', free(p) ? 'Get it free' : undefined)}<button class="btn lg wide" data-buy="${p.id}">${free(p) ? 'Claim now' : 'Buy now'}</button></div>
    <div class="lk"><a href="#docs">Docs</a><span aria-hidden="true">·</span>${p.id !== (pack && pack.id) && releases(p.id).length ? `<a href="#product-${p.id}" data-jump="changelog">Changelog</a><span aria-hidden="true">·</span>` : ''}<a href="${esc(DISCORD)}" target="_blank" rel="noopener noreferrer">Discord</a></div>
    ${TRUST}
    ${p !== pack && inPack(p.id) && pack ? `<a class="packnote" href="#product-${pack.id}">${ic('gift', 20, 1.9)}<span>Also in the <b>Complete Pack</b>: all ${packItems.length} for ${money(amt(pack))}${packSave() > 0 ? `, save ${money(packSave())}` : ''}</span></a>` : ''}
  </div>`;
}
const infoStrip = cells => `<dl class="info">${cells.map(c => `<div><dt>${esc(c[0])}</dt><dd${c[2] ? ' class="m"' : ''}>${esc(c[1])}</dd></div>`).join('')}</dl>`;
const bbar = (p, tabs) => `<div class="bbar" id="bbar" aria-hidden="true" inert><div class="wrap">
  <img src="${esc(cov8(p))}" alt="" width="84" height="47" loading="lazy"><span class="nm">${esc(title(p))}</span>${fwChips(p)}
  <span class="where" id="where">${tabs.length ? `<b>01</b> / ${pad(tabs.length)} ${esc(tabs[0][1].toUpperCase())}` : ''}<i></i></span>
  <span class="pr">${money(amt(p))}</span>${addBtn(p, 'btn p', free(p) ? 'Get it free' : undefined)}</div></div>`;
function uiCard(p, r) {
  return `<div class="uicard rv" aria-hidden="true"><div class="hd"><i></i>${esc(p.name.toUpperCase())}</div>
    <div class="big"><span>${ic(p.d.icon, 28, 1.8)}</span><b>${esc(r[1])}</b></div>
    <p class="uq">${esc(r[0])}</p></div>`;
}
function rowPic(p, r, i) {
  if (!r[4] && i % 2 === 0) { const x = [88, 84, 92][(i / 2) % 3], z = [2.4, 2.1, 2.7][(i / 2) % 3]; return `<div class="rpic crop rv" aria-hidden="true" style="--x:${x}%;--s:${z}"><img src="${esc(cov8(p))}" alt="" width="800" height="450" loading="lazy"></div>`; }
  if (r[4]) return `<button class="rpic rv" data-zoom="assets/shots/${esc(r[4])}" aria-label="View ${esc(r[1].toLowerCase())} larger"><img src="assets/shots/${esc(r[4].replace(/\.webp$/, '-800.webp'))}" srcset="assets/shots/${esc(r[4].replace(/\.webp$/, '-800.webp'))} 800w, assets/shots/${esc(r[4])} 1600w" sizes="(min-width: 900px) 600px, 100vw" alt="${esc(p.name)}: ${esc(r[1].toLowerCase())}" width="1600" height="900" loading="lazy"></button>`;
  return uiCard(p, r);
}
const GEN_FAQ = [
  ['How do I get it after buying?', 'Straight after payment it appears in the Cfx.re Portal under Granted Assets, on the account you signed in with at checkout.'],
  ['Do I get updates?', 'Yes. Updates are free for 12 months from the day you buy, through your Cfx.re account.'],
];
function viewProduct(id) {
  const p = byId[id];
  if (!p) return `<div class="page"><div class="wrap"><h1 class="disp">${t2('NOT', 'FOUND')}</h1><p class="lede">That link doesn't match a script in the store. <a class="mint" href="#store">See all scripts</a></p></div></div>`;
  if (p === pack) return viewPack();
  const d = p.d, grp = groupOf(p);
  GAL = gallery(p); gi = 0;
  const rel = releases(p.id);
  const tabs = [['overview', 'Overview'], ['features', 'Features'], ['setup', 'Setup'], d.commands ? ['commands', 'Commands'] : null, ['specs', 'Tech specs'], d.dev ? ['exports', 'Exports'] : null, ['faq', 'FAQ'], rel.length ? ['changelog', 'Changelog'] : null].filter(Boolean);
  const links = (d.links || []).map(l => [byId[l[0]], l[1]]).filter(x => x[0]);
  const pairs = (links.length ? links.map(l => l[0]) : products.filter(x => x.id !== p.id && groupOf(x) === grp)).slice(0, 3);
  if (pairs.length < 3) products.filter(x => x.id !== p.id && !pairs.includes(x) && !free(x)).slice(0, 3 - pairs.length).forEach(x => pairs.push(x));
  const nrows = (d.rows || []).length;
  const hl = d.headline || [title(p).toUpperCase(), ''];
  const perf = d.perf && d.perf.idle != null ? d.perf : null;
  const pmax = perf ? Math.max(0.05, ...['idle', 'active', 'server'].map(k => parseFloat(perf[k]) || 0)) : 1;
  const ins = d.install || [true, 'Follow the README in the download.'];
  return `
  <div class="page" style="padding-bottom:0"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span aria-hidden="true">›</span><a href="#store">Scripts</a><span aria-hidden="true">›</span><a href="#store-${grp}">${esc(groupLabel(grp))}</a><span aria-hidden="true">›</span><b aria-current="page">${esc(title(p))}</b></nav>
    <div class="ptop">${galHtml(p)}${buyBox(p)}</div>
    ${infoStrip([['Latest version', ver(p) ? 'v' + ver(p) : '–', 1], ['Last update', lastUpdate(p) ? fmtDate(lastUpdate(p)) : '–'], ['Delivery', 'Instant via Cfx.re Portal'], ['Updates', 'Free for 12 months']])}
  </div></div>
<!--split-->
  <nav class="tabs" aria-label="On this page"><div class="wrap">${tabs.map(t => `<a href="#product-${p.id}" data-jump="${t[0]}">${esc(t[1])}</a>`).join('')}</div></nav>
  <div class="wrap">
    <section class="psec" id="s-overview"><div class="ov grid-bg rv"><div class="bgimg" style="background-image:url('${esc(cov8(p))}')"></div>
      ${eb(1, 'OVERVIEW')}<h2 class="h2">${esc(hl[0])}${hl[1] ? `<br><em>${esc(hl[1])}</em>` : ''}</h2>
      <div class="cols">${(d.intro || []).map(x => `<p>${esc(x)}</p>`).join('')}</div></div></section>

    <section class="psec" id="s-features">
      <div class="sh"><div>${eb(2, 'FEATURES')}<h2 class="h2">${t2('WHAT IT', 'DOES')}</h2></div></div>
      <div class="qf">${(d.quick || []).map(q => `<div class="rv"><span class="ib">${ic(q[0], 20, 2)}</span><h3>${esc(q[1])}</h3><ul>${q[2].map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>`).join('')}</div>
      ${d.stats && d.stats.length ? `<div class="nums rv" style="--n:${d.stats.length}">${d.stats.map(s => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div>` : ''}
      ${nrows ? `<div class="rows" style="margin-top:72px">${d.rows.map((r, i) => `<div class="row${i % 2 ? ' flip' : ''}">
        ${rowPic(p, r, i)}
        <div class="rv"><span class="num"><b>${pad(i + 1)}</b> / ${pad(nrows)}</span><p class="q">${esc(r[0])}</p><h3>${esc(r[1])}</h3><p>${esc(r[2])}</p>
          ${(r[3] || []).length ? `<ul class="ticks">${r[3].map(x => `<li>${ic('check', 16, 2.6)}<span>${esc(x)}</span></li>`).join('')}</ul>` : ''}</div></div>`).join('')}</div>` : ''}
    </section>

    ${perf ? `<section class="psec" id="s-perf"><div class="sh"><div>${eb(0, 'MEASURED WITH RESMON')}<h2 class="h2">${t2('RESMON', 'NUMBERS')}</h2></div></div>
      <div class="perf">${[['Client idle', perf.idle], ['Client in use', perf.active], ['Server', perf.server]].map(x => `<div class="rv"><span class="small">${x[0]}</span><b>${esc(x[1])} ms</b><div class="bar"><i style="width:${Math.max(2, (parseFloat(x[1]) || 0) / pmax * 100)}%"></i></div></div>`).join('')}</div></section>` : ''}

    <section class="psec" id="s-setup">
      <div class="sh"><div>${eb(3, 'SETUP')}<h2 class="h2">${t2('INSTALL IN', 'MINUTES')}</h2></div></div>
      <div class="isteps">
        <div class="rv"><span class="n">01</span><h3>Download</h3><p>From the Cfx.re Portal, under Granted Assets.</p></div>
        <div class="rv"><span class="n">02</span><h3>Drop it in</h3><p>Put <code>${esc(d.resource || 'the folder')}</code> in your resources and add the ensure line below.</p></div>
        <div class="rv"><span class="n">03</span><h3>Database</h3><p>${esc(d.sqlNote || (ins[0] ? 'If the download has an .sql file, run it once on your database.' : 'No SQL to run.'))}</p></div>
        <div class="rv"><span class="n">04</span><h3>Set it up</h3><p>${esc(ins[1])}</p></div>
      </div>
      ${code('server.cfg', d.ensure || `ensure ${d.resource || 'ng_script'}`)}
    </section>

    ${d.commands ? `<section class="psec" id="s-commands"><div class="sh"><div>${eb(4, 'COMMANDS')}<h2 class="h2">${t2('COMMANDS', '& KEYS')}</h2></div></div>
      <div class="tblwrap rv"><table class="tbl stack"><thead><tr><th scope="col">Command</th><th scope="col">Default key</th><th scope="col">What it does</th></tr></thead><tbody>
        ${d.commands.map(c => `<tr><td data-label="Command"><code>${esc(c[0])}</code></td><td data-label="Default key">${c[1] ? `<kbd>${esc(c[1])}</kbd>` : '<span class="dim">None</span>'}</td><td data-label="What it does">${esc(c[2])}</td></tr>`).join('')}
      </tbody></table></div><p class="small">Players can change keys in GTA Settings, Key Bindings, FiveM.</p></section>` : ''}

    <section class="psec" id="s-specs"><div class="sh"><div>${eb(5, 'TECH SPECS')}<h2 class="h2">${t2('TECH', 'SPECS')}</h2></div></div>
      <div class="specs">
        <div class="tblwrap rv"><table class="tbl"><tbody>${Object.entries(d.specs || {}).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>
        <div class="fwbig rv"><h3 class="fh">SUPPORTED FRAMEWORKS</h3><div>${(d.frameworks || []).map(f => `<span>${esc(f)}</span>`).join('')}</div></div>
      </div></section>

    ${d.dev ? `<section class="psec" id="s-exports"><div class="sh"><div>${eb(6, 'FOR DEVELOPERS')}<h2 class="h2">${t2('DEVELOPER', 'EXPORTS')}</h2><p class="lede">Call these from your own scripts.</p></div></div>
      ${d.dev.server ? code('Server', d.dev.server) : ''}${d.dev.client ? code('Client', d.dev.client) : ''}</section>` : ''}

    <section class="psec" id="s-faq"><div class="faqwrap">
      <div>${eb(7, 'FAQ')}<h2 class="h2">${t2('GOT', 'QUESTIONS')}</h2><p class="lede">About ${esc(p.name)}. Anything else, ask us on Discord.</p></div>
      <div class="acc">${[...(d.faq || []), ...GEN_FAQ].map(accItem).join('')}</div></div></section>

    ${rel.length ? `<section class="psec" id="s-changelog"><div class="sh"><div>${eb(8, 'CHANGELOG')}<h2 class="h2">${t2('RELEASE', 'HISTORY')}</h2>${d.rebuilt ? `<p class="lede">Version 1.0.0 was rebuilt from scratch, so earlier versions aren't listed here.</p>` : ''}</div><a class="more" href="#changelog">Every update ${ic('arrow', 15, 2.2)}</a></div>
      <div class="tl">${rel.map(c => `<div class="rv"><div class="top"><span class="v">v${esc(c[2])}</span><time datetime="${c[0]}">${fmtDate(c[0])}</time></div><ul>${c[3].map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>`).join('')}</div></section>` : ''}

    <section class="psec"><div class="sh"><div>${eb(0, links.length ? 'WORKS WITH' : 'MORE SCRIPTS')}<h2 class="h2">${t2('PAIRS WELL', 'WITH')}</h2>
      ${links.length ? `<ul class="ticks">${links.map(l => `<li>${ic('check', 16, 2.6)}<span><b>${esc(title(l[0]))}</b>: ${esc(l[1])}</span></li>`).join('')}</ul>` : ''}</div></div>
      <div class="grid">${pairs.map(x => card(x)).join('')}</div></section>

    ${pack && inPack(p.id) ? `<div class="upsell rv"><img src="${esc(cov8(pack))}" alt="" width="160" height="90" loading="lazy"><div><h2>GET THIS + ${packItems.length - 1} MORE <em>IN THE COMPLETE PACK</em></h2><p>${money(amt(pack))} for all ${packItems.length}${packSave() > 0 ? ` · save ${money(packSave())} on buying them one by one` : ''}.</p></div><a class="btn p lg" href="#product-${pack.id}">See the pack ${ic('arrow', 16, 2.2)}</a></div>` : ''}
  </div>
  ${cta()}
  <div style="height:80px"></div>
  ${bbar(p, tabs)}`;
}
function viewPack() {
  const p = pack;
  GAL = [{ src: cov(p), small: cov8(p) }]; gi = 0;
  const save = packSave(), full = packFull();
  return `
  <div class="page" style="padding-bottom:0"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span aria-hidden="true">›</span><a href="#store">Scripts</a><span aria-hidden="true">›</span><a href="#store-bundles">Bundles</a><span aria-hidden="true">›</span><b aria-current="page">Complete Pack</b></nav>
    <div class="ptop">${galHtml(p)}${buyBox({ ...p, d: { ...p.d, highlights: [`${packItems.length} paid scripts in one purchase`, 'Each one delivered to your Cfx.re account', '12 months of free updates on every script'] } }, save > 0 ? `<p class="small" style="margin:0 0 16px">Bought separately <b style="color:var(--text)">${money(full)}</b> · you save <b class="mint">${money(save)}</b></p>` : '')}</div>
    ${infoStrip([['Scripts inside', String(packItems.length), 1], ['You save', save > 0 ? money(save) : '–'], ['Delivery', 'Instant via Cfx.re Portal'], ['Updates', 'Free for 12 months']])}
  </div></div>
  <div class="wrap">
    <section class="psec" id="s-inside"><div class="sh"><div>${eb(1, 'WHAT\'S INSIDE')}<h2 class="h2">${t2(`${packItems.length} SCRIPTS,`, 'ONE CHECKOUT')}</h2><p class="lede">Each script arrives in your Cfx.re account on its own, exactly as if you bought it separately, so you can update each one when you like. Already own one? Ask us on Discord before you buy.</p></div></div>
      <div class="grid">${packItems.map(x => card(x)).join('')}</div></section>
    <section class="psec">${packShow()}</section>
    <section class="psec"><div class="faqwrap"><div>${eb(2, 'FAQ')}<h2 class="h2">${t2('GOT', 'QUESTIONS')}</h2></div>
      <div class="acc">${[['Which scripts are in the pack?', packItems.map(title).join(', ') + '.'], ['Is the free HUD included?', 'The HUD is free on its own, so it isn\'t part of the pack. Claim it at £0 from its page.'], ['How is the saving worked out?', 'It\'s the price of the ' + packItems.length + ' scripts bought one by one, minus the pack price, both read live from Tebex.'], ...GEN_FAQ].map(accItem).join('')}</div></div></section>
  </div>${cta()}<div style="height:80px"></div>${bbar(p, [])}`;
}

// ------------------------------------------------------------------ other pages
const FAQ = [
  ['How do I get my scripts after buying?', 'At checkout you sign in with Cfx.re. Straight after payment the scripts appear in the Cfx.re Portal under Granted Assets, ready to download.'],
  ['Which frameworks are supported?', 'QBCore, Qbox and ESX on every script, and some also run standalone. Each script page lists exactly what it supports.'],
  ['Do I get updates?', 'Yes, free for 12 months from the date you buy. Updates arrive through your Cfx.re account at no extra cost. After that, the version you have keeps working.'],
  ['What if it doesn\'t work on my server?', 'Open a ticket on our <a class="mint" href="' + esc(DISCORD) + '" target="_blank" rel="noopener noreferrer">Discord</a> and we\'ll help you get it running. If it doesn\'t work as described and we can\'t fix it, see our <a class="mint" href="#refunds">Refund policy</a>.'],
  ['Are the scripts encrypted?', 'The core is protected with FiveM Escrow. Config, language files and the framework bridges are open so you can adjust them.'],
  ['Do I need to edit config files?', 'It depends on the script. Each script page says how it is set up. Many have settings you change in game.'],
  ['Can I use them on more than one server?', 'Escrowed assets run on servers using a license key from the Cfx.re account that owns them. Ask us on Discord about your setup.'],
  ['Do I need MLOs?', 'Each script page lists what it needs. Housing and Robberies use GTA\'s own interiors.'],
  ['Will it work with my inventory or banking script?', 'Each script page lists what it works with, and so does the compatibility chart. Ask us before buying if yours isn\'t there.'],
  ['How do I get help?', 'Join our Discord and open a ticket. We help with setup, bugs and questions.'],
  ['Can I get a refund?', 'See our <a class="mint" href="#refunds">Refund policy</a>. Refunds are handled by Tebex, and we\'ll help if a script doesn\'t work as described and we can\'t fix it.'],
];
const pageHead = (n, label, a, b, lede) => `${eb(n, label)}<h1 class="disp">${t2(a, b)}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}`;

const COMPAT_ROWS = {
  Framework: ['QBCore', 'Qbox', 'ESX', 'Standalone'],
  Inventory: ['ox_inventory', 'qb-inventory', 'qs-inventory', 'ps-inventory', 'lj-inventory'],
  Keys: ['qbx_vehiclekeys', 'qb-vehiclekeys', 'wasabi_carlock', 'MrNewbVehicleKeys', 'Northgate Keys'],
  Fuel: ['ox_fuel', 'LegacyFuel', 'cdn-fuel', 'ps-fuel', 'lc_fuel'],
  Dispatch: ['Northgate Police', 'ps-dispatch', 'cd_dispatch', 'qs-dispatch'],
  Target: ['ox_target', 'qb-target'],
};
function has(p, group, val) {
  if (group === 'Framework') return (p.d.frameworks || []).some(f => f.toLowerCase().startsWith(val.toLowerCase()));
  return Object.values(p.d.specs || {}).join(' | ').toLowerCase().includes(val.toLowerCase());
}
const yes = '<span class="yes" aria-label="Yes">●</span>', no = '<span class="no" aria-label="No">–</span>';
function matrix() {
  const cp = products;
  return `<div class="matrix"><table><thead><tr><th scope="col">Works with</th>${cp.map(p => `<th scope="col"><a href="#product-${p.id}">${esc(title(p))}</a></th>`).join('')}</tr></thead><tbody>
    ${Object.keys(COMPAT_ROWS).map(g => `<tr class="grp"><td colspan="${cp.length + 1}">${esc(g)}</td></tr>` + COMPAT_ROWS[g].map(v => `<tr><td>${esc(v)}</td>${cp.map(p => `<td>${has(p, g, v) ? yes : no}</td>`).join('')}</tr>`).join('')).join('')}
  </tbody></table></div>`;
}
const viewCompat = () => `<div class="page grid-bg"><div class="wrap">${pageHead(1, 'COMPATIBILITY', 'WORKS WITH', 'YOUR SETUP', 'What each script works with out of the box, from its Tech specs. Anything missing can usually be added in the open bridge files. Not sure? Ask us on Discord.')}
  ${matrix()}</div></div>${cta()}`;

function viewDocs() {
  const done = products.filter(p => p.d.ensure);
  const nav = [['start', 'Getting started'], ['order', 'Start order'], ['portal', 'Downloading'], ...done.map(p => ['p' + p.id, title(p)]), ['trouble', 'Troubleshooting']];
  return `<div class="page"><div class="wrap">${pageHead(1, 'DOCS', 'DOCS AND', 'INSTALL', 'How to install and set up each script. The full guide also comes inside each download as README.md.')}
    <div class="doclayout" style="margin-top:36px"><nav class="toc" aria-label="Docs">${nav.map(n => `<a href="#docs" data-jump="${n[0]}">${esc(n[1])}</a>`).join('')}</nav>
    <div class="doc">
      <h2 id="s-start">Getting started</h2>
      <p>Every Northgate script installs the same way: put the folder in <code>resources</code>, add <code>ensure</code> after your framework, and start the server. Each script's own steps are below.</p>
      <h2 id="s-order">Start order</h2>
      <p>Start ox_lib, your database, framework and inventory first, then the Northgate scripts.</p>
      ${code('server.cfg', 'ensure ox_lib\nensure oxmysql\nensure qbx_core        # or qb-core / es_extended\nensure ox_inventory    # if you use one\n\n' + done.map(p => 'ensure ' + (p.d.resource || 'ng_script')).join('\n'))}
      <h2 id="s-portal">Downloading your scripts</h2>
      <ol><li>Go to <a class="mint" href="https://portal.cfx.re/assets/granted-assets" target="_blank" rel="noopener noreferrer">the Cfx.re Portal, Granted Assets</a>.</li><li>Download the latest version of each script.</li><li>Your server must use a license key from the <b>same Cfx.re account</b>, otherwise the protected files won't start.</li></ol>
      ${done.map(p => `<h2 id="s-p${p.id}">${esc(p.name)}</h2>
        <p>${esc((p.d.intro || [])[0] || '')}</p><h3>Install</h3>
        <ol><li>Put <code>${esc(p.d.resource)}</code> in your resources.</li><li>${esc(p.d.sqlNote || 'If the download has an .sql file, run it once on your database.')}</li><li>${esc((p.d.install || [])[1] || 'Follow the README in the download.')}</li></ol>
        ${code('server.cfg', p.d.ensure)}
        <h3>Requirements</h3><p>${esc((p.d.specs || {}).Dependencies || '')}</p>
        ${(p.d.commands || []).length ? `<h3>Commands</h3><ul>${p.d.commands.map(c => `<li><code>${esc(c[0])}</code>${c[1] ? ` (<kbd>${esc(c[1])}</kbd>)` : ''}: ${esc(c[2])}</li>`).join('')}</ul>` : ''}
        <p><a class="mint" href="#product-${p.id}">Everything about ${esc(title(p))}</a></p>`).join('')}
      <h2 id="s-trouble">Troubleshooting</h2>${TROUBLE.map(t => `<h3>${esc(t[0])}</h3><p>${t[1]}</p>`).join('')}
    </div></div></div></div>`;
}
const TROUBLE = [
  ['"You lack the required entitlement", or the script won\'t start', 'Your server\'s license key must come from the same Cfx.re account that bought the script. Check the key in your server settings or txAdmin, and that the script is under Granted Assets for that account.'],
  ['Nothing happens in game', 'Make sure the script starts <b>after</b> ox_lib, oxmysql, your framework and inventory in <code>server.cfg</code>, and look for red errors in the server console when it starts.'],
  ['Locations are in the wrong place on my map', 'Set your own locations in the script\'s open config file, or in game where the script has an admin menu. Custom MLOs often sit on top of the default spots.'],
  ['Two scripts are doing the same thing', 'Stop the old script that does the same job. Only one of each should run.'],
  ['Northgate Police: the MDT won\'t open', 'You must be hired as an officer and on duty (<code>/duty</code>). Admins hire the first officers from the Command page; see the Police install steps.'],
];
const viewSupport = () => `<div class="page grid-bg"><div class="wrap">${pageHead(1, 'SUPPORT', 'GET', 'HELP', 'Help with setup, bugs and questions comes from the people who wrote the scripts. The fastest way is a ticket on our Discord.')}
  <div class="cards3">
    <div class="rv"><span class="ib">${ic('chat', 22)}</span><h3>Open a ticket</h3><p>Join the Discord and open a ticket. Tell us the script, your framework and any console errors.</p><a class="btn p sm" href="${esc(DISCORD)}" target="_blank" rel="noopener noreferrer">Open Discord</a></div>
    <div class="rv"><span class="ib">${ic('bag', 22)}</span><h3>Find your purchase</h3><p>Everything you've bought is in the Cfx.re Portal under Granted Assets, on the account you signed in with at checkout.</p><a class="btn sm" href="https://portal.cfx.re/assets/granted-assets" target="_blank" rel="noopener noreferrer">Open the Cfx.re Portal</a></div>
    <div class="rv"><span class="ib">${ic('doc', 22)}</span><h3>Read the docs</h3><p>Install steps, start order and commands for every script, in one place.</p><a class="btn sm" href="#docs">Open the docs</a></div>
  </div>
  <div class="faqwrap" style="margin-top:72px"><div><h2 class="h2">${t2('COMMON', 'PROBLEMS')}</h2></div><div class="acc">${TROUBLE.map(accItem).join('')}</div></div>
  <h2 class="h2" style="margin-top:72px">${t2('WHAT TO', 'SEND US')}</h2>
  <ul class="ticks cols"><li>${ic('check', 16, 2.6)}<span>Which script, and its version (in fxmanifest.lua)</span></li><li>${ic('check', 16, 2.6)}<span>Your framework and inventory</span></li><li>${ic('check', 16, 2.6)}<span>Any red errors from the server or F8 console</span></li><li>${ic('check', 16, 2.6)}<span>What you expected, and what happened instead</span></li></ul>
  </div></div>`;
// Release log, grouped by month
const CL = { id: 0 };
function viewChangelog() {
  const log = (D.changelog || []).filter(c => byId[c[1]]);
  const list = log.filter(c => !CL.id || c[1] === CL.id);
  const ids = [...new Set(log.map(c => c[1]))];
  const months = [...new Set(list.map(c => c[0].slice(0, 7)))];
  const mName = m => new Date(m + '-15T12:00:00Z').toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return `<div class="page"><div class="wrap">${pageHead(1, 'UPDATES', 'RELEASE', 'LOG', 'Every change to every script, newest first. Updates are free for 12 months from the date you buy: download the latest version from the Cfx.re Portal, under Granted Assets.')}
    <nav class="chips" aria-label="Filter by script" style="margin-top:28px"><a class="chip${!CL.id ? ' on' : ''}" href="#changelog" data-cl="0">All scripts</a>${ids.map(id => `<a class="chip${CL.id === id ? ' on' : ''}" href="#changelog" data-cl="${id}">${esc(title(byId[id]))}</a>`).join('')}</nav>
    ${months.map(m => { const ents = list.filter(c => c[0].startsWith(m)); return `<section class="month"><h2>${esc(mName(m).toUpperCase())}<small>${ents.length} release${ents.length === 1 ? '' : 's'}</small></h2><div class="tlx">${ents.map(([dt, id, v, notes]) => { const p = byId[id]; const x = new Date(dt + 'T12:00:00Z'); return `<article class="entry rv"><time datetime="${dt}">${pad(x.getUTCDate())} ${x.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }).toUpperCase()}<small>${x.getUTCFullYear()}</small></time><a class="th" href="#product-${id}" tabindex="-1" aria-hidden="true"><img src="${esc(cov8(p))}" alt="" width="140" height="79" loading="lazy"></a><div class="bd"><h3><a href="#product-${id}">${esc(p.name)}</a></h3><span class="v">v${esc(v)}</span><ul>${notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div></article>`; }).join('')}</div></section>`; }).join('')}
  </div></div>${cta()}`;
}
const viewRoadmap = () => `<div class="page grid-bg"><div class="wrap">${pageHead(1, 'ROADMAP', 'WHAT\'S', 'NEXT', 'In progress and planned. Plans change based on what server owners ask for, so tell us on Discord.')}<div style="margin-top:36px">${roadmap()}</div></div></div>${cta()}`;
const viewFaq = () => `<div class="page"><div class="wrap faqwrap"><div>${pageHead(1, 'FAQ', 'GOT', 'QUESTIONS', 'Can\'t find your answer? Ask us on Discord.')}<div class="btns"><a class="btn p" href="${esc(DISCORD)}" target="_blank" rel="noopener noreferrer">${DC_SVG(16)} Ask in Discord</a></div></div><div class="acc">${FAQ.map(accItem).join('')}</div></div></div>${cta()}`;
// ------------------------------------------------------------------ legal pages (Terms of sale, Refund policy, Privacy policy)
// The date is set in config.js -> legal.updated on the day these pages go live.
const LEGAL = C.legal || {};
const MAIL = LEGAL.email || 'support@northgatestudios.co.uk';
const mail = () => `<a class="mint" href="mailto:${esc(MAIL)}">${esc(MAIL)}</a>`;
const legalPage = (h, body) => { const w = h.split(' '); return `<div class="page"><div class="wrap">${eb(0, 'LEGAL')}<h1 class="disp">${esc(w.slice(0, -1).join(' ').toUpperCase())} <em>${esc(w.slice(-1)[0].toUpperCase())}</em></h1>
  <div class="doc legal">
    <p class="lupd">Last updated: ${esc(LEGAL.updated || '[DATE]')}</p>
    ${body}
  </div></div></div>`; };
const viewTerms = () => legalPage('Terms of sale', `
    <p><strong>Who we are.</strong> Northgate Studios is the trading name of ${esc(LEGAL.owner || 'Jay')}, a sole trader based in the United Kingdom. Contact: ${mail()}.</p>
    <p><strong>Who sells to you.</strong> Payments are taken by Tebex Limited, which sells our products to you as the reseller and handles billing, fulfilment and refunds. Tebex's own checkout terms also apply to your purchase.</p>
    <p><strong>What you buy.</strong> You buy a licence to use the script on servers you run. You do not buy the code itself. Our scripts are protected by Cfx.re Asset Escrow, and files we leave open (such as config, locales and bridges) are there for you to edit for your own server.</p>
    <p><strong>What you may not do.</strong> You may not resell, share, leak, give away or upload our scripts or any part of them, or try to remove the escrow protection. If you do, we may revoke your licence without a refund.</p>
    <p><strong>Requirements.</strong> Each product page lists what it needs (for example a FiveM server with OneSync, ox_lib, oxmysql and a supported framework). Please check these before you buy.</p>
    <p><strong>Updates.</strong> Each purchase includes free updates for 12 months from the date of purchase, delivered through your Cfx.re account. After that, the version you have keeps working; we may offer later updates at a cost.</p>
    <p><strong>Support.</strong> Support is given through tickets in our Discord, normally within 48 hours. We help with installing and configuring our scripts. We cannot fix problems caused by edited core files or by other resources.</p>
    <p><strong>Not affiliated.</strong> Northgate Studios is not affiliated with or endorsed by Rockstar Games, Take-Two Interactive or Cfx.re. All names, brands and organisations in our scripts are fictional.</p>
    <p><strong>Our responsibility.</strong> We take care to make our scripts work as described. We are not responsible for losses caused by your server, other resources or how a script is configured. Nothing in these terms affects your statutory rights.</p>
    <p><strong>Law.</strong> These terms are governed by the law of England and Wales.</p>
    <p class="small">See also our <a class="mint" href="#refunds">Refund policy</a> and <a class="mint" href="#privacy">Privacy policy</a>.</p>`);
const viewRefunds = () => legalPage('Refund policy', `
    <p><strong>Digital content.</strong> Our scripts are digital content delivered straight to your Cfx.re account. At checkout you agree that delivery starts straight away and that you lose the 14-day right to cancel once it does, as UK law allows for digital content. Refunds are handled by Tebex, which takes the payment.</p>
    <p><strong>We will help you get a refund if:</strong></p>
    <ul>
      <li>the script does not work as described and we cannot fix it within 14 days of you opening a support ticket</li>
      <li>you were charged twice for the same product</li>
      <li>the product was never delivered to your Cfx.re account</li>
    </ul>
    <p><strong>We do not refund:</strong></p>
    <ul>
      <li>a change of mind after the script has been delivered</li>
      <li>problems caused by not meeting the listed requirements, or by edited core files or other resources</li>
      <li>a script you have shared or resold, which also ends your licence</li>
    </ul>
    <p><strong>How to ask.</strong> Open a ticket in our <a class="mint" href="${DISCORD}" target="_blank" rel="noopener noreferrer">Discord</a> or email ${mail()} with your Tebex transaction ID and what went wrong. Opening a chargeback before contacting us may lead to your licence being revoked while it is looked into.</p>
    <p><strong>Your rights.</strong> This policy does not affect your statutory rights.</p>`);
const viewPrivacy = () => legalPage('Privacy policy', `
    <p><strong>Who is responsible.</strong> ${esc(LEGAL.owner || 'Jay')}, trading as Northgate Studios, is responsible for the personal data described here (the "controller" under UK GDPR). Contact: ${mail()}.</p>
    <p><strong>What we collect and why.</strong></p>
    <div class="tblwrap"><table class="tbl stack"><thead><tr><th>Data</th><th>Where it comes from</th><th>Why</th><th>Legal basis</th></tr></thead><tbody>
      <tr><td data-label="Data">Your Cfx.re username and which products you own</td><td data-label="Where it comes from">Tebex and Cfx.re when you buy</td><td data-label="Why">To deliver products and check licences for support</td><td data-label="Legal basis">Contract</td></tr>
      <tr><td data-label="Data">Your Discord username and messages in tickets</td><td data-label="Where it comes from">You, when you ask for help</td><td data-label="Why">To give support</td><td data-label="Legal basis">Contract</td></tr>
      <tr><td data-label="Data">Your email address and messages</td><td data-label="Where it comes from">You, when you email us</td><td data-label="Why">To reply to you</td><td data-label="Legal basis">Legitimate interests</td></tr>
      <tr><td data-label="Data">Basic site usage (pages viewed)</td><td data-label="Where it comes from">Our website, only if analytics are switched on</td><td data-label="Why">To improve the site</td><td data-label="Legal basis">Consent</td></tr>
    </tbody></table></div>
    <p><strong>Payments.</strong> Payment details are handled by Tebex and never reach us. Tebex's privacy policy covers what it collects at checkout.</p>
    <p><strong>Our scripts.</strong> Our scripts run on your own server and do not send any data to us.</p>
    <p><strong>Who we share it with.</strong> Tebex (payments), Cfx.re (product delivery) and Discord (support tickets). We never sell your data.</p>
    <p><strong>How long we keep it.</strong> Purchase records for 6 years, for tax. Support tickets for 12 months after they close. Emails for 2 years.</p>
    <p><strong>Your rights.</strong> You can ask to see, correct or delete your data, object to how we use it, or ask for a copy. Email ${mail()} and we will reply within one month. You can also complain to the Information Commissioner's Office at <a class="mint" href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.</p>
    <p><strong>Cookies.</strong> We only use cookies needed to run the site, and analytics cookies only if you accept them.</p>`);
const viewThanks = () => `<div class="page thanks"><div class="wrap">${eb(0, 'ORDER COMPLETE')}<h1 class="disp">THANK <em>YOU</em></h1>
  <p class="lede">Your scripts are on their way to your Cfx.re account. Download them from the Cfx.re Portal under Granted Assets, then follow the install steps in the docs.</p>
  <div class="btns"><a class="btn p" href="https://portal.cfx.re/assets/granted-assets" target="_blank" rel="noopener noreferrer">Open my assets</a><a class="btn" href="#docs">Install guide</a><a class="btn" href="${esc(DISCORD)}" target="_blank" rel="noopener noreferrer">Get support</a></div></div></div>`;

// ------------------------------------------------------------------ search
function openSearch(on) {
  document.body.classList.toggle('searching', on);
  shown($('#search'), on);
  if (on) { $('#q').value = ''; renderSearch(''); $('#q').focus(); }
}
function renderSearch(q) {
  q = q.trim().toLowerCase();
  const hits = items.map(p => {
    const hay = [p.name, tagline(p), ...(p.d.intro || []), ...(p.d.highlights || []), ...(p.d.quick || []).flatMap(f => [f[1], ...f[2]]), ...(p.d.rows || []).flatMap(r => [r[1], r[2]]), ...(p.d.commands || []).map(c => c[0] + ' ' + c[2])].join(' \n ');
    if (!q) return [p, ''];
    const i = hay.toLowerCase().indexOf(q);
    if (i < 0) return null;
    const s = Math.max(0, i - 40), snip = hay.slice(s, i + q.length + 60).replace(/\n/g, '');
    return [p, (s ? '…' : '') + esc(snip).replace(new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig'), m => `<mark>${m}</mark>`) + '…'];
  }).filter(Boolean);
  $('#qres').innerHTML = hits.length ? hits.map(([p, s]) => `<a href="#product-${p.id}"><img src="${esc(cov8(p))}" alt="" width="72" height="40" loading="lazy"><span><b>${esc(title(p))}</b><span>${s || esc(tagline(p))}</span></span></a>`).join('') : `<div class="empty">Nothing found for "${esc(q)}". Try a command like /duty, or a word like "invoice".</div>`;
}

// ------------------------------------------------------------------ picture viewer
let ZL = [], zi = 0;
function zoom(list, i) {
  ZL = list; zi = i;
  const z = $('#zoom'); $('img', z).src = ZL[zi]; $('.zc', z).textContent = ZL.length > 1 ? `${zi + 1} / ${ZL.length}` : '';
  $$('.zp,.zn', z).forEach(b => { b.hidden = ZL.length < 2; });
  z.classList.add('on'); shown(z, true); $('.zx', z).focus();
}
const zstep = d => { if (ZL.length > 1) zoom(ZL, (zi + d + ZL.length) % ZL.length); };
function unzoom() { const z = $('#zoom'); if (!z.classList.contains('on')) return; z.classList.remove('on'); shown(z, false); }

// ------------------------------------------------------------------ nav, menu, footer, top bar, Discord
function chrome() {
  const groups = Object.entries(C.groups);
  $('#ddm').innerHTML = groups.map(([k, v]) => `<a href="#store-${k}">${esc(v.label)}<small>${products.filter(p => groupOf(p) === k).length}</small></a>`).join('')
    + `<hr>${pack ? `<a href="#product-${pack.id}">Complete Pack<small>${packSave() > 0 ? 'save ' + money(packSave()) : packItems.length}</small></a>` : ''}<a href="#store">Every script<small>${items.length}</small></a>`;
  $('#mmenu').innerHTML = `<div class="mmhead"><a class="brand" href="#home"><img src="assets/mark.svg" alt="" width="30" height="30"><span class="wm">NORTHGATE<small>STUDIOS</small></span></a><button class="iconbtn" id="mmClose" aria-label="Close menu">${ic('x', 20, 2)}</button></div>
    <nav aria-label="Menu"><a href="#home">Home ${ic('arrow', 22, 2)}</a><a href="#store">Scripts <small>${items.length}</small></a>
      ${groups.map(([k, v]) => `<a class="sub" href="#store-${k}">${esc(v.label)} <small>${products.filter(p => groupOf(p) === k).length}</small></a>`).join('')}
      ${pack ? `<a class="sub" href="#product-${pack.id}">Complete Pack <small>${money(amt(pack))}</small></a>` : ''}
      <a href="#changelog">Updates ${ic('arrow', 22, 2)}</a><a href="#docs">Docs ${ic('arrow', 22, 2)}</a><a href="#support">Support ${ic('arrow', 22, 2)}</a></nav>
    <div class="btns"><a class="btn p lg" href="${esc(DISCORD)}" target="_blank" rel="noopener noreferrer">${DC_SVG(18)} Join Discord<span data-dccount>${dcCount ? ' · ' + dcCount : ''}</span></a><button class="btn lg" id="mmLogin">${account && account.username ? 'Signed in as ' + esc(account.username) : 'Log in with Cfx.re'}</button><a class="btn lg" href="https://portal.cfx.re/assets/granted-assets" target="_blank" rel="noopener noreferrer">My purchases on Cfx.re</a></div>`;
  $('#footScripts').innerHTML = items.map(p => `<a href="#product-${p.id}">${esc(title(p))}</a>`).join('');
  $('#footSoc').innerHTML = `<a href="${esc(DISCORD)}" target="_blank" rel="noopener noreferrer" aria-label="Discord">${DC_SVG(18)}</a>${C.youtube ? `<a href="${esc(C.youtube)}" target="_blank" rel="noopener noreferrer" aria-label="YouTube">${YT_SVG(18)}</a>` : ''}<a href="mailto:${esc((C.legal || {}).email || 'support@northgatestudios.co.uk')}" aria-label="Email us">${ic('mail', 18, 2)}</a>`;
  $('#dcBtn').href = DISCORD; $('#fab').href = DISCORD;
}
function menu(on) { document.body.classList.toggle('menuopen', on); shown($('#mmenu'), on); $('#menuBtn').setAttribute('aria-expanded', on ? 'true' : 'false'); if (on) { const c = $('#mmClose'); if (c) c.focus(); } }
function topbar() {
  const t = C.announcement, b = $('#topbar');
  if (!t || ls.get('ng_topbar', '') === t) { b.hidden = true; return; }
  $('#topbarText').textContent = t; b.hidden = false;
  $('#topbarClose').onclick = () => { ls.set('ng_topbar', t); b.hidden = true; };
}
async function discordCount() {
  const code = (String(DISCORD).match(/discord(?:\.gg|(?:app)?\.com\/invite)\/([A-Za-z0-9-]+)/) || [])[1];
  if (!code) return;
  try {
    const r = await timed(`https://discord.com/api/v9/invites/${encodeURIComponent(code)}?with_counts=true`, 5000);
    if (!r.ok) return;
    const j = await r.json(); const n = Number(j.approximate_member_count);
    if (!Number.isFinite(n) || n <= 0) return;
    dcCount = n.toLocaleString('en-GB');
    const b = $('.dcn'); b.textContent = dcCount; b.hidden = false; $('#dcBtn').setAttribute('aria-label', `Join our Discord, ${dcCount} members`);
    $$('[data-dccount]').forEach(e => { e.textContent = e.closest('#mmenu') ? ' · ' + dcCount : `· ${dcCount} members`; });
    $$('[data-dcbig]').forEach(e => { e.hidden = false; $('.v', e).textContent = dcCount; });
  } catch (e) { /* no number, just "Discord" */ }
}

// ------------------------------------------------------------------ page motion and widgets
let io = null, spyIO = null;
function mount() {
  if (io) io.disconnect(); if (spyIO) spyIO.disconnect();
  document.body.classList.remove('hasbar');
  // fade and slide up on scroll
  const rv = $$('.rv');
  if (reduced || !('IntersectionObserver' in window)) rv.forEach(e => e.classList.add('in'));
  else { io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); rv.forEach(e => io.observe(e)); }
  // carousels: dots follow the scroll position
  $$('.car').forEach(car => {
    const tr = $('.track', car), dots = $('.dots', car);
    const pages = () => Math.max(1, Math.round(tr.scrollWidth / tr.clientWidth));
    const draw = () => { const n = pages(), cur = Math.min(n - 1, Math.round(tr.scrollLeft / Math.max(1, tr.scrollWidth - tr.clientWidth) * (n - 1))); dots.innerHTML = n < 2 ? '' : Array.from({ length: n }, (_, i) => `<button role="tab" aria-label="Page ${i + 1}" aria-selected="${i === cur}" class="${i === cur ? 'on' : ''}" data-dot="${i}"></button>`).join(''); };
    let t = 0; tr.addEventListener('scroll', () => { cancelAnimationFrame(t); t = requestAnimationFrame(draw); }, { passive: true });
    draw();
  });
  // product page: tabs highlight as you scroll, sticky buy bar after the buy box
  const tabs = $$('.tabs a[data-jump]');
  if (tabs.length) {
    const secs = tabs.map(a => $('#s-' + a.dataset.jump)).filter(Boolean);
    spyIO = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const i = secs.indexOf(e.target);
      tabs.forEach((a, k) => a.classList.toggle('on', k === i));
      const on = tabs[i], bar = on && on.parentElement; if (on && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: on.offsetLeft - 20, behavior: reduced ? 'auto' : 'smooth' });
      const w = $('#where'); if (w) { w.innerHTML = `<b>${pad(i + 1)}</b> / ${pad(secs.length)} ${esc(tabs[i].textContent.toUpperCase())}<i></i>`; w.style.setProperty('--p', ((i + 1) / secs.length * 100) + '%'); }
    }), { rootMargin: '-35% 0px -60% 0px' });
    secs.forEach(s => spyIO.observe(s));
  }
  barCheck();
}
// The sticky buy bar shows once the buy buttons have scrolled up out of view
let barRaf = 0;
function barCheck() {
  barRaf = 0;
  const acts = $('#buyActs'), bar = $('#bbar');
  const on = !!(acts && bar && acts.getBoundingClientRect().bottom < 0);
  if (document.body.classList.contains('hasbar') !== on) { document.body.classList.toggle('hasbar', on); if (bar) shown(bar, on); }
}
addEventListener('scroll', () => { if (!barRaf) barRaf = requestAnimationFrame(barCheck); }, { passive: true });

// ------------------------------------------------------------------ router
function route() {
  const h = (location.hash || '#home').slice(1) || 'home';
  menu(false); openBag(false); openSearch(false); unzoom();
  $$('.links a[data-r]').forEach(a => a.classList.toggle('on', h.startsWith(a.dataset.r) || (a.dataset.r === 'store' && h.startsWith('product'))));
  let html, t = 'Northgate Studios | FiveM scripts for QBCore, Qbox and ESX';
  const T = s => s + ' | Northgate Studios';
  if (h === 'thanks') { bag = []; saveBag(); ls.del('ng_checkout'); if (account) { account.ident = null; ls.set('ng_account', account); } html = viewThanks(); t = T('Thank you'); }
  else if (h === 'changelog') { html = viewChangelog(); t = T('Updates'); }
  else if (h.startsWith('product-')) { const p = byId[+h.slice(8)]; html = viewProduct(+h.slice(8)); t = T(p ? p.name : 'Script'); }
  else if (h.startsWith('store')) { html = viewStore(h.split('-')[1]); t = T('Scripts'); }
  else if (h === 'compatibility') { html = viewCompat(); t = T('Compatibility'); }
  else if (h === 'docs') { html = viewDocs(); t = T('Docs'); }
  else if (h === 'support') { html = viewSupport(); t = T('Support'); }
  else if (h === 'roadmap') { html = viewRoadmap(); t = T('Roadmap'); }
  else if (h === 'faq') { html = viewFaq(); t = T('FAQ'); }
  else if (h === 'terms') { html = viewTerms(); t = T('Terms of sale'); }
  else if (h === 'refunds') { html = viewRefunds(); t = T('Refund policy'); }
  else if (h === 'privacy') { html = viewPrivacy(); t = T('Privacy policy'); }
  else html = null;
  document.title = t;
  if (html === null) {
    // home: the hero first, the rest a moment later so the page answers straight away
    if (!app.querySelector(':scope > .hero')) app.innerHTML = heroHtml();
    else $$(':scope > :not(.hero)', app).forEach(e => e.remove());
    window.scrollTo(0, 0);
    setTimeout(() => { app.insertAdjacentHTML('beforeend', viewHome()); mount(); }, 0);
    return;
  }
  const cut = html.indexOf('<!--split-->');
  app.innerHTML = cut < 0 ? html : html.slice(0, cut);
  window.scrollTo(0, 0);
  if (cut < 0) mount();
  else setTimeout(() => { app.insertAdjacentHTML('beforeend', html.slice(cut)); mount(); }, 0);
}
function restore() { const y = scrollY; const h = (location.hash || '#home').slice(1); $('#storeGrid').innerHTML = storeGrid(h.split('-')[1] || 'all'); scrollTo(0, y); }

// ------------------------------------------------------------------ events
document.addEventListener('click', e => {
  const t = e.target.closest('[data-add],[data-buy],[data-rm],[data-zoom],[data-zoomi],[data-jump],[data-copy],[data-swap],[data-cl],[data-cs],[data-dot],[data-gi],[data-gs],[data-yt],[data-clear],#checkout,#mmClose,#mmLogin');
  if (!t) return;
  if (t.dataset.add) { e.preventDefault(); add(+t.dataset.add, !t.dataset.keep && !t.dataset.icon); }
  else if (t.dataset.buy) { e.preventDefault(); if (!inBag(+t.dataset.buy)) add(+t.dataset.buy, false); checkout(); }
  else if (t.dataset.rm) remove(+t.dataset.rm);
  else if (t.dataset.zoom) { e.preventDefault(); const all = $$('[data-zoom]').map(x => x.dataset.zoom); zoom(all, Math.max(0, all.indexOf(t.dataset.zoom))); }
  else if (t.dataset.zoomi) { const pics = GAL.filter(x => !x.yt).map(x => x.src); zoom(pics, Math.max(0, pics.indexOf(GAL[+t.dataset.zoomi].src))); }
  else if (t.dataset.jump) { e.preventDefault(); const el = $('#s-' + t.dataset.jump); if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); }
  else if (t.dataset.copy) { e.preventDefault(); (navigator.clipboard ? navigator.clipboard.writeText(t.dataset.copy) : Promise.reject()).then(() => toast('Copied')).catch(() => toast('Select the text to copy it')); }
  else if (t.dataset.swap) { e.preventDefault(); swapToPack(); }
  else if (t.dataset.cl !== undefined) { e.preventDefault(); CL.id = +t.dataset.cl; const y = scrollY; app.innerHTML = viewChangelog(); mount(); scrollTo(0, y); }
  else if (t.dataset.cs) { const tr = $('.track', t.closest('.car')); tr.scrollBy({ left: +t.dataset.cs * tr.clientWidth, behavior: reduced ? 'auto' : 'smooth' }); }
  else if (t.dataset.dot) { const tr = $('.track', t.closest('.car')); tr.scrollTo({ left: +t.dataset.dot * tr.clientWidth, behavior: reduced ? 'auto' : 'smooth' }); }
  else if (t.dataset.gi) setGal(+t.dataset.gi);
  else if (t.dataset.gs) setGal(gi + +t.dataset.gs);
  else if (t.dataset.yt) { const v = $('#gview'); const nav = v.querySelector('.gnav'); v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(t.dataset.yt)}?autoplay=1&rel=0" title="Trailer" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`; if (nav) v.appendChild(nav); }
  else if (t.dataset.clear) { S.q = ''; const q = $('#storeQ'); if (q) q.value = ''; }
  else if (t.id === 'checkout') checkout();
  else if (t.id === 'mmClose') menu(false);
  else if (t.id === 'mmLogin') { menu(false); if (account && account.username) $('#acctMenu').classList.remove('hide'); else login(); }
});
// Account button: sign in, or open the account menu
document.addEventListener('click', e => {
  const b = e.target.closest('#loginBtn'), m = $('#acctMenu');
  if (b) { e.preventDefault(); if (account && account.username) m.classList.toggle('hide'); else login(); return; }
  if (e.target.closest('#logoutBtn')) { e.preventDefault(); logout(); return; }
  if (m && !e.target.closest('#acctMenu') && !e.target.closest('#mmLogin')) m.classList.add('hide');
});
document.addEventListener('input', e => {
  if (e.target.id === 'q') renderSearch(e.target.value);
  if (e.target.id === 'storeQ') { S.q = e.target.value; restore(); }
});
document.addEventListener('change', e => { if (e.target.id === 'storeSort') { S.sort = e.target.value; restore(); } });
$('#bagBtn').onclick = () => openBag(true);
$('#closeBag').onclick = () => openBag(false);
$('#searchBtn').onclick = () => openSearch(true);
$('#shade').onclick = () => { openBag(false); openSearch(false); };
$('#search').onclick = e => { if (e.target.id === 'search') openSearch(false); };
$('#zoom').onclick = e => { if (e.target.closest('.zp')) zstep(-1); else if (e.target.closest('.zn')) zstep(1); else if (e.target.tagName !== 'IMG') unzoom(); };
$('#menuBtn').onclick = () => menu(!document.body.classList.contains('menuopen'));
$('#mmenu').addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) menu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { openBag(false); openSearch(false); unzoom(); menu(false); }
  if ($('#zoom').classList.contains('on') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) zstep(e.key === 'ArrowLeft' ? -1 : 1);
  if ((e.key === '/' || (e.key === 'k' && (e.ctrlKey || e.metaKey))) && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
    e.preventDefault();
    const sq = $('#storeQ'); if (sq && e.key === '/') sq.focus(); else openSearch(true);
  }
  if (e.key === 'Enter' && document.activeElement.id === 'q') { const a = $('#qres a'); if (a) location.hash = a.getAttribute('href'); }
});
window.addEventListener('hashchange', () => ready && route());

let tt;
function toast(msg, bad) {
  const t = $('#toast'); t.textContent = msg; t.classList.toggle('bad', !!bad); t.classList.add('on');
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), bad ? 6000 : 2400);
}

topbar();
const h0 = (location.hash || '#home').slice(1);
app.innerHTML = (!h0 || h0 === 'home') && !location.search ? heroHtml() : '<div class="page loading"><div><div class="spin"></div><p>Loading the store…</p></div></div>';
load().then(() => {
  ready = true;
  document.body.classList.remove('boot');
  bag = bag.filter(id => byId[id]);
  saveBag();
  chrome();
  accountUI();
  loginReturn();
  if (!resume()) route();
  discordCount();
}).catch(err => {
  app.innerHTML = `<div class="page loading"><p>The store couldn't load (${esc(err.message)}). Refresh the page, or reach us on <a class="mint" href="${esc(DISCORD)}">Discord</a>.</p></div>`;
});
})();
