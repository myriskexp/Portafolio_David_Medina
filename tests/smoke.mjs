// Smoke test: ES/EN, desktop/mobile. Uses the Chrome already installed (no browser download).
// Usage: start the site (npm run dev, or npm run build && npm run preview), then: npm run test:smoke
// Optional: SITE_URL=http://localhost:4321/Portafolio_David_Medina/  CHROME_PATH=...
import { chromium } from 'playwright-core';
import { existsSync, readFileSync } from 'node:fs';

const SITE = (process.env.SITE_URL || 'http://localhost:4321/Portafolio_David_Medina/').replace(/\/?$/, '/');
const CHROME = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean).find((p) => existsSync(p));
if (!CHROME) { console.error('No Chrome/Edge found. Set CHROME_PATH.'); process.exit(2); }

const PAGES = [
  { lang: 'es', path: 'es/', name: 'home ES', other: 'en/' },
  { lang: 'en', path: 'en/', name: 'home EN', other: 'es/' },
  { lang: 'es', path: 'es/sobre-mi/', name: 'about ES', other: 'en/about/' },
  { lang: 'en', path: 'en/about/', name: 'about EN', other: 'es/sobre-mi/' },
  { lang: 'es', path: 'es/portafolio/', name: 'portfolio ES', other: 'en/portfolio/' },
  { lang: 'en', path: 'en/portfolio/', name: 'portfolio EN', other: 'es/portafolio/' },
  { lang: 'es', path: 'es/portafolio/kmeans-candidatos/', name: 'ficha k-means ES' },
  { lang: 'es', path: 'es/portafolio/medicamentos/', name: 'ficha medicamentos ES' },
  { lang: 'en', path: 'en/portfolio/medicamentos/', name: 'ficha medicamentos EN (charts)' },
  { lang: 'es', path: 'es/portafolio/capstone-falcon9/', name: 'ficha SpaceX ES (charts)' },
  { lang: 'en', path: 'en/portfolio/pet-shops/', name: 'ficha pet shops EN (charts)' },
  { lang: 'es', path: 'es/portafolio/estudio-celulares/', name: 'ficha celulares ES' },
  { lang: 'en', path: 'en/portfolio/analisis-competitivo-smartphones/', name: 'ficha competitive EN' },
];
const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 375, height: 812, isMobile: true, hasTouch: true },
];
// Client confidentiality: the terms that must never appear on the public site are NOT stored in this
// public repository. Put them, one per line, in tests/forbidden.local.txt (git-ignored) or in FORBIDDEN_TERMS (comma-separated).
const terms = [
  ...(process.env.FORBIDDEN_TERMS || "").split(","),
  ...(existsSync(new URL("./forbidden.local.txt", import.meta.url)) ? readFileSync(new URL("./forbidden.local.txt", import.meta.url), "utf8").split(/\r?\n/) : []),
].map((t) => t.trim()).filter(Boolean);
const escapeRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const FORBIDDEN = terms.length ? new RegExp(terms.map(escapeRe).join('|'), 'i') : null;
if (!FORBIDDEN) console.log("NOTE  no forbidden terms configured: the client-name check is skipped");

let failures = 0;
const check = (ok, label, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? '  ' + detail : ''}`);
};

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch });
  for (const p of PAGES) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    const tag = `[${vp.name}] ${p.name}`;
    const res = await page.goto(SITE + p.path, { waitUntil: 'networkidle' });
    check(res && res.status() === 200, `${tag}: loads (HTTP 200)`);
    check((await page.locator('h1').count()) === 1, `${tag}: exactly one h1`);
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${tag}: no horizontal overflow`);
    check((await page.getAttribute('html', 'lang')) === p.lang, `${tag}: html lang=${p.lang}`);
    check(((await page.getAttribute('meta[name=description]', 'content')) || '').length > 20, `${tag}: meta description`);
    check((await page.locator('.main-nav a').count()) === 3, `${tag}: menu has 3 items`);
    if (FORBIDDEN) check(!FORBIDDEN.test(await page.content()), `${tag}: no client names in the page`);
    check(errors.length === 0, `${tag}: no console errors`, errors.slice(0, 2).join(' | '));
    if (p.other) {
      const href = await page.locator('.lang a').getAttribute('href');
      check(href && href.endsWith(p.other), `${tag}: language switch goes to ${p.other}`, href || '');
    }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
