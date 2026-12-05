/**
 * npm run capture:before [-- --origin=https://kaicollections.com] [-- --currency=EGP|auto]
 *
 * Films the CURRENT kaicollections.com for the BEFORE section — homepage, a
 * collection and a product page — exactly as a visitor sees it today:
 *
 *   phone   432 CSS px wide × 2.5 (the film's 1080 px), one tall capture per page → public/film/before/
 *   desktop 1440×900 CSS px, first screen + long page       → output/before/        (review / handoff)
 *
 * Prices: KAI's currency-converter widget (BUCKS) converts prices by the visitor's IP location,
 * so from a machine abroad the site shows USD. KAI is an Egyptian label selling in EGP, so by
 * default the script does what a visitor in Egypt would do and picks "Egyptian Pound (EGP)" in
 * KAI's own currency selector (--currency=auto leaves the widget's choice alone). The choice is
 * recorded in research/before-capture.json.
 *
 * Pop-ups are dismissed; nothing is restyled. The captures are third-party UI
 * and KAI photography, so both folders are git-ignored and stay on the machine
 * that renders the film. A text record (URLs, times, viewports, titles, HTTP
 * status — no images) is written to research/before-capture.json.
 *
 * Every page must load and answer HTTP 200. Each pass shoots into .cache/before/<pass>
 * (git-ignored) and replaces its published folder only when all of its pages succeeded,
 * so a failed run never leaves a 404 page, a blank page or a half-replaced set behind.
 * A failed desktop pass (review only) keeps the phone captures; the run then exits 1.
 *
 * When the site is unreachable this script exits 2 and the film falls back to
 * its plainly labelled text view.
 */
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { launch } from './lib/browser.mjs';
import { ROOT, arg } from './lib/server.mjs';

const ORIGIN = String(arg('origin', 'https://kaicollections.com')).replace(/\/$/, '');
const FILM = resolve(ROOT, 'public/film/before');
const DESK = resolve(ROOT, 'output/before');
const CURRENCY = String(arg('currency', 'EGP')).toUpperCase();
const STAGE = resolve(ROOT, '.cache/before');
const RECORD = resolve(ROOT, 'research/before-capture.json');
const W = 432;
const H = 768;
const PAGES = [
  { key: 'home', path: '/', screens: 3 },
  { key: 'collection', path: '/collections/ss26-mens-swimwear', screens: 2 },
  { key: 'product', path: '/products/festival-del-mare-swim-shorts', screens: 2 },
];

const browser = await launch();
const probe = await browser.newPage();
try {
  const r = await probe.goto(ORIGIN + '/', { waitUntil: 'domcontentloaded', timeout: 45000 });
  if (!r || !r.ok()) throw new Error(`HTTP ${r?.status()}`);
} catch (e) {
  console.error(`[before] ${ORIGIN} is not reachable from here (${e.message}). The film will use its text-view fallback.`);
  await browser.close();
  process.exit(2);
}
await probe.close();

/** KAI's page itself, or an error: a failed navigation or a non-200 answer is never filmed as the live site */
async function load(page, url) {
  const res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  if (!res) throw new Error(`${url}: no response`);
  if (res.status() !== 200) throw new Error(`${url}: HTTP ${res.status()}`);
  return res;
}

/**
 * Picks CURRENCY in KAI's own currency selector, as a visitor would (the widget otherwise converts by
 * IP location). The widget keeps the choice for the following pages; a page already showing it is left
 * alone. Throws when the selector or the currency cannot be found, so prices are never filmed by accident.
 */
async function currency(page) {
  if (CURRENCY === 'AUTO') return 'auto (widget default by IP location)';
  const selector = page.locator('.buckscc-select-styled').first();
  await selector.waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});
  if (!(await selector.isVisible().catch(() => false))) return 'shop currency (no converter widget shown)';
  if ((await selector.innerText()).trim() !== CURRENCY) {
    await selector.click();
    await page.getByText(new RegExp(`\\(${CURRENCY}\\)`)).locator('visible=true').first().click({ timeout: 5000 });
    await page.waitForTimeout(1500);
  }
  const shown = (await selector.innerText()).trim();
  if (shown !== CURRENCY) throw new Error(`currency selector shows ${shown}, not ${CURRENCY}`);
  await page.keyboard.press('Escape').catch(() => {});
  return `${CURRENCY}, chosen in KAI's currency selector`;
}

async function dismiss(page) {
  await page.keyboard.press('Escape').catch(() => {});
  for (const sel of ['[aria-label*="close" i]:visible', 'button:has-text("Close")', 'button:has-text("No thanks")', '.klaviyo-close-form', '[class*="popup"] [class*="close"]', 'button:has-text("Accept")']) {
    const el = page.locator(sel).first();
    if (await el.isVisible().catch(() => false)) await el.click({ timeout: 1500 }).catch(() => {});
  }
}

/** wait until every image currently on screen has decoded (KAI's lazy images load as the page scrolls) */
async function settle(page) {
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await page
    .evaluate(() =>
      Promise.all(
        [...document.images]
          .filter((i) => {
            const r = i.getBoundingClientRect();
            return r.bottom > 0 && r.top < innerHeight && r.width > 0;
          })
          .map((i) => (i.complete ? i.decode().catch(() => {}) : new Promise((r) => (i.addEventListener('load', r, { once: true }), setTimeout(r, 8000))))),
      ),
    )
    .catch(() => {});
  await page.waitForTimeout(600);
}

/** Shoots one pass into its staging folder; resolves to its record, or null when any page failed. */
async function pass(name, shoot) {
  const dir = resolve(STAGE, name);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  try {
    return { dir, ...(await shoot(dir)) };
  } catch (e) {
    console.error(`[before] ✗ ${name} pass failed, its previous captures are kept: ${e.message}`);
    rmSync(dir, { recursive: true, force: true });
    return null;
  }
}
/** replaces a published folder with a finished staging folder */
function publish(from, to) {
  rmSync(to, { recursive: true, force: true });
  mkdirSync(resolve(to, '..'), { recursive: true });
  renameSync(from, to);
}

const capturedAt = new Date().toISOString();

// ---- phone: the film's BEFORE plates ----
const phone = await pass('phone', async (dir) => {
  const film = { origin: ORIGIN, capturedAt, w: W, h: H, dpr: 2.5, pages: {} };
  const record = {};
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2.5, isMobile: true, hasTouch: true, locale: 'en-US' });
  const page = await ctx.newPage();
  for (const p of PAGES) {
    const res = await load(page, ORIGIN + p.path);
    await page.waitForTimeout(2500);
    await dismiss(page);
    const prices = await currency(page);
    // scroll through so KAI's lazy images load, then one tall capture: the sticky header appears once,
    // at the top, exactly as it sits on the phone (stacked screen captures would repeat it mid-scroll)
    for (let i = 0; i < p.screens; i++) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), i * H);
      await settle(page);
      await dismiss(page);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await settle(page);
    const file = `${p.key}.jpg`;
    const height = Math.min(p.screens * H, await page.evaluate(() => document.documentElement.scrollHeight));
    await page.screenshot({ path: resolve(dir, file), type: 'jpeg', quality: 88, fullPage: true, clip: { x: 0, y: 0, width: W, height } });
    const shots = [`/film/before/${file}`];
    console.log('[before] phone', file, height + 'px');
    film.pages[p.key] = { url: ORIGIN + p.path, shots, height };
    record[p.key] = { url: ORIGIN + p.path, status: res.status(), title: await page.title(), viewport: `${W}×${H} @2.5`, prices, files: shots.map((s) => s.split('/').pop()) };
  }
  await ctx.close();
  return { film, record };
});
if (phone) {
  publish(phone.dir, FILM);
  writeFileSync(resolve(FILM, '.gitkeep'), '');
  writeFileSync(resolve(FILM, 'manifest.json'), JSON.stringify(phone.film, null, 2));
}

// ---- desktop: first screen + long page (Chromium caps one screenshot at 16,384 px) ----
const desktop = await pass('desktop', async (dir) => {
  const record = {};
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'en-US' });
  const page = await ctx.newPage();
  for (const p of PAGES) {
    const res = await load(page, ORIGIN + p.path);
    await page.waitForTimeout(2500);
    await dismiss(page);
    const prices = await currency(page);
    await settle(page);
    await page.screenshot({ path: resolve(dir, `desktop-${p.key}.jpg`), type: 'jpeg', quality: 86 });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 800) {
      await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y);
      await page.waitForTimeout(250);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await settle(page);
    const clip = Math.min(height, 16000);
    await page.screenshot({ path: resolve(dir, `desktop-${p.key}-long.jpg`), type: 'jpeg', quality: 80, fullPage: true, clip: { x: 0, y: 0, width: 1440, height: clip } });
    record[p.key] = {
      url: ORIGIN + p.path,
      status: res.status(),
      title: await page.title(),
      viewport: '1440×900 @1',
      prices,
      pageHeight: height,
      files: [`desktop-${p.key}.jpg`, `desktop-${p.key}-long.jpg`],
    };
    console.log('[before] desktop', p.key, height + 'px');
  }
  await ctx.close();
  return { record };
});
if (desktop) publish(desktop.dir, DESK);
await browser.close();

// the text record: passes that succeeded now, the other pass as it was last captured
if (phone || desktop) {
  const prev = existsSync(RECORD) ? JSON.parse(readFileSync(RECORD, 'utf8')) : {};
  const record = {
    origin: ORIGIN,
    capturedAt: phone ? capturedAt : prev.capturedAt ?? null,
    desktopCapturedAt: desktop ? capturedAt : prev.desktopCapturedAt ?? prev.capturedAt ?? null,
    note: 'Live captures of kaicollections.com. Images are kept local (git-ignored); this file records what was captured.',
    phone: phone ? phone.record : prev.phone ?? {},
    desktop: desktop ? desktop.record : prev.desktop ?? {},
  };
  writeFileSync(RECORD, JSON.stringify(record, null, 2) + '\n');
}
if (!phone || !desktop) {
  console.error(`[before] ✗ ${[!phone && 'phone', !desktop && 'desktop'].filter(Boolean).join(' and ')} pass failed (above); ${phone ? 'the phone captures were published' : 'the film keeps its previous BEFORE captures'}.`);
  process.exit(1);
}
console.log('[before] ✓ live captures →', FILM, 'and', DESK, '· record → research/before-capture.json');
