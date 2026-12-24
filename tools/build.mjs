// Generates the static pages of grovix.co.in into the repository root. No dependencies.
//   node tools/build.mjs
// The generated HTML is committed, so the host needs no build step.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from './pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const site = {
  url: 'https://www.grovix.co.in',
  name: 'Grovix Ventures',
  legal: 'Grovix Ventures Private Limited',
  email: 'ebooks.grovix@gmail.com',
  productSupport: 'support@getaihive.in',
  address: ['32 Chowringhee Road, Park Street (Russel Street)', 'Kolkata, West Bengal 700071', 'India'],
  ebooks: 'https://ebooks.grovix.co.in',
  aihive: 'https://getaihive.in/',
};
const V = Date.now().toString(36);

export const MARK = `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 3.5 28.5 10 16 16.5 3.5 10Z" fill="#8066FF"/><path d="M3.5 16 16 22.5 28.5 16M3.5 22 16 28.5 28.5 22" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const ARR = `<span class="arr" aria-hidden="true">→</span>`;

// The motif as a static drawing: the same stack of plates as the hero, frozen.
export function strataSvg(n = 18, seed = 0) {
  const P = 40, S = 150, H = 380, cx = 260, cy = 250, tilt = 0.5, ct = Math.cos(tilt), st = Math.sin(tilt), D = S * 7;
  let out = '';
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const prof = 0.42 + 0.58 * Math.pow(Math.sin(Math.PI * (0.08 + u * 0.84)), 0.7) * (0.84 + 0.16 * Math.sin(u * 7 + seed));
    const sc = S * prof, phi = seed + u * 2.1, cp = Math.cos(phi), sp = Math.sin(phi), y3 = (0.5 - u) * H;
    let d = '';
    for (let k = 0; k < P; k++) {
      const a = (k / P) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      const ux = Math.sign(c) * Math.sqrt(Math.abs(c)), uz = Math.sign(s) * Math.sqrt(Math.abs(s));
      const x = (ux * cp - uz * sp) * sc, z = (ux * sp + uz * cp) * sc;
      const y = y3 * ct - z * st, f = D / (D + y3 * st + z * ct);
      d += `${k ? 'L' : 'M'}${(cx + x * f).toFixed(1)} ${(cy + y * f).toFixed(1)}`;
    }
    const hot = i === Math.round(n * 0.62);
    out += `<path d="${d}Z" fill="#0c0d10" stroke="${hot ? '#8066FF' : '#F5F5F7'}" stroke-opacity="${hot ? 1 : (0.12 + 0.2 * u).toFixed(2)}" stroke-width="${hot ? 1.6 : 1}"/>`;
  }
  return `<svg class="phero-strata" viewBox="0 0 520 500" fill="none" aria-hidden="true">${out}</svg>`;
}

const NAV = [['/products/', 'Products'], ['/technology/', 'Technology'], ['/about/', 'Company'], ['/contact/', 'Contact']];

function layout(p) {
  const canonical = site.url + p.path;
  const ld = [{
    '@context': 'https://schema.org', '@type': 'Organization', name: site.name, legalName: site.legal, url: site.url + '/', email: site.email,
    logo: site.url + '/assets/og.png',
    address: { '@type': 'PostalAddress', streetAddress: site.address[0], addressLocality: 'Kolkata', addressRegion: 'West Bengal', postalCode: '700071', addressCountry: 'IN' },
    brand: [{ '@type': 'Brand', name: 'Cinemity' }, { '@type': 'Brand', name: 'AIHive' }, { '@type': 'Brand', name: 'Grovix Ebooks' }],
  }, ...(p.jsonld || [])];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.description}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#08090B">
<meta property="og:site_name" content="Grovix Ventures">
<meta property="og:type" content="website">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/assets/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${V}">
${ld.map(o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body class="${p.bodyClass || ''}">
<a class="skip" href="#main">Skip to content</a>
<header class="nav">
  <div class="wrap nav-in">
    <a class="brand" href="/" aria-label="Grovix Ventures, home">${MARK}<span>Grovix</span></a>
    <nav class="nav-links" aria-label="Primary">
      ${NAV.map(([h, t]) => `<a href="${h}"${p.path.startsWith(h) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
    </nav>
    <a class="btn btn-primary btn-sm nav-cta" href="/products/cinemity/">Explore Cinemity</a>
    <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span></button>
  </div>
</header>
<div class="mobile-menu" id="mobileMenu">
  <nav aria-label="Mobile">
    <a class="big" href="/products/">Products <span>01</span></a>
    <a class="big" href="/products/cinemity/">Cinemity <span>02</span></a>
    <a class="big" href="/technology/">Technology <span>03</span></a>
    <a class="big" href="/about/">Company <span>04</span></a>
    <a class="big" href="/contact/">Contact <span>05</span></a>
  </nav>
  <div class="foot"><span>${site.legal}</span><span>Kolkata, India</span><a href="mailto:${site.email}">${site.email}</a></div>
</div>
<main id="main">
${p.body}
</main>
<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <div>
        <a class="brand" href="/">${MARK}<span>Grovix</span></a>
        <p class="co">${site.legal}</p>
        <address>${site.address.join('<br>')}</address>
        <address><a href="mailto:${site.email}">${site.email}</a></address>
      </div>
      <div>
        <h4>Products</h4>
        <ul>
          <li><a href="/products/cinemity/">Cinemity</a></li>
          <li><a href="/products/#aihive">AIHive</a></li>
          <li><a href="/products/#ebooks">Grovix Ebooks</a></li>
          <li><a href="/products/#licensing">Licensed content</a></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="/about/">About Grovix</a></li>
          <li><a href="/technology/">Technology</a></li>
          <li><a href="/contact/">Contact</a></li>
          <li><a href="https://cinemity.ai/">cinemity.ai ↗</a></li>
          <li><a href="${site.ebooks}">ebooks.grovix.co.in ↗</a></li>
        </ul>
      </div>
      <div>
        <h4>Legal</h4>
        <ul>
          <li><a href="/privacy-policy/">Privacy policy</a></li>
          <li><a href="/terms-and-conditions/">Terms and conditions</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-word" aria-hidden="true">Grovix</div>
    <div class="footer-bottom">
      <span>© <span id="year">2026</span> ${site.legal}. All rights reserved.</span>
      <span>Cinemity, AIHive and Grovix Ebooks are products of ${site.legal}.</span>
    </div>
  </div>
</footer>
<script src="/assets/site.js?v=${V}" defer></script>
</body>
</html>
`;
}

const write = (rel, content) => { const f = join(ROOT, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, content); };
const all = pages({ site, MARK, ARR, strataSvg });
for (const p of all) write(p.path === '/' ? 'index.html' : p.path.slice(1) + 'index.html', layout(p));
write('404.html', layout({ path: '/404/', title: 'Page not found · Grovix Ventures', description: 'This page does not exist.', body: `<section class="phero"><div class="wrap">${strataSvg(16, 2)}<span class="label">404</span><h1 class="h1">This page has not <em class="s">taken shape.</em></h1><p class="lede">The address may have changed when we rebuilt the site.</p><div class="btn-row" style="margin-top:32px"><a class="btn btn-primary" href="/">Go to the home page ${ARR}</a><a class="link" href="/products/">See our products</a></div></div></section>` }));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map(p => `<url><loc>${site.url}${p.path}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
write('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="7" fill="#08090B"/><g transform="translate(4 4) scale(.75)" color="#F5F5F7">${MARK.replace(/<\/?svg[^>]*>/g, '')}</g></svg>`);
console.log(`Built ${all.length} pages`);
