(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement.dataset.root || '', calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const params = new URLSearchParams(location.search);

// Old links such as farm-machinery#slurry-tanks go straight to that category's page
if (document.body.classList.contains('dept') && location.hash.length > 1) {
  const dept = location.pathname.split('/').pop().replace('.html', '');
  const hit = CATALOGUE.find(e => e.u === `${dept}/${location.hash.slice(1)}.html`);
  if (hit) return location.replace(root + hit.u);
}

// Open or closed, in Irish time
{
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Dublin', weekday: 'short', hour: 'numeric', hourCycle: 'h23', day: 'numeric', month: 'numeric' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const h = +p.hour, m = +p.month, d = +p.day, sat = p.weekday === 'Sat', sun = p.weekday === 'Sun', shut = sat ? 17 : 18;
  const xmasWeek = (m === 12 && d >= 24) || (m === 1 && d === 1);
  const open = !xmasWeek && !sun && h >= 9 && h < shut;
  const next = !sun && h < 9 ? 'at 9am today' : sun || (sat && h >= shut) ? 'Monday at 9am' : 'tomorrow at 9am';
  const holiday = xmasWeek || (m === 12 && d === 23 && h >= 18);
  const text = holiday ? 'Christmas hours may differ, so ring ahead' : open ? `Open now until ${shut - 12}pm` : `Closed now. Opens ${next}`;
  $$('[data-status]').forEach(e => { e.textContent = text; e.classList.toggle('open', open); });
  const x = $('[data-xmas]'); if (x && ((m === 12) || (m === 1 && d <= 6))) x.hidden = false;
}

// Department menus: hover with a mouse, chevron button for touch and keyboard
const items = $$('.main .has'); let timer;
const setMenu = li => items.forEach(x => { const on = x === li; x.classList.toggle('show', on); $('button', x).setAttribute('aria-expanded', on); });
items.forEach(li => {
  li.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; clearTimeout(timer); timer = setTimeout(() => setMenu(li), $('.main .show') ? 60 : 130); });
  li.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return; clearTimeout(timer); timer = setTimeout(() => setMenu(null), 220); });
  $('button', li).addEventListener('click', () => { clearTimeout(timer); setMenu(li.classList.contains('show') ? null : li); });
  li.addEventListener('focusout', e => { if (e.relatedTarget && !li.contains(e.relatedTarget)) setMenu(null); });
});
document.addEventListener('pointerdown', e => { if (!e.target.closest('.main .has')) setMenu(null); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { const s = $('.main .show'); if (s) { setMenu(null); $('button', s).focus(); } }
  if ((e.key === '/' && !e.target.closest('input,textarea')) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); openSearch(); }
});

// Dialogs
const search = $('dialog.search'), browse = $('dialog.browse'), q = $('#q'), hits = $('#hits');
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
$$('[data-browse]').forEach(b => b.addEventListener('click', () => browse.showModal()));
function openSearch() { if (search.open) return; if (browse.open) browse.close(); setMenu(null); q.value = ''; render(); search.showModal(); q.focus(); }
$$('[data-search]').forEach(b => b.addEventListener('click', openSearch));

// Search: whole words, beginnings of words, then near misses for typos
const norm = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]+/g, ' ').trim();
const stem = w => w.length > 3 ? w.replace(/(es|s)$/, '') : w;
function near(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(row[j] + 1, n[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = n; }
  return row[b.length] <= max;
}
CATALOGUE.forEach(e => { e.T = norm(e.t).split(' '); e.K = norm(e.k).split(' '); e.J = norm(e.t).replace(/ /g, ''); });
function find(text) {
  const words = norm(text).split(' ').filter(Boolean).map(stem); if (!words.length) return [];
  const joined = words.join('');
  return CATALOGUE.map(e => {
    let score = e.w + (joined.length > 3 && e.J.includes(joined) ? 20 : 0);
    for (const w of words) {
      const max = w.length > 6 ? 2 : w.length > 3 ? 1 : 0;
      const s = e.T.some(t => stem(t) === w) ? 12 : e.T.some(t => t.startsWith(w)) ? 9 : e.K.some(t => stem(t) === w) ? 6 : e.K.some(t => t.startsWith(w)) ? 4 : w.length > 3 && e.J.includes(w) ? 4 : max && e.T.some(t => near(w, stem(t), max)) ? 3 : max && e.K.some(t => near(w, stem(t), max)) ? 1 : 0;
      if (!s) { if (joined.length > 3 && e.J.includes(joined)) continue; return null; }
      score += s;
    }
    return { e, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score || a.e.t.length - b.e.t.length).slice(0, 8).map(x => x.e);
}
const text = s => { const d = document.createElement('i'); d.textContent = s; return d.innerHTML; };
let sel = 0;
function render() {
  const has = q.value.trim(), list = has ? find(has) : CATALOGUE.filter(e => e.s === 'Department' || ['Servicing', 'Contact and directions'].includes(e.t));
  sel = 0;
  hits.innerHTML = list.map((e, i) => `<a role="option" id="h${i}" aria-selected="${!i}" tabindex="-1" href="${/^http/.test(e.u) ? e.u : root + e.u}"><img class="${e.c ? 'cut' : ''}" src="${root}img/${e.i}.webp" alt=""><span><strong>${text(e.t)}</strong><small>${text(e.s)}</small></span></a>`).join('')
    || `<p class="none">Nothing listed for “${text(has)}”. There's more in the shop than on the site, so ring <a href="tel:+35361397588">061 397 588</a> and ask.</p>`;
  list.length ? q.setAttribute('aria-activedescendant', 'h0') : q.removeAttribute('aria-activedescendant');
  $('[data-count]').textContent = has ? `${list.length} results` : '';
}
q.addEventListener('input', render);
q.addEventListener('keydown', e => {
  const o = $$('[role=option]', hits);
  if (e.key === 'Enter') { e.preventDefault(); o[sel]?.click(); }
  if (!o.length || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
  e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + o.length) % o.length;
  o.forEach((x, i) => x.setAttribute('aria-selected', i === sel)); o[sel].scrollIntoView({ block: 'nearest' }); q.setAttribute('aria-activedescendant', 'h' + sel);
});

// Home: diagonal department slices
const slices = $$('.slice');
const wake = s => slices.forEach(x => x.classList.toggle('on', x === s));
slices.forEach(s => {
  let was = true;
  s.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') wake(s); });
  s.addEventListener('pointerdown', () => { was = s.classList.contains('on'); });
  s.addEventListener('focusin', () => wake(s));
  // First tap opens a slice, the next one follows the link
  s.addEventListener('click', e => { if (!was) { e.preventDefault(); was = true; setTimeout(() => s.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }), 470); } wake(s); });
});

// Home: jobs
const tabs = $$('[role=tab]');
const pickTab = (t, focus) => { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; }); if (focus) t.focus(); };
tabs.forEach((t, i) => {
  t.addEventListener('click', () => pickTab(t));
  t.addEventListener('keydown', e => { const n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (n !== undefined) { e.preventDefault(); pickTab(tabs[(n + tabs.length) % tabs.length], true); } });
});

// Department: filter by brand
const chips = $$('.filter button');
chips.forEach(b => b.addEventListener('click', () => {
  chips.forEach(x => x.setAttribute('aria-pressed', x === b));
  const go = () => $$('.list .tile').forEach(t => { 
    const id = b.dataset.b, at = t.dataset.brands.split(' ').indexOf(id), im = $('img', t), link = $('a', t);
    t.hidden = !!id && at < 0; if (t.hidden) return;
    im.dataset.was ??= im.getAttribute('src'); im.dataset.wasAlt ??= im.alt;
    im.alt = id ? `${b.textContent} ${$('strong', t).textContent.toLowerCase()}` : im.dataset.wasAlt;
    im.src = id ? `${root}img/${t.dataset.photos.split(' ')[at]}.webp` : im.dataset.was;
    link.href = link.getAttribute('href').split('?')[0] + (id ? '?brand=' + id : '');
   });
  !calm && document.startViewTransition ? document.startViewTransition(go) : go();
}));

// Category: swap brand with a diagonal wipe in the maker's paint colour
const stage = $('.stage'), radios = $$('.pick input'), prod = $('.prod');
function showBrand(r, quick) {
  const name = `${r.dataset.name} ${prod.dataset.name}`;
  const old = $$('.shot', stage), img = new Image();
  img.className = 'shot'; img.alt = name.toLowerCase(); img.src = `${root}img/${r.dataset.img}.webp`;
  const show = () => {
    if (!r.checked) return;
    stage.style.setProperty('--paint', r.dataset.paint);
    $('.badge', stage).innerHTML = `<img src="${root}img/brands/${r.value}.webp" alt="${text(r.dataset.name)}">`;
    if (quick || calm) old.forEach(o => o.remove());
    else { img.classList.add('wipe'); stage.classList.remove('sweep'); void stage.offsetWidth; stage.classList.add('sweep'); setTimeout(() => old.forEach(o => o.remove()), 620); }
    stage.prepend(...old.filter(o => o.isConnected), img);
  };
  img.decode().then(show, show);
  $$('[data-ask]').forEach(a => { a.href = `${root}contact.html?about=${encodeURIComponent(name)}`; });
}
radios.forEach(r => r.addEventListener('change', () => { showBrand(r); history.replaceState(null, '', '?brand=' + r.value); }));
const want = radios.find(r => r.value === params.get('brand'));
if (want) { want.checked = true; if (want !== radios[0]) showBrand(want, true); }
// On phones the category list is a strip: bring the current one into view
const side = $('.side'), cur = side && $('[aria-current]', side);
if (cur) side.scrollLeft = cur.offsetLeft - (side.clientWidth - cur.offsetWidth) / 2;

// The photo you tap grows into the next page
document.addEventListener('click', e => { const p = e.target.closest('.tile a')?.querySelector('.pic'); if (p) p.style.viewTransitionName = 'stage'; });
addEventListener('pageshow', () => $$('.tile .pic').forEach(p => { p.style.viewTransitionName = ''; }));

// Contact form writes an email in the visitor's own mail app
const form = $('form[data-mail]');
if (form) {
  if (params.get('about')) form.about.value = params.get('about');
  form.addEventListener('submit', e => {
    e.preventDefault(); const v = Object.fromEntries(new FormData(form));
    location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent(v.about)}&body=${encodeURIComponent(`${v.message}\n\n${v.name}${v.phone ? '\n' + v.phone : ''}`)}`;
    $('.note', form).textContent = `Your email app should have opened. If it didn't, write to ${form.dataset.mail}.`;
  });
}
})();
