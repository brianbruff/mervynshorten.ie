import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { siteUrl, shop, brands, departments, jobs } from './data.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, '../redesign');
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const cats = [];
for (const d of departments) for (const c of d.cats) {
  c.id = slug(c.name); c.dept = d; c.url = `${d.id}/${c.id}.html`; c.img = c.hero || c.brands[0]?.[1] || c.photo; cats.push(c);
}
const byId = Object.fromEntries(cats.map(c => [c.id, c]));
for (const [id, b] of Object.entries(brands)) { b.id = id; b.url = `manufacturers/${id}.html`; b.cats = cats.flatMap(c => c.brands.filter(x => x[0] === id).map(x => ({ c, img: x[1] }))); }
const allBrands = Object.values(brands).sort((a, b) => a.name.localeCompare(b.name));
const icon = {
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.8a12 12 0 0 0 5.700 5.700L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.300"/></svg>',
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>',
};

// Absolute address of a page. The home page is the folder itself, not index.html
const abs = f => siteUrl + (f === 'index.html' ? '' : f);
const ld = x => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`;
const business = {
  '@context': 'https://schema.org', '@type': 'HardwareStore', '@id': siteUrl + '#shop', name: 'Mervyn Shorten', url: siteUrl,
  description: 'Farm machinery, garden equipment, heaters and hardware in Croom, Co. Limerick, with servicing.',
  image: siteUrl + 'img/share.jpg', telephone: shop.tel, email: shop.email, foundingDate: '1979',
  address: { '@type': 'PostalAddress', streetAddress: shop.street, addressLocality: shop.town, addressRegion: shop.county, postalCode: shop.eircode, addressCountry: 'IE' },
  geo: { '@type': 'GeoCoordinates', latitude: shop.lat, longitude: shop.lng }, hasMap: shop.directions,
  openingHoursSpecification: shop.hours.map(([dayOfWeek, opens, closes]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek, opens, closes })),
  sameAs: [shop.facebook, shop.donedeal],
};
business.hasOfferCatalog = { '@type': 'OfferCatalog', name: 'Departments', itemListElement: departments.map(d => ({ '@type': 'OfferCatalog', name: d.name, url: abs(d.id + '.html'), itemListElement: d.cats.map(c => ({ '@type': 'OfferCatalog', name: c.name, url: abs(c.url) })) })) };
const and = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0] || '';
const makes = c => c.brands.map(b => brands[b[0]].name);
// Shown on the contact page, in its structured data and in llms.txt. Only put facts here that the shop has confirmed
const faqs = [
  ['Where is Mervyn Shorten?', `The shop is on ${shop.address}.`],
  ['What are the opening hours?', 'Monday to Friday, 9am to 6pm, and Saturday, 9am to 5pm.'],
  ['What does Mervyn Shorten sell?', `${and(departments.map(d => d.name.toLowerCase()).map((n, i) => i ? n : n[0].toUpperCase() + n.slice(1)))}. The shop has been in Croom since 1979.`],
  ['Which brands are in stock?', `${and(allBrands.map(b => b.name))}.`],
  ['Is servicing available?', 'Yes. There is full after-sales service for all machinery and equipment sold here, including lawnmowers. Ian runs the workshop.'],
  ['Is there pre-owned machinery?', 'Yes. There is a large selection of pre-owned and traded-in stock, listed on DoneDeal as it arrives.'],
  ['How do I get a price?', `Prices are on request. Ring ${shop.phone} or email ${shop.email}.`],
];
const website = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Mervyn Shorten', url: siteUrl };

function page(file, { title, desc, body, cls = '', dept = '', nav = '', trail = [] }) {
  const r = '../'.repeat(file.split('/').length - 1), cur = (a, b) => a === b ? ' aria-current="page"' : '';
  const here_ = u => cur(u, file);
  const img = (n, alt = '', x = '') => `<img src="${r}img/${n}.webp" alt="${esc(alt)}" ${x}>`;
  const html = body({ r, img });
  const call = `<a class="btn" href="tel:${shop.tel}">${icon.phone}<span>${shop.phone}</span></a>`;
  const data = file === 'index.html' ? [website, business] : file === 'contact.html' ? [business, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }] : [];
  if (trail.length) data.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', 'index.html'], ...trail].map(([name, f], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(f) })) });
  const doc = `<!doctype html>
<html lang="en-IE" data-root="${r}">
<head>
<meta charset="utf-8"><meta http-equiv="content-language" content="en-IE"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#9c131f">
<link rel="canonical" href="${abs(file)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Mervyn Shorten"><meta property="og:locale" content="en_IE">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${abs(file)}">
<meta property="og:image" content="${siteUrl}img/share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="The Mervyn Shorten premises in Croom">
<meta name="twitter:card" content="summary_large_image">
${data.map(ld).join('\n')}
<link rel="icon" href="${r}img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,75..125,400..800;1,75..125,600..900&display=swap">
<link rel="stylesheet" href="${r}assets/site.css">
<script src="${r}assets/catalogue.js" defer></script><script src="${r}assets/site.js" defer></script>
</head>
<body class="${cls}">
<a class="skip" href="#main">Skip to content</a>
<header class="head">
  <div class="util"><div class="wrap">
    <p><span class="status" data-status>Mon to Fri 9am to 6pm, Sat 9am to 5pm</span></p>
    <nav aria-label="About the shop"><a href="${shop.donedeal}" rel="noopener" target="_blank">Pre-owned on DoneDeal</a><a href="${r}about.html"${here_('about.html')}>About us</a><a href="${r}contact.html"${here_('contact.html')}>Contact and directions</a></nav>
  </div></div>
  <div class="bar"><div class="wrap">
    <a class="logo" href="${r}index.html" aria-label="Mervyn Shorten, home"><span>Mervyn Shorten</span></a>
    <nav class="main" aria-label="Departments"><ul>
      ${departments.map(d => `<li class="has"><a href="${r}${d.id}.html"${d.id === dept ? ' aria-current="true"' : ''}>${d.name}</a><button aria-expanded="false" aria-controls="m-${d.id}" aria-label="Show ${d.name} menu">${icon.down}</button>
        <div class="mega" id="m-${d.id}"><div class="wrap"><ul class="picks">${d.cats.map(c => `<li><a href="${r}${c.url}"${here_(c.url)}>${img(c.img, photoAlt(c, c.img), `aria-hidden="true" loading="lazy"${c.cut ? ' class="cut"' : ''}`)}<span>${c.name}</span></a></li>`).join('')}</ul>
        <p class="all"><a href="${r}${d.id}.html">See all ${d.name.toLowerCase()}</a></p></div></div></li>`).join('\n      ')}
      <li><a href="${r}brands.html"${nav === 'brands' ? ' aria-current="true"' : ''}>Brands</a></li>
      <li><a href="${r}servicing.html"${here_('servicing.html')}>Servicing</a></li></ul></nav>
    <button class="find" data-search>${icon.search}<span>Search</span></button>${call}
  </div></div>
</header>
<main id="main" tabindex="-1">${html}</main>
<footer class="foot">
  <div class="wrap visit">
    <div><h2>Call in to Croom</h2><p>${shop.address}</p><p><a href="${shop.directions}" rel="noopener" target="_blank">Get directions</a></p></div>
    <div><h2>Opening hours</h2><p>Monday to Friday, 9am to 6pm<br>Saturday, 9am to 5pm</p></div>
    <div><h2>Talk to us</h2><p><a href="tel:${shop.tel}">${shop.phone}</a><br><a href="mailto:${shop.email}">${shop.email}</a><br><a href="${shop.facebook}" rel="noopener" target="_blank">Facebook</a></p></div>
  </div>
  <nav class="wrap dir" aria-label="Everything we stock">
    ${departments.map(d => `<div class="d-${d.id}"><h2><a href="${r}${d.id}.html">${d.name}</a></h2><ul>${d.cats.map(c => `<li><a href="${r}${c.url}">${c.name}</a></li>`).join('')}</ul></div>`).join('')}
    <div><h2>The shop</h2><ul><li><a href="${r}brands.html">Brands</a></li><li><a href="${r}servicing.html">Servicing</a></li><li><a href="${shop.donedeal}" rel="noopener" target="_blank">Pre-owned</a></li><li><a href="${r}about.html">About us</a></li><li><a href="${r}contact.html">Contact</a></li></ul></div>
  </nav>
  <p class="wrap legal">© 2026 Mervyn Shorten, Croom, Co. Limerick. Registered in Ireland No 220541.</p>
</footer>
<nav class="dock" aria-label="Quick actions">
  <button data-browse>${icon.grid}<span>Browse</span></button><button data-search>${icon.search}<span>Search</span></button>
  <a href="tel:${shop.tel}">${icon.phone}<span>Call</span></a><a href="${shop.directions}" rel="noopener" target="_blank">${icon.pin}<span>Directions</span></a>
</nav>
<dialog class="search" aria-label="Search the shop">
  <form method="dialog"><label for="q">${icon.search}<span class="vh">Search</span></label><input id="q" type="text" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Try slurry, lawnmower or Echo" role="combobox" aria-expanded="true" aria-controls="hits" aria-autocomplete="list"><button class="x" aria-label="Close search">${icon.close}</button></form>
  <div id="hits" role="listbox" aria-label="Results"></div><p class="vh" role="status" data-count></p>
</dialog>
<dialog class="browse" aria-label="Browse everything">
  <form method="dialog"><strong>Browse</strong><button class="x" aria-label="Close menu">${icon.close}</button></form>
  ${departments.map((d, i) => `<details name="browse"${(dept || 'farm-machinery') === d.id ? ' open' : ''}><summary>${d.name}${icon.down}</summary><ul class="picks">${d.cats.map(c => `<li><a href="${r}${c.url}"${here_(c.url)}>${img(c.img, photoAlt(c, c.img), `aria-hidden="true" loading="lazy"${c.cut ? ' class="cut"' : ''}`)}<span>${c.name}</span></a></li>`).join('')}</ul><p class="all"><a href="${r}${d.id}.html">See all ${d.name.toLowerCase()}</a></p></details>`).join('')}
  <ul class="more"><li><a href="${r}brands.html">Brands</a></li><li><a href="${r}servicing.html">Servicing</a></li><li><a href="${shop.donedeal}" rel="noopener" target="_blank">Pre-owned on DoneDeal</a></li><li><a href="${r}about.html">About us</a></li><li><a href="${r}contact.html">Contact and directions</a></li></ul>
</dialog>
</body></html>`;
  fs.mkdirSync(path.dirname(path.join(out, file)), { recursive: true }); fs.writeFileSync(path.join(out, file), doc);
  written.push(file);
}
const written = [];
// "Abbey slurry tanks" when the photo is of a known make, otherwise just "Slurry tanks"
const photoAlt = (c, photo) => { const b = c.brands.find(x => x[1] === photo); return b ? `${brands[b[0]].name} ${c.name.toLowerCase()}` : c.name; };
// Names as many categories as fit in the 160 characters a search result shows
const deptDesc = d => {
  const names = d.cats.map(c => c.name), line = n => `${d.name} from Mervyn Shorten, Croom: ${names.slice(0, n).join(', ')}${n < names.length ? ' and more' : ''}.`;
  let n = names.length; while (line(n).length > 160) n--; return line(n);
};
const tile = ({ r, img }, c, photo = c.img, brand = '') => `<li class="tile" data-brands="${c.brands.map(b => b[0]).join(' ')}" data-photos="${c.brands.map(b => b[1]).join(' ')}"><a href="${r}${c.url}${brand ? '?brand=' + brand : ''}"><span class="pic${c.cut ? ' cut' : ''}">${img(photo, photoAlt(c, photo), 'loading="lazy"')}</span><strong>${c.name}</strong>${brand ? '' : `<small>${c.items ? c.items.map(i => i[0]).slice(0, 3).join(', ') : c.brands.map(b => brands[b[0]].name).join(', ')}</small>`}</a></li>`;
const logos = ({ r, img }, list = allBrands) => `<ul class="logos">${list.map(b => `<li style="--paint:${b.paint}"><a href="${r}${b.url}">${img('brands/' + b.id, b.name, 'loading="lazy"')}</a></li>`).join('')}</ul>`;
const crumbs = (r, ...x) => `<nav class="crumbs" aria-label="You are here"><a href="${r}index.html">Home</a>${x.map(([t, u]) => u ? `<a href="${r}${u}">${t}</a>` : `<span aria-current="page">${t}</span>`).join('')}</nav>`;
const ask = (r, what, label = 'Email about this') => `<div class="ask"><a class="btn" href="tel:${shop.tel}">${icon.phone}<span>Call ${shop.phone}</span></a><a class="btn line" data-ask href="${r}contact.html?about=${encodeURIComponent(what)}">${label}</a></div>`;

page('index.html', { title: 'Mervyn Shorten | Farm, garden and hardware in Croom, Co. Limerick', desc: 'Agri machinery, lawncare, heaters and hardware from Mervyn Shorten in Croom, Co. Limerick, V35 NA43.', cls: 'home', body: h => `
<section class="intro"><div class="wrap"><h1>Farm, garden and hardware. Croom, since 1979.</h1>
  <button class="bigfind" data-search>${icon.search}<span>What are you looking for?</span></button></div></section>
<section class="slices" aria-label="Departments">${departments.map((d, i) => `
  <div class="slice${i ? '' : ' on'}" style="--pos:${d.pos}">${h.img(d.wide, d.wideAlt, i ? '' : 'fetchpriority="high"')}<div class="in"><h2><a href="${d.id}.html">${d.name}</a></h2><ul>${d.cats.map(c => `<li><a href="${c.url}">${c.name}</a></li>`).join('')}</ul></div></div>`).join('')}</section>
<p class="greeting" hidden data-xmas><span>A very peaceful and joyous Christmas from all of us, to all of you.</span></p>
<section class="jobs wrap" aria-labelledby="jobs-h"><div class="jobs-l"><h2 id="jobs-h">What needs doing?</h2><p>Pick the job and we'll show you the kit.</p>
  <div role="tablist" aria-label="Jobs">${jobs.map(([n], i) => `<button role="tab" id="t${i}" aria-controls="p${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${n}</button>`).join('')}</div></div>
  <div class="jobs-r">${jobs.map(([n, ids], i) => `<ul class="tiles" role="tabpanel" id="p${i}" aria-labelledby="t${i}"${i ? ' hidden' : ''}>${ids.map(id => tile(h, byId[id])).join('')}</ul>`).join('')}</div></section>
<section class="svc">${h.img('wide-servicing', 'A mechanic fitting a wheel to a lawnmower on a workbench', 'loading="lazy"')}<div class="wrap"><div class="card"><h2>We service what we sell</h2><p>Full after-sales service for all machinery and equipment sold here. Ian runs the workshop.</p><p><a class="btn" href="servicing.html">Book a service</a></p></div></div></section>
<section class="wrap band"><h2>Brands in stock</h2>${logos(h)}</section>
<section class="wrap split"><div>${h.img('donedeal', 'Traded-in machinery parts stacked outside the shop', 'loading="lazy"')}</div><div><h2>Pre-owned and traded in</h2><p>There's a large selection of pre-owned and traded-in stock at very competitive prices. We list it on DoneDeal as it arrives.</p><p><a class="btn" href="${shop.donedeal}" rel="noopener" target="_blank">See our DoneDeal listings</a></p></div></section>
<section class="wrap split flip"><div>${h.img('premises', 'The Mervyn Shorten premises in Croom with a row of fertiliser spreaders outside', 'loading="lazy"')}</div><div><h2>Mervyn's been at this a while</h2><p>He opened in 1979 selling agricultural machinery and lawnmowers, and added the hardware store in 2019. Many of the staff have been with him for years.</p><p><a class="btn line" href="about.html">Meet the team</a></p></div></section>` });

for (const d of departments) {
  const bs = [...new Set(d.cats.flatMap(c => c.brands.map(b => b[0])))].map(b => brands[b]);
  page(`${d.id}.html`, { title: `${d.name} in Croom, Co. Limerick | Mervyn Shorten`, desc: deptDesc(d), dept: d.id, cls: 'dept', trail: [[d.name, `${d.id}.html`]], body: h => `
<section class="banner ${d.bannerFx || ''}">${h.img(d.wide, d.wideAlt, `fetchpriority="high" style="object-position:${d.pos} 60%"`)}<div class="wrap"><div class="plate">${crumbs(h.r, [d.name])}<h1>${d.name}</h1><p>${d.intro}</p></div></div></section>
<section class="wrap list">${bs.length > 2 ? `<div class="filter" role="group" aria-label="Filter by brand"><button aria-pressed="true" data-b="">All brands</button>${bs.map(b => `<button aria-pressed="false" data-b="${b.id}">${b.name}</button>`).join('')}</div>` : ''}
<ul class="tiles">${d.cats.map(c => tile(h, c)).join('')}</ul>
<p class="instore">There's more in the shop than on this page. Ring <a href="tel:${shop.tel}">${shop.phone}</a> and ask.</p></section>` });

  d.cats.forEach((c, i) => {
    const prev = d.cats[i - 1], next = d.cats[i + 1];
    const same = [...new Set(jobs.filter(j => j[1].includes(c.id)).flatMap(j => j[1]))].filter(x => x !== c.id).slice(0, 4).map(x => byId[x]);
    const first = c.brands[0] && brands[c.brands[0][0]];
    page(c.url, { title: `${c.name} in Croom, Co. Limerick | Mervyn Shorten`, desc: `${c.name} from Mervyn Shorten, Croom. ${c.for}${c.brands.length ? ` Brands: ${makes(c).join(', ')}.` : ''} Ring ${shop.phone}.`, dept: d.id, cls: 'cat', trail: [[d.name, `${d.id}.html`], [c.name, c.url]], body: h => `
<div class="wrap">${crumbs(h.r, [d.name, d.id + '.html'], [c.name])}</div>
<div class="wrap cols"><nav class="side" aria-label="${d.name}"><ul>${d.cats.map(x => `<li><a href="${h.r}${x.url}"${x === c ? ' aria-current="page"' : ''}>${x.name}</a></li>`).join('')}</ul></nav>
<article class="prod" data-name="${esc(c.name)}">
  ${c.items ? `<div class="info wide"><h1>${c.name}</h1><p class="lead">${c.for}</p></div><ul class="items">${c.items.map(([n, p]) => `<li><span class="pic cut">${h.img(p, n)}</span><strong>${n}</strong></li>`).join('')}</ul><div class="info wide"><p>This is a small selection. Call in to see the full range, or ring to check what's on the shelf.</p>${ask(h.r, c.name)}</div>` : `
  <div class="stage${c.cut ? ' cut' : ''}" style="--paint:${first ? first.paint : '#9c131f'}">${h.img(c.brands[0]?.[1] || c.photo, `${first ? first.name + ' ' : ''}${c.name.toLowerCase()}`, 'class="shot" fetchpriority="high"')}<span class="badge">${first ? h.img('brands/' + first.id, first.name) : ''}</span></div>
  <div class="info"><h1>${c.name}</h1><p class="lead">${c.for}</p>
  ${c.brands.length > 1 ? `<fieldset class="pick"><legend>${c.brands.length} brands in stock. Pick one to see it.</legend>${c.brands.map(([b, p], k) => `<label style="--paint:${brands[b].paint}"><input type="radio" name="brand" value="${b}" data-name="${brands[b].name}" data-img="${p}" data-paint="${brands[b].paint}"${k ? '' : ' checked'}><span>${h.img('brands/' + b, brands[b].name)}</span></label>`).join('')}</fieldset><p>We stock ${and(c.brands.map(([b]) => `<a href="${h.r}${brands[b].url}">${brands[b].name}</a>`))} ${c.name.toLowerCase()}.</p>` : first ? `<p>We stock <a href="${h.r}${first.url}">${first.name}</a>.</p>` : ''}
  <p>New stock arrives weekly. Prices are on request, so ring for today's.</p>${ask(h.r, c.name)}</div>`}
  ${same.length ? `<section class="same"><h2>For the same job</h2><ul class="tiles">${same.map(x => tile(h, x)).join('')}</ul></section>` : ''}
  <nav class="pn" aria-label="More ${d.name.toLowerCase()}">${prev ? `<a rel="prev" href="${h.r}${prev.url}"><small>Previous</small>${prev.name}</a>` : '<span></span>'}${next ? `<a rel="next" href="${h.r}${next.url}"><small>Next</small>${next.name}</a>` : ''}</nav>
</article></div>` });
  });
}

page('brands.html', { title: 'Brands in stock | Mervyn Shorten', desc: 'Every manufacturer stocked by Mervyn Shorten in Croom.', nav: 'brands', trail: [['Brands', 'brands.html']], body: h => `<div class="wrap">${crumbs(h.r, ['Brands'])}<h1 class="h">Brands in stock</h1></div><section class="wrap brandlist">${allBrands.map(b => `<a href="${b.url}" style="--paint:${b.paint}">${h.img('brands/' + b.id, b.name)}<span>${b.cats.map(x => x.c.name).join(', ')}</span></a>`).join('')}</section>` });
for (const b of allBrands) page(b.url, { title: `${b.name} | Mervyn Shorten, Croom`, desc: `${b.name} ${b.cats.map(x => x.c.name).join(', ')} from Mervyn Shorten, Croom.`, nav: 'brands', cls: 'brand', trail: [['Brands', 'brands.html'], [b.name, b.url]], body: h => `
<section class="maker" style="--paint:${b.paint}"><div class="wrap"><div class="plate">${crumbs(h.r, ['Brands', 'brands.html'], [b.name])}<h1>${h.img('brands/' + b.id, b.name)}</h1><p>Ring <a href="tel:${shop.tel}">${shop.phone}</a> about the full ${b.name} range.</p></div></div></section>
<section class="wrap list"><ul class="tiles">${b.cats.map(x => tile(h, x.c, x.img, b.id)).join('')}</ul></section>
<section class="wrap band"><h2>Other brands</h2>${logos(h, allBrands.filter(x => x !== b))}</section>` });

const person = (h, f, n, role) => `<li>${h.img('team-' + f, n)}<strong>${n}</strong><small>${role}</small></li>`;
page('about.html', { title: 'About us | Mervyn Shorten, Croom', desc: 'Mervyn Shorten has sold machinery in Croom, Co. Limerick since 1979.', body: h => `
<section class="banner tall">${h.img('premises', 'The Mervyn Shorten premises in Croom', 'fetchpriority="high"')}<div class="wrap"><div class="plate">${crumbs(h.r, ['About us'])}<h1>In Croom since 1979</h1></div></div></section>
<section class="wrap story"><div><p class="lead">Mervyn Shorten opened in 1979 selling agricultural machinery and lawnmowers.</p>
<p>A few years later he added home heating oil. Over the years he has adapted to what customers needed, adding car sales and, in 2019, a hardware store.</p>
<p>The staff are excellent and loyal, and many have been with Mervyn for years. He prides himself on customer care and after-sales service, and the support of loyal customers is very much appreciated by all the team.</p>
<p>Mervyn and his wife Patricia would like to thank all their customers for their continued support, and look forward to many more years serving the people of Croom and surrounding areas.</p></div>${h.img('mervyn-counter', 'Mervyn at the shop counter', 'loading="lazy"')}</section>
<section class="wrap band"><h2>Who you'll be talking to</h2><ul class="team">${person(h, 'mervyn', 'Mervyn', 'Owner')}${person(h, 'manager', 'Gary', 'Store manager')}${person(h, 'workshop', 'Ian', 'Workshop manager')}</ul></section>` });
page('servicing.html', { title: 'Lawnmower and machinery servicing | Mervyn Shorten, Croom', desc: 'After-sales service and full servicing for all machinery and equipment sold by Mervyn Shorten.', body: h => `
<section class="banner tall">${h.img('wide-servicing', 'A mechanic fitting a wheel to a lawnmower on a workbench', 'fetchpriority="high" style="object-position:60% 50%"')}<div class="wrap"><div class="plate">${crumbs(h.r, ['Servicing'])}<h1>Lawnmower and machinery servicing</h1><p>Full after-sales service for all machinery and equipment sold here.</p></div></div></section>
<section class="wrap ian">${h.img('team-workshop', 'Ian')}<div><h2>Ring Ian in the workshop</h2><p>Talk through what needs doing, or book it in.</p>${ask(h.r, 'Book a service', 'Email the workshop')}</div></section>` });
page('contact.html', { title: 'Contact and directions | Mervyn Shorten, Croom', desc: `${shop.address}. Phone ${shop.phone}.`, body: h => `
<div class="wrap">${crumbs(h.r, ['Contact and directions'])}<h1 class="h">Contact and directions</h1></div>
<section class="wrap contact"><div><a class="bigtel" href="tel:${shop.tel}">${shop.phone}</a><p class="status" data-status></p><p>${shop.address}<br>Monday to Friday, 9am to 6pm<br>Saturday, 9am to 5pm</p><p><a class="btn" href="${shop.directions}" rel="noopener" target="_blank">${icon.pin}<span>Get directions</span></a></p>
<iframe title="Map showing the shop on Church Road, Croom" loading="lazy" src="${esc(shop.map)}"></iframe></div>
<form data-mail="${shop.email}"><h2>Send an email</h2><label>Your name<input name="name" autocomplete="name" required></label><label>Phone number <small>if you'd like a call back</small><input name="phone" type="tel" autocomplete="tel"></label><label>What's it about?<input name="about" required></label><label>Message<textarea name="message" rows="6" required></textarea></label><button class="btn">Open in your email app</button><p class="note" role="status">This writes the email for you. Nothing is sent until you press send.</p></form></section>
<section class="wrap faq"><h2>Common questions</h2><dl>${faqs.map(([q, a]) => `<div><dt>${q}</dt><dd>${esc(a)}</dd></div>`).join('')}</dl></section>` });

const idx = [
  ...cats.map(c => ({ t: c.name, s: c.dept.name, u: c.url, i: c.img, c: c.cut, k: `${c.words} ${c.for} ${c.dept.name} ${c.brands.map(b => brands[b[0]].name).join(' ')}`, w: 3 })),
  ...cats.flatMap(c => c.brands.length > 1 ? c.brands.map(([b, p]) => ({ t: `${brands[b].name} ${c.name}`, s: c.dept.name, u: `${c.url}?brand=${b}`, i: p, c: c.cut, k: c.words, w: 1 })) : []),
  ...cats.flatMap(c => (c.items || []).map(([n, p]) => ({ t: n, s: `Hardware, ${c.name}`, u: c.url, i: p, c: 1, k: c.words, w: 2 }))),
  ...allBrands.map(b => ({ t: b.name, s: `Brand: ${b.cats.map(x => x.c.name).join(', ')}`, u: b.url, i: 'brands/' + b.id, c: 1, k: 'brand', w: 3 })),
  ...departments.map(d => ({ t: `All ${d.name.toLowerCase()}`, s: 'Department', u: d.id + '.html', i: d.wide, k: '', w: 2 })),
  { t: 'Servicing', s: 'Book a repair or service', u: 'servicing.html', i: 'wide-servicing', k: 'repair fix workshop ian parts maintenance', w: 2 },
  { t: 'Contact and directions', s: shop.address, u: 'contact.html', i: 'premises', k: 'phone email address map hours open opening times where', w: 2 },
  { t: 'About us', s: 'In Croom since 1979', u: 'about.html', i: 'premises', k: 'team mervyn gary ian history staff', w: 2 },
  { t: 'Pre-owned on DoneDeal', s: 'Used and traded-in stock', u: shop.donedeal, i: 'donedeal', k: 'used second hand secondhand trade', w: 2 },
];
const seen = new Set(), uniq = idx.filter(e => !seen.has(e.t + e.u) && seen.add(e.t + e.u));
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });
fs.writeFileSync(path.join(out, 'assets/catalogue.js'), 'window.CATALOGUE=' + JSON.stringify(uniq) + ';');
for (const f of ['site.css', 'site.js']) fs.copyFileSync(path.join(here, 'assets', f), path.join(out, 'assets', f));
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${written.map(f => `  <url><loc>${abs(f)}</loc></url>`).join('\n')}
</urlset>
`);
// A plain-text summary for AI assistants, see llmstxt.org
fs.writeFileSync(path.join(out, 'llms.txt'), `# Mervyn Shorten

> Farm machinery, garden equipment, heaters and hardware shop in Croom, Co. Limerick, Ireland. Open since 1979.

- Address: ${shop.address}
- Phone: ${shop.phone} (${shop.tel})
- Email: ${shop.email}
- Opening hours: Monday to Friday 9am to 6pm, Saturday 9am to 5pm

## Common questions

${faqs.map(([q, a]) => `**${q}** ${a}`).join('\n\n')}

${departments.map(d => `## ${d.name}\n\n${d.cats.map(c => `- [${c.name}](${abs(c.url)}): ${c.for}${c.brands.length ? ` Brands: ${makes(c).join(', ')}.` : ''}`).join('\n')}`).join('\n\n')}

## Brands

${allBrands.map(b => `- [${b.name}](${abs(b.url)}): ${b.cats.map(x => x.c.name).join(', ')}`).join('\n')}

## The shop

- [Servicing](${abs('servicing.html')}): Lawnmower and machinery servicing
- [About us](${abs('about.html')}): History and team
- [Contact and directions](${abs('contact.html')}): Map, phone, email and opening hours
- [Pre-owned stock](${shop.donedeal}): Used and traded-in machinery on DoneDeal
`);
// Crawlers only read robots.txt at the root of a domain, so it is only written once the site has its own
if (new URL(siteUrl).pathname === '/') fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`);
console.log(written.length + ' pages, ' + uniq.length + ' search entries');
