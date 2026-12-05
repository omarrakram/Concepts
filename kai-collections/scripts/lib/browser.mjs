// Shared Chromium launcher. Prefers Playwright's managed browser; falls back to a preinstalled one.
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
export const { chromium } = require('@playwright/test');

/**
 * Chromium does not read HTTPS_PROXY by itself. When the machine routes egress through a proxy,
 * hand it over explicitly (local preview servers bypass it) so KAI's storefront and CDN load.
 * Chromium ignores credentials inside the proxy URL, so they are passed to Playwright separately.
 */
export const proxy = () => {
  const raw = process.env.HTTPS_PROXY || process.env.https_proxy;
  if (!raw) return undefined;
  // Playwright otherwise forces loopback through the proxy too; the local preview server must stay direct
  process.env.PLAYWRIGHT_DISABLE_FORCED_CHROMIUM_PROXIED_LOOPBACK = '1';
  const u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `http://${raw}`);
  const port = u.port || { 'http:': '80', 'https:': '443', 'socks5:': '1080', 'socks4:': '1080' }[u.protocol] || '80';
  return {
    server: `${u.protocol}//${u.hostname}:${port}`,
    ...(u.username ? { username: decodeURIComponent(u.username) } : {}),
    ...(u.password ? { password: decodeURIComponent(u.password) } : {}),
    bypass: '127.0.0.1,localhost,::1',
  };
};

/** CHROMIUM_PATH when set, else Playwright's own Chromium when it is installed, else the machine's preinstalled one. */
export function chromiumPath() {
  if (process.env.CHROMIUM_PATH && existsSync(process.env.CHROMIUM_PATH)) return process.env.CHROMIUM_PATH;
  try {
    if (existsSync(chromium.executablePath())) return undefined; // Playwright's default
  } catch {}
  return existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined;
}

export async function launch() {
  return chromium.launch({
    proxy: proxy(),
    executablePath: chromiumPath(),
    // WebGL must work headless: SwiftShader is the portable software path.
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', '--force-color-profile=srgb'],
  });
}

/**
 * Photographs that failed on the network. The site swaps a failed <img> for a sketch, so the DOM alone
 * can't tell. Aborted requests (a navigation, a lazy image scrolled away) are not failures; a 3xx is
 * followed and its target reports its own status.
 */
export function watchImages(page) {
  const failed = [];
  page.on('requestfailed', (req) => {
    const why = req.failure()?.errorText ?? 'failed';
    if (req.resourceType() === 'image' && !/ABORTED/i.test(why)) failed.push(`${req.url()} (${why})`);
  });
  page.on('response', (res) => {
    const s = res.status();
    if (res.request().resourceType() === 'image' && (s < 200 || s >= 400)) failed.push(`${res.url()} (HTTP ${s})`);
  });
  return failed;
}

/** CSS injected into captures of the finished site: disables reveal choreography so every element is in its final state. */
export const SETTLE_CSS = `
  .rv{opacity:1!important;transform:none!important;transition:none!important}
  .mask-up>span{transform:none!important;transition:none!important}
  *,*::before,*::after{animation-delay:0s!important;animation-duration:0s!important;caret-color:transparent!important}
  .hero__scroll-line::after{display:none!important}
`;
export const HIDE_NAV_CSS = `.nav{display:none!important}`;
