import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { ProductCard } from '../components/ProductCard';
import { Photo } from '../components/Photo';
import { SketchStage } from '../components/ProductMedia';
import { Kicker } from '../components/ui';
import { BY_SLUG } from '../data/catalog';
import { imgUrl } from '../data/media';
import { MATERIALS, factsFor, materialProducts } from '../data/materials';
import { useIsMobile, useReveal } from '../lib/hooks';

/** 06 — The Material Edit: inspect KAI's own close-ups, with the facts KAI publishes for that piece. */
export function Materials() {
  const [ref, inView] = useReveal<HTMLElement>(0.1);
  const [i, setI] = useState(0);
  const m = MATERIALS[i];
  const mobile = useIsMobile();
  const p = BY_SLUG.get(m.product)!;
  const photo = p.images[m.image] ?? p.images[0];
  const [lens, setLens] = useState<{ x: number; y: number; size: string; pos: string } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const L = mobile ? 140 : 210;
  /**
   * ×3 of what the swatch shows: the swatch crops the photograph to a centred square (object-fit: cover), so the lens
   * maps the pointer through that crop. The background is laid out from the lens's border box, so its centre is L/2.
   */
  const move = (cx: number, cy: number) => {
    const el = box.current!;
    const r = el.getBoundingClientRect();
    const [sw, sh] = [r.width, r.height];
    const x = Math.max(0, Math.min(1, (cx - r.left) / sw));
    const y = Math.max(0, Math.min(1, (cy - r.top) / sh));
    const img = el.querySelector('img');
    const w = photo?.w || img?.naturalWidth || sw;
    const h = photo?.h || img?.naturalHeight || sh;
    const k = Math.max(sw / w, sh / h); // object-fit: cover
    const [dw, dh] = [w * k, h * k];
    const [offX, offY] = [(dw - sw) / 2, (dh - sh) / 2];
    setLens({ x, y, size: `${3 * dw}px ${3 * dh}px`, pos: `${L / 2 - 3 * (x * sw + offX)}px ${L / 2 - 3 * (y * sh + offY)}px` });
  };
  const products = materialProducts(m);
  const hi = photo ? imgUrl(photo.src, Math.min(2400, photo.w ?? 2400)) : '';
  return (
    <section ref={ref} id="materials" className={`mats wrap ${inView ? 'is-in' : ''}`} data-testid="materials" aria-labelledby="mats-title">
      <div className="mats__head">
        <Kicker n="06">The Material Edit</Kicker>
        <h2 id="mats-title" className="display mats__h">
          <span className="mask-up">
            <span>Close to</span>
          </span>{' '}
          <span className="mask-up">
            <span className="italic">the skin.</span>
          </span>
        </h2>
      </div>
      <div className="mats__grid">
        <div className="mats__tabs" role="tablist" aria-label="Materials">
          {MATERIALS.map((mm, k) => (
            <button
              key={mm.key}
              role="tab"
              id={`mat-tab-${mm.key}`}
              aria-selected={k === i}
              aria-controls="mat-panel"
              tabIndex={k === i ? 0 : -1}
              className={`mats__tab ${k === i ? 'is-on' : ''}`}
              onClick={() => (setI(k), setLens(null))}
              onKeyDown={(e) => {
                const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
                if (!dir) return;
                e.preventDefault();
                const n = (k + dir + MATERIALS.length) % MATERIALS.length;
                setI(n);
                setLens(null);
                (e.currentTarget.parentElement!.children[n] as HTMLElement).focus();
              }}
              data-testid={`mat-${mm.key}`}
            >
              <span className="num label-sm">{String(k + 1).padStart(2, '0')}</span>
              <span className="serif">{mm.name}</span>
            </button>
          ))}
        </div>
        <div
          ref={box}
          className="mats__swatch"
          onPointerMove={(e) => move(e.clientX, e.clientY)}
          onPointerDown={(e) => move(e.clientX, e.clientY)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setLens(null)}
          role="img"
          aria-label={
            photo
              ? `KAI close-up photograph: ${m.name}, ${p.name}. Move over it to magnify.`
              : `Concept sketch of ${p.name}, ${m.name} — KAI photography is not loaded in this build.`
          }
          data-testid="mat-swatch"
        >
          {photo ? (
            <Photo key={photo.src} src={photo.src} w={photo.w} h={photo.h} alt="" decorative sizes="(max-width: 760px) 100vw, 42vw" max={1280} fallback={<SketchStage p={p} caption={false} />} />
          ) : (
            <SketchStage p={p} caption={false} />
          )}
          {lens && photo && (
            <span
              className="mats__lens"
              data-testid="mat-lens"
              style={{
                width: L,
                height: L,
                left: `calc(${lens.x * 100}% - ${L / 2}px)`,
                top: `calc(${lens.y * 100}% - ${L / 2}px)`,
                backgroundImage: `url(${hi})`,
                backgroundOrigin: 'border-box',
                backgroundSize: lens.size,
                backgroundPosition: lens.pos,
              }}
            />
          )}
          <span className="mats__cap label-sm">{photo ? `KAI photograph · ${p.name} · ×${lens ? '3' : '1'}` : 'Concept sketch · not KAI photography'}</span>
        </div>
        <div className="mats__spec" id="mat-panel" role="tabpanel" aria-labelledby={`mat-tab-${m.key}`}>
          <div className="label-sm muted">{m.kicker}</div>
          <h3 className="display mats__name">{m.name}</h3>
          <ul className="mats__facts">
            {factsFor(p).map((f) => (
              <li key={f}>
                <span className="serif">{f}</span>
              </li>
            ))}
          </ul>
          <Link to={`/product/${p.slug}`} className="link-u label-sm">
            From KAI’s page for {p.name}
          </Link>
          <p className="label-sm muted mats__note">Composition and details are quoted from that product’s KAI page. Nothing here is invented.</p>
        </div>
      </div>
      <div className="mats__products" data-testid="mat-products">
        {products.slice(0, 4).map((q) => (
          <ProductCard key={`${m.key}-${q.slug}`} p={q} size="sm" />
        ))}
      </div>
    </section>
  );
}
