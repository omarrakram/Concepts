import { useState, type ReactNode } from 'react';
import { SNAPSHOT, availableSizes, formatEGP, needsSize, priceOf, type Product } from '../data/catalog';
import { LOGO, MEDIA_ON, imgUrl } from '../data/media';

const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export const Icon = {
  search: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" {...P}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5 21 21" />
    </svg>
  ),
  bag: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" {...P}>
      <path d="M5 8h14l-1 13H6L5 8Z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </svg>
  ),
  heart: ({ filled = false }: { filled?: boolean }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" {...P} fill={filled ? 'currentColor' : 'none'}>
      <path d="M12 20s-7.5-4.6-7.5-10.1A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.3C19.5 15.4 12 20 12 20Z" />
    </svg>
  ),
  menu: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" {...P}>
      <path d="M3 8h18M3 16h12" />
    </svg>
  ),
  close: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" {...P}>
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  ),
  arrow: () => (
    <svg className="arrow" width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" {...P}>
      <path d="M1 6h16M12 1l5 5-5 5" />
    </svg>
  ),
  out: () => (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" {...P}>
      <path d="M6 3H3v10h10v-3M9 2h5v5M14 2 7 9" />
    </svg>
  ),
  plus: () => (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" {...P}>
      <path d="M8 2v12M2 8h12" />
    </svg>
  ),
  minus: () => (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" {...P}>
      <path d="M2 8h12" />
    </svg>
  ),
  wave: () => (
    <svg width="40" height="8" viewBox="0 0 40 8" aria-hidden="true" {...P}>
      <path d="M1 4c4.5-4 8.5-4 13 0s8.5 4 13 0 8.5-4 12 0" />
    </svg>
  ),
};

/**
 * Typeset stand-in for the wordmark — used only when KAI-hosted media is switched off
 * (VITE_KAI_MEDIA=off) or the logo fails to load. It is NOT KAI's logo.
 */
export function Wordmark({ className, size = 22 }: { className?: string; size?: number }) {
  return (
    <span className={`wordmark ${className ?? ''}`} style={{ fontSize: size }} role="img" aria-label="KAI" title="Typeset stand-in — not KAI’s logo">
      KAI
    </span>
  );
}

/** KAI's official logo, referenced from KAI's own CDN (never copied into this repository). */
export function Logo({ className, height = 34, tone = 'ink' }: { className?: string; height?: number; tone?: 'ink' | 'light' }) {
  const [failed, setFailed] = useState(false);
  if (!MEDIA_ON || failed) return <Wordmark className={className} size={height * 0.62} />;
  const w = Math.round((height * LOGO.w) / LOGO.h);
  return (
    <img
      className={`logo logo--${tone} ${className ?? ''}`}
      src={imgUrl(LOGO.src, w * 3)}
      width={w}
      height={height}
      alt="KAI Collections"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      data-testid="kai-logo"
    />
  );
}

/** The price KAI lists — for the chosen size when one is given (KAI prices a few sizes differently). */
export function Price({ p, size = 'md', chosen }: { p: Product; size?: 'sm' | 'md' | 'lg'; chosen?: string | null }) {
  const price = priceOf(p, chosen);
  if (price == null)
    return (
      <span className={`price price--${size} muted`} data-testid="price">
        Price on kaicollections.com
      </span>
    );
  const was = p.compareAt != null && p.compareAt > price ? p.compareAt : null;
  return (
    <span className={`price price--${size} num`} data-testid="price">
      {was != null && <s className="muted">{formatEGP(was)}</s>}
      <span>{formatEGP(price)}</span>
      {was != null && <span className="price__off">−{Math.round((1 - price / was) * 100)}%</span>}
    </span>
  );
}

export function StockNote({ p }: { p: Product }) {
  const when = `Availability read from KAI on ${SNAPSHOT.checkedAt}`;
  if (p.stock === 'sold-out')
    return (
      <span className="stock stock--out" title={when}>
        Sold out on KAI
      </span>
    );
  if (p.stock !== 'in-stock') return null;
  const n = availableSizes(p).length;
  return (
    <span className="stock stock--in" title={when}>
      {needsSize(p) ? `${n} of ${p.sizes.length} sizes available` : 'Available'}
    </span>
  );
}

export function Kicker({ n, children, light }: { n?: string; children: ReactNode; light?: boolean }) {
  return (
    <div className={`kicker label ${light ? 'kicker--light' : ''}`}>
      {n && <span className="kicker__n num">{n}</span>}
      <span className="kicker__line" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export function ConceptTag({ children = 'Concept copy' }: { children?: ReactNode }) {
  return <span className="concept-tag label-sm">{children}</span>;
}
