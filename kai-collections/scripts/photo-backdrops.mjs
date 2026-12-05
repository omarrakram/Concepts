/**
 * npm run backdrops [-- --timeout=20000]   (also the last step of `npm run sync`)
 *
 * KAI shoots most pieces 2:3, but photographs its swim shorts, sarongs and scarves as square
 * packshots on a plain backdrop. The concept's stages are 2:3, so a cover crop trims the sides of
 * those packshots. This step reads the top and bottom pixel rows of every square photograph in
 * src/data/catalog.live.json — in Chromium, straight from KAI's CDN; nothing is saved — and, when
 * both rows are one flat colour, records that colour as the image's `bg`. The site then shows the
 * photograph whole, letterboxed in its own backdrop (`.stage--fit`). Square on-model crops (KAI's
 * linen shorts) bleed off the frame, get no `bg`, and keep the cover crop.
 *
 * A photograph that cannot be read (CDN or proxy failure, timeout) is not "not flat": it keeps the
 * `bg` it had. Run on its own, any such failure is reported and nothing is written (exit 1).
 */
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch } from './lib/browser.mjs';
import { readCatalog, writeCatalog } from './lib/catalog-file.mjs';
import { arg } from './lib/server.mjs';

export const isSquare = (im) => !!im.w && !!im.h && Math.abs(im.w / im.h - 1) < 0.05;

/** `{ square, flat }` of a catalog, plus `failed` only when some photographs could not be read. */
export function tally(catalog, failed = 0) {
  const square = catalog.products.flatMap((p) => p.images.filter(isSquare));
  return { square: square.length, flat: square.filter((im) => im.bg).length, ...(failed ? { failed } : {}) };
}

/** Copies `bg` from an earlier catalog onto the same photographs (same CDN file, same ?v= version). */
export function carryBackdrops(catalog, previous) {
  const abs = (cdn, src) => (/^https?:/.test(src) ? src : cdn + src);
  const known = new Map(previous.products.flatMap((p) => p.images.filter((im) => im.bg).map((im) => [abs(previous.cdn, im.src), im.bg])));
  for (const p of catalog.products) for (const im of p.images) if (isSquare(im) && known.has(abs(catalog.cdn, im.src))) im.bg = known.get(abs(catalog.cdn, im.src));
}

/**
 * Sets or clears `bg` on the square photographs of `catalog` (mutates) and returns a summary.
 * Only a photograph that was read and found not flat loses its `bg`; one that failed keeps it.
 */
export async function backdrops(catalog, { timeout = 20000 } = {}) {
  const square = catalog.products.flatMap((p) => p.images.filter(isSquare));
  const url = (src) => {
    const u = /^https?:/.test(src) ? src : catalog.cdn + src;
    return `${u}${u.includes('?') ? '&' : '?'}width=360`;
  };
  const browser = await launch();
  let results;
  try {
    const page = await browser.newPage();
    results = await page.evaluate(
      async ({ urls, timeout }) => {
        const hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
        // a row is flat when every pixel sits within a few levels of its median colour
        const flat = (data, w, y) => {
          const px = [];
          for (let x = 0; x < w; x++) px.push([0, 1, 2].map((k) => data[(y * w + x) * 4 + k]));
          const med = [0, 1, 2].map((k) => px.map((p) => p[k]).sort((a, b) => a - b)[px.length >> 1]);
          return px.every((p) => p.every((v, k) => Math.abs(v - med[k]) <= 6)) ? med : null;
        };
        const read = (u) => {
          const img = new Image();
          let timer;
          const late = new Promise((_, no) => {
            timer = setTimeout(() => {
              img.src = '';
              no(new Error(`no answer within ${timeout / 1000} s`));
            }, timeout);
          });
          const done = (async () => {
            img.crossOrigin = 'anonymous'; // KAI's CDN sends Access-Control-Allow-Origin: *
            img.src = u;
            await img.decode().catch(() => {
              throw new Error('could not be loaded or decoded');
            });
            const c = document.createElement('canvas');
            c.width = img.naturalWidth;
            c.height = img.naturalHeight;
            const g = c.getContext('2d', { willReadFrequently: true });
            g.drawImage(img, 0, 0);
            const { data } = g.getImageData(0, 0, c.width, c.height);
            const top = flat(data, c.width, 1);
            const bottom = flat(data, c.width, c.height - 2);
            if (!top || !bottom || top.some((v, k) => Math.abs(v - bottom[k]) > 6)) return null;
            return hex(top);
          })();
          return Promise.race([done, late]).finally(() => clearTimeout(timer));
        };
        const out = new Array(urls.length).fill(null);
        let next = 0;
        await Promise.all(
          Array.from({ length: 8 }, async () => {
            while (next < urls.length) {
              const i = next++;
              out[i] = await read(urls[i]).then(
                (bg) => ({ bg }),
                (e) => ({ error: e?.message || String(e) }),
              );
            }
          }),
        );
        return out;
      },
      { urls: square.map((im) => url(im.src)), timeout },
    );
  } finally {
    await browser.close();
  }
  const failed = [];
  square.forEach((im, i) => {
    const r = results[i];
    if (r.error) failed.push(`${url(im.src)}: ${r.error}`);
    else if (r.bg) im.bg = r.bg;
    else delete im.bg;
  });
  const summary = tally(catalog, failed.length);
  console.log(`[backdrops] ${summary.flat} of ${summary.square} square photographs sit on a flat backdrop → shown whole`);
  if (failed.length) console.warn(`[backdrops] ⚠ ${failed.length} of ${square.length} could not be read; they keep their previous backdrop:\n  ${failed.join('\n  ')}`);
  return summary;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const catalog = readCatalog();
  const summary = await backdrops(catalog, { timeout: Number(arg('timeout', 20000)) });
  if (summary.failed) {
    console.error(`[backdrops] ${summary.failed} photographs could not be read (above). Nothing written.`);
    process.exit(1);
  }
  catalog.backdrops = summary;
  writeCatalog(catalog);
}
