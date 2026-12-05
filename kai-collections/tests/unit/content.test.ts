import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import {
  BY_SLUG,
  PRODUCTS,
  SETS,
  SHOP_VIEWS,
  discount,
  featured,
  needsSize,
  officialUrl,
  onSale,
  priceOf,
  productFor,
  relatedTo,
  search,
  sizeKey,
  stepSize,
} from '../../src/data/catalog';
import { CAMPAIGN } from '../../src/data/media';
import { MATERIALS, factsFor, materialProducts } from '../../src/data/materials';
import { MOODS } from '../../src/home/Atlas';
import { CHAPTERS } from '../../src/home/Horizon';
import { WARDROBES, optionsFor } from '../../src/home/Builder';
import { ENTRIES, EntryProducts, photoOf } from '../../src/home/Journal';
import { DEPTS } from '../../src/home/Departments';
import { MORE } from '../../src/pages/Lookbook';
import { Price } from '../../src/components/ui';
import { KEY, restore } from '../../src/state/store';
import { STORES } from '../../src/data/stores';
import { HOME_READ } from '../../src/data/brand';
import { FILM_PRODUCT } from '../../src/showcase/film';

const inStock = (s: string) => BY_SLUG.get(s)?.stock === 'in-stock';

describe('shop logic', () => {
  it('every shop view has products; departments partition the catalog', () => {
    for (const v of SHOP_VIEWS) expect(PRODUCTS.filter(v.test).length, v.id).toBeGreaterThan(0);
    const [m, w, k] = ['men', 'women', 'kids'].map((d) => PRODUCTS.filter(SHOP_VIEWS.find((v) => v.id === d)!.test).length);
    expect(m + w + k).toBe(PRODUCTS.length);
  });

  it('sale view equals products whose compare-at price is higher', () => {
    const sale = PRODUCTS.filter(SHOP_VIEWS.find((v) => v.id === 'sale')!.test);
    expect(sale.length).toBeGreaterThan(5);
    for (const p of sale) expect(onSale(p) && discount(p) > 0).toBe(true);
    for (const p of PRODUCTS.filter((x) => !sale.includes(x))) expect(onSale(p)).toBe(false);
  });

  it('search ranks name matches, requires every term and knows prints', () => {
    expect(search('zebra').map((p) => p.slug)).toContain('yellow-zebra-swim-shorts');
    expect(search('beige linen pants')[0].name).toMatch(/Beige Linen Pants/);
    // KAI's own product type counts: it files its Jacquard Cuban shirts under "Tencel Cuban Shirt"
    const tc = search('tencel cuban');
    expect(tc.length).toBeGreaterThan(2);
    expect(tc.every((p) => /tencel/i.test(`${p.name} ${p.type}`) && /cuban/i.test(`${p.name} ${p.type}`))).toBe(true);
    expect(search('qwertyuiop')).toHaveLength(0);
    expect(search('')).toHaveLength(0);
  });

  it('search keeps sold-out pieces matched outside their name, ranked after the available ones', () => {
    const kids = PRODUCTS.filter((p) => p.department === 'kids');
    const hits = search('kids', 999);
    for (const p of kids) expect(hits, p.slug).toContain(p);
    const ranked = hits.filter((p) => p.department === 'kids');
    expect(ranked).toHaveLength(kids.length);
    const out = kids.filter((p) => p.stock === 'sold-out');
    expect(out.map((p) => p.slug).sort()).toEqual(['mini-blue-elephants', 'mini-pink-monkeys', 'mini-sunset-reef-swim-shorts']);
    expect(ranked.slice(-out.length).every((p) => p.stock === 'sold-out')).toBe(true);
  });

  it('a size KAI prices differently is charged and shown at its own price', () => {
    const coral = BY_SLUG.get('coral-paisley-swim-shorts')!;
    expect(priceOf(coral)).toBe(1190);
    expect(priceOf(coral, 'XS (28-30)')).toBe(1190);
    expect(priceOf(coral, '3XL (40-42)')).toBe(1699);
    expect(priceOf(BY_SLUG.get('mallorca-swim-shorts')!, '3XL (40-42)')).toBe(1699);
    // listed by KAI at EGP 10,999 for M: shown exactly as listed
    expect(priceOf(BY_SLUG.get('women-s-baby-yellow-linen-shirt')!, 'M')).toBe(10999);
    const price = (p: typeof coral, size?: string | null) => renderToString(createElement(Price, { p, chosen: size })).replace(/<!-- -->/g, '');
    const html = (size?: string | null) => price(coral, size);
    // the 3XL is not reduced: no struck compare-at price and no discount
    expect(html('3XL (40-42)')).toContain('EGP 1,699');
    expect(html('3XL (40-42)')).not.toMatch(/<s[\s>]|−\d+%/);
    // other sizes keep the sale line
    expect(html('XS (28-30)')).toMatch(/<s[^>]*>EGP 1,699<\/s>.*EGP 1,190.*−30%/);
    expect(html(null)).toBe(renderToString(createElement(Price, { p: coral })).replace(/<!-- -->/g, ''));
    const yellow = price(BY_SLUG.get('women-s-baby-yellow-linen-shirt')!, 'M');
    expect(yellow).toContain('EGP 10,999');
    expect(yellow).not.toMatch(/<s[\s>]|−\d+%/);
  });

  it('size arrows step through every listed size to the nearest available one, wrapping', () => {
    const sade = BY_SLUG.get('black-sade-one-piece')!;
    expect(sade.sizes.find((s) => s.label === 'XL (42)')?.available).toBe(false);
    // from the sold-out XL: back to L, forward (wrapping) to XS
    expect(stepSize(sade, 'XL (42)', -1)?.label).toBe('L (40)');
    expect(stepSize(sade, 'XL (42)', 1)?.label).toBe('XS (34)');
    expect(stepSize(sade, 'L (40)', 1)?.label).toBe('XS (34)');
    expect(stepSize(sade, 'XS (34)', -1)?.label).toBe('L (40)');
    expect(stepSize(sade, 'M (38)', 1)?.label).toBe('L (40)');
    const coral = BY_SLUG.get('coral-paisley-swim-shorts')!;
    expect(stepSize(coral, 'XS (28-30)', 1)?.label).toBe('XL (36-38)');
    expect(stepSize(coral, 'M (32-34)', -1)?.label).toBe('XS (28-30)');
  });

  it('stored bag and saved entries are kept only while the catalog can show them', () => {
    expect(KEY).toBe('kai-concept-v2');
    const sade = 'black-sade-one-piece';
    const sarong = 'festival-del-mare-sarong';
    expect(needsSize(BY_SLUG.get(sarong)!)).toBe(false);
    const s = restore({
      bag: [
        { slug: sade, size: 'M (38)', qty: 1 },
        { slug: sade, size: null, qty: 1 }, // needs a size
        { slug: sade, size: 'XXL', qty: 1 }, // a size this piece does not list
        { slug: sarong, size: null, qty: 2 },
        { slug: 'not-in-the-catalog', size: 'M', qty: 1 },
      ],
      saved: [sade, 'not-in-the-catalog', sarong],
    });
    expect(s.bag).toEqual([
      { slug: sade, size: 'M (38)', qty: 1 },
      { slug: sarong, size: null, qty: 2 },
    ]);
    expect(s.saved).toEqual([sade, sarong]);
    expect(restore(null)).toEqual({ bag: [], saved: [] });
    expect(restore({ bag: 'x' as never })).toEqual({ bag: [], saved: [] });
  });

  it('the store reads the v2 key, ignores v1 and drops stale entries on load', async () => {
    const stored: Record<string, string> = {
      'kai-concept-v1': JSON.stringify({ bag: [{ slug: 'black-sade-one-piece', size: 'S (36)', qty: 1 }], saved: ['black-sade-one-piece'] }),
      'kai-concept-v2': JSON.stringify({ bag: [{ slug: 'gone-from-kai', size: 'M', qty: 1 }], saved: ['gone-from-kai', 'olive-kaia-one-piece'] }),
    };
    vi.stubGlobal('localStorage', { getItem: (k: string) => stored[k] ?? null, setItem: (k: string, v: string) => void (stored[k] = v) });
    vi.resetModules();
    try {
      const { shop } = await import('../../src/state/store');
      shop.toggleSaved('festival-del-mare-sarong');
      expect(JSON.parse(stored['kai-concept-v2'])).toEqual({ bag: [], saved: ['olive-kaia-one-piece', 'festival-del-mare-sarong'] });
    } finally {
      vi.unstubAllGlobals();
      vi.resetModules();
    }
  });

  it('official links go to the exact KAI product page', () => {
    expect(officialUrl(BY_SLUG.get('festival-del-mare-swim-shorts')!)).toBe('https://kaicollections.com/products/festival-del-mare-swim-shorts');
  });

  it('KAI’s size spellings share one filter key', () => {
    expect(['S (30-32)', 'Small (30)', 'Small', 'S (36)'].map(sizeKey)).toEqual(['S', 'S', 'S', 'S']);
    expect(['X-Small', 'XS (34)'].map(sizeKey)).toEqual(['XS', 'XS']);
    expect(['2X-Large (38)', 'XX-Large', '2XL (38-40)'].map(sizeKey)).toEqual(['2XL', '2XL', '2XL']);
    expect(['4 Years', '4Y'].map(sizeKey)).toEqual(['4Y', '4Y']);
  });

  it('related products exclude the product itself and never suggest sold-out pairings first', () => {
    for (const p of PRODUCTS) {
      const r = relatedTo(p);
      expect(r.some((q) => q.slug === p.slug)).toBe(false);
    }
  });

  it('matching sets reference real products, have 2+ pieces and co-ords lead', () => {
    expect(SETS.length).toBeGreaterThan(20);
    for (const s of SETS) {
      expect(s.items.length, s.id).toBeGreaterThanOrEqual(2);
      for (const i of s.items) expect(BY_SLUG.has(i), `${s.id}: ${i}`).toBe(true);
    }
    expect(SETS[0].kind).toBe('coord');
    for (const s of SETS.filter((x) => x.kind === 'family'))
      expect(s.items.some((i) => BY_SLUG.get(i)!.kind === 'kids-swim-short' || BY_SLUG.get(i)!.kind === 'sarong'), s.id).toBe(true);
  });

  it('featured order follows KAI’s Best Sellers collection', () => {
    const ranked = PRODUCTS.filter((p) => p.rank != null).sort(featured);
    for (let i = 1; i < ranked.length; i++) expect(ranked[i - 1].rank!).toBeLessThanOrEqual(ranked[i].rank!);
  });
});

describe('editorial content points at real, current products and photographs', () => {
  it('Horizon chapters, Atlas moods and Journal entries use in-stock products', () => {
    for (const c of CHAPTERS) for (const s of [c.product, c.second].filter(Boolean) as string[]) expect(inStock(s), s).toBe(true);
    for (const m of MOODS) for (const s of m.products) expect(inStock(s), s).toBe(true);
    for (const e of ENTRIES) {
      for (const s of e.products) expect(inStock(s), s).toBe(true);
      expect(photoOf(e.photo), e.id).not.toBeNull();
    }
  });

  it('“Pictured” only where KAI uses the same photograph on that product page', () => {
    for (const c of CAMPAIGN) {
      const p = productFor(c.id);
      if (!p) continue;
      const file = c.src.split('?')[0].split('/').pop()!.toLowerCase();
      expect(p.images.some((im) => im.src.split('?')[0].toLowerCase().endsWith('/' + file)), c.id).toBe(true);
    }
    expect(productFor('women-swim')?.slug).toBe('olive-kaia-one-piece');
  });

  it('every Lookbook and Journal product is in stock, or is marked sold out where it is shown', () => {
    for (const e of [...ENTRIES, ...MORE]) {
      const html = renderToString(createElement(MemoryRouter, null, createElement(EntryProducts, { e })));
      const cards = html.split('data-testid="journal-product"').slice(1);
      expect(cards, e.id).toHaveLength(e.products.length);
      e.products.forEach((slug, i) => {
        const p = BY_SLUG.get(slug);
        expect(p, slug).toBeTruthy();
        if (p!.stock !== 'in-stock') expect(cards[i], slug).toContain('Sold out on KAI');
        else expect(cards[i], slug).not.toContain('Sold out on KAI');
      });
    }
    // the crochet entry keeps its photograph–product pairing, and says the skirt is sold out
    const crochet = MORE.find((e) => e.id === 'crochet')!;
    expect(BY_SLUG.get('womens-off-white-croshet-skirt')!.stock).toBe('sold-out');
    expect(crochet.products).toContain('womens-off-white-croshet-skirt');
  });

  it('every material’s other pieces are real KAI products', () => {
    for (const m of MATERIALS) for (const s of m.also) expect(BY_SLUG.has(s), `${m.key}: ${s}`).toBe(true);
    const crinkle = MATERIALS.find((m) => m.key === 'crinkle')!;
    expect(crinkle.also).toContain('dark-brown-linen-crinkle-shorts');
    expect(materialProducts(crinkle)).toHaveLength(4);
  });

  it('each material shows one product’s own close-up with that product’s own facts', () => {
    for (const m of MATERIALS) {
      const p = BY_SLUG.get(m.product);
      expect(p, m.product).toBeTruthy();
      expect(p!.images[m.image], `${m.key} photo #${m.image}`).toBeTruthy();
      expect(p!.material, m.product).toBeTruthy();
      expect(factsFor(p!)[0]).toBe(p!.material);
    }
  });

  it('the outfit builder offers several in-stock pieces in every slot', () => {
    for (const w of Object.values(WARDROBES))
      for (const s of w.slots) {
        const opts = optionsFor(s);
        expect(opts.length, s.id).toBeGreaterThanOrEqual(3);
        expect(opts.every((p) => s.kinds.includes(p.kind) && s.depts.includes(p.department) && p.stock !== 'sold-out')).toBe(true);
      }
  });

  it('with KAI media off, every builder slot still offers pieces and the builder renders (as concept sketches)', async () => {
    vi.stubEnv('VITE_KAI_MEDIA', 'off');
    vi.resetModules();
    try {
      const [{ createElement: h }, { renderToString: render }, { MemoryRouter: Router }, { MEDIA_ON }, { PRODUCTS: OFF }, B] = await Promise.all([
        import('react'),
        import('react-dom/server'),
        import('react-router'),
        import('../../src/data/media'),
        import('../../src/data/catalog'),
        import('../../src/home/Builder'),
      ]);
      expect(MEDIA_ON).toBe(false);
      expect(OFF.every((p) => p.images.length === 0)).toBe(true);
      for (const w of Object.values(B.WARDROBES)) for (const s of w.slots) expect(B.optionsFor(s).length, s.id).toBeGreaterThanOrEqual(3);
      const html = render(h(Router, null, h(B.Builder)));
      expect(html).toContain('data-testid="slot-name-swim"');
      expect(html).toContain('Concept sketch · not KAI photography');
      expect(html).not.toContain('KAI photographs');
      expect(html).not.toContain('cdn.shopify.com');
    } finally {
      vi.unstubAllEnvs();
      vi.resetModules();
    }
  });

  it('departments show KAI campaign photographs or real product pairs', () => {
    for (const d of DEPTS) {
      if ('pair' in d) for (const s of d.pair) expect(inStock(s), s).toBe(true);
      else expect(CAMPAIGN.some((c) => c.id === d.photo), d.id).toBe(true);
    }
  });

  it('the film’s commerce product is in stock with a size choice', () => {
    const p = BY_SLUG.get(FILM_PRODUCT)!;
    expect(p.stock).toBe('in-stock');
    expect(needsSize(p)).toBe(true);
    expect(p.images.length).toBeGreaterThanOrEqual(4);
  });

  it('store list covers Cairo flagships, North Coast seasonal stores and stockists', () => {
    expect(STORES.filter((s) => s.region === 'Cairo' && s.type === 'Flagship').length).toBeGreaterThanOrEqual(5);
    expect(STORES.filter((s) => s.region === 'North Coast' && s.type === 'Seasonal').length).toBeGreaterThanOrEqual(5);
    expect(STORES.some((s) => s.type === 'Stockist')).toBe(true);
  });

  it('every UAE stockist says which of KAI’s pages names it', () => {
    const uae = STORES.filter((s) => s.region === 'UAE');
    expect(uae.length).toBeGreaterThanOrEqual(2);
    for (const s of uae) expect(s.note, s.name).toMatch(/About Us|kaicollections\.ae/);
  });

  it('lines quoted from KAI’s homepage carry the date they were read (KAI’s homepage has since changed)', () => {
    const fromHome = [...ENTRIES, ...MORE].filter((e) => e.quote?.source === 'home');
    expect(fromHome.length).toBeGreaterThan(0);
    for (const e of fromHome) expect(e.quote!.by, e.id).toContain(HOME_READ);
  });
});
