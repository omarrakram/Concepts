import { describe, expect, it } from 'vitest';
// @ts-expect-error — plain ESM script
import { DEPARTMENTS, DESCRIPTION_FIELDS, EDITS, GROUPS, MODEL_LINE, RANKED, cleanMaterial, cleanName, colourOf, familyOf, kindOf, lines, money, normalize, refreshDescriptions, sanity } from '../../scripts/sync-catalog.mjs';

/* Synthetic payloads in Shopify's two public shapes — test fixtures, not KAI data. */
describe('storefront normaliser', () => {
  it('reads /products/<handle>.js (integer cents, string image URLs)', () => {
    const r = normalize(
      {
        handle: 'test-swim-shorts',
        title: 'Test Swim Shorts',
        description: '<p>Made of 100% Polyester</p><ul><li>100% Polyester fabric</li><li>Elastic drawstring waistband</li></ul>',
        options: [{ name: 'Size', position: 1, values: ['S', 'M'] }],
        variants: [
          { option1: 'S', price: 99900, compare_at_price: 169900, available: false },
          { option1: 'M', price: 99900, compare_at_price: 169900, available: true },
        ],
        images: ['//cdn.shopify.com/s/files/1/0000/0000/files/a.jpg'],
      },
      { dept: 'men' },
    );
    expect(r.price).toBe(999);
    expect(r.compareAt).toBe(1699);
    expect(r.sizes).toEqual([
      { label: 'S', available: false },
      { label: 'M', available: true },
    ]);
    expect(r.stock).toBe('in-stock');
    expect(r.material).toBe('100% Polyester');
    expect(r.details).toEqual(['Elastic drawstring waistband']);
    expect(r.kind).toBe('swim-short');
    expect(r.images[0].src).toBe('https://cdn.shopify.com/s/files/1/0000/0000/files/a.jpg');
  });

  it('cents are not guessed from magnitude: a 99-pound price in cents stays 99', () => {
    expect(money(9900, 'js')).toBe(99);
    expect(money('99.00', 'json')).toBe(99);
    expect(money('0.00', 'json')).toBeNull();
  });

  it('reads products.json items (decimal strings, image objects), sold-out stock and per-size prices', () => {
    const r = normalize({
      title: 'Test One Piece',
      body_html: '<ul><li>85% Recycled Polyester, 15% Spandex</li><li>Double lined</li></ul>',
      options: [{ name: 'Size' }],
      variants: [
        { option1: 'S (36)', price: '1099.00', compare_at_price: '2199.00', available: false },
        { option1: 'M (38)', price: '1199.00', compare_at_price: '2199.00', available: false },
      ],
      images: [{ src: 'https://cdn.shopify.com/x.jpg', width: 1000, height: 1250 }],
    });
    expect(r.price).toBe(1099);
    expect(r.compareAt).toBe(2199);
    expect(r.stock).toBe('sold-out');
    expect(r.sizes[1]).toEqual({ label: 'M (38)', available: false, price: 1199 });
    expect(r.material).toBe('85% Recycled Polyester, 15% Spandex');
    expect(r.images[0]).toMatchObject({ w: 1000, h: 1250 });
  });

  it('a compare-at price that is not higher is not a sale', () => {
    const r = normalize({ title: 'Black Tencel Pants', options: [{ name: 'Size' }], variants: [{ option1: 'M', price: '1750.00', compare_at_price: '1599.00', available: true }] });
    expect(r.compareAt).toBeNull();
  });

  it('only the innermost list items are read (KAI nests whole lists inside one <li>)', () => {
    const { items } = lines('<ul><li><div>Long marketing copy with 100% Washed Linen inside</div><ul><li>100% Washed Pure Linen</li><li>Relaxed Fit</li></ul></li></ul>');
    expect(items).toEqual(['100% Washed Pure Linen', 'Relaxed Fit']);
  });

  it('a line break with attributes splits a paragraph (the markup of KAI’s knit shorts and polos)', () => {
    const html =
      '<p><meta charset="utf-8"><strong data-start="62" data-end="77">100% Cotton</strong><br data-start="77" data-end="80">Model is 170 cm tall, weighs 55–56 kg and is wearing size S</p>';
    expect(lines(html).paras).toEqual(['100% Cotton', 'Model is 170 cm tall, weighs 55–56 kg and is wearing size S']);
    expect(lines('<p>100% Linen<br>Relaxed fit<br />Hand wash<BR/>Model is 180 cm</p>').paras).toEqual(['100% Linen', 'Relaxed fit', 'Hand wash', 'Model is 180 cm']);
    const r = normalize({ title: 'Test Knit Short', body_html: html, options: [{ name: 'Size' }], variants: [{ option1: 'S', price: '450.00', available: true }] });
    expect(r.material).toBe('100% Cotton');
    expect(r.model).toBe('Model is 170 cm tall, weighs 55–56 kg and is wearing size S');
  });

  it('a model line may name the model’s gender; it is the model note, never a detail', () => {
    const r = normalize({
      title: 'Test Linen Over Shirt',
      body_html: '<ul>\n<li>Beige</li>\n<li>100% Pure Linen</li>\n<li>Button Fixtures in Front </li>\n<li>Two Side Pockets</li>\n<li>Male Model is 183 cm &amp; 78 kg wearing size Medium</li>\n</ul>',
      options: [{ name: 'Size' }],
      variants: [{ option1: 'M', price: '1199.00', available: true }],
    });
    expect(r.model).toBe('Male Model is 183 cm & 78 kg wearing size Medium');
    expect(r.details).toEqual(['Button Fixtures in Front', 'Two Side Pockets']);
    expect(r.material).toBe('100% Pure Linen');
    for (const l of ['Model is 88 kg and 192 cm wearing size Large', 'Female model wears size S', 'male model: 183 cm']) expect(MODEL_LINE.test(l), l).toBe(true);
    for (const l of ['Modelled on a 1970s cut', 'Remodel of the classic polo', 'Female fit']) expect(MODEL_LINE.test(l), l).toBe(false);
  });
});

describe('sync sanity checks', () => {
  const all = [...new Set([...Object.values(DEPARTMENTS), ...Object.values(GROUPS).flat(), ...Object.values(EDITS).flat(), ...RANKED])] as string[];
  const members = (empty: string[] = []) => Object.fromEntries(all.map((c) => [c, empty.includes(c) ? [] : ['a-handle']]));
  const cdn = 'https://cdn.shopify.com/s/files/1/0000/0000/';

  it('a healthy read passes without warnings', () => {
    expect(sanity({ published: 1051, members: members(), cdn })).toEqual({ errors: [], warnings: [] });
  });

  it('an empty products.json, an empty or missing department collection or no CDN prefix abort the sync', () => {
    expect(sanity({ published: 0, members: members(), cdn }).errors).toHaveLength(1);
    expect(sanity({ published: 1051, members: members(['ss26-womens']), cdn }).errors).toEqual([expect.stringContaining('ss26-womens')]);
    const { 'ss26-kids-swim': _gone, ...noKids } = members();
    expect(sanity({ published: 1051, members: noKids, cdn }).errors).toEqual([expect.stringContaining('ss26-kids-swim')]);
    expect(sanity({ published: 1051, members: members(), cdn: '' }).errors).toEqual([expect.stringContaining('prefix')]);
    // an origin without the storefront endpoints: everything empty
    expect(sanity({ published: 0, members: members(all), cdn: '' }).errors.length).toBe(2 + Object.keys(DEPARTMENTS).length);
  });

  it('an empty group, edit or ranked collection is a loud warning, not an abort', () => {
    const r = sanity({ published: 1051, members: members(['ss26-mens-linen', 'ss26-new-arrivals', RANKED[0]]), cdn });
    expect(r.errors).toEqual([]);
    expect(r.warnings).toEqual([expect.stringContaining('ss26-mens-linen'), expect.stringContaining('ss26-new-arrivals'), expect.stringContaining(RANKED[0])]);
  });
});

describe('--descriptions-only', () => {
  const knit =
    '<p><meta charset="utf-8"><strong data-start="62" data-end="77">100% Cotton</strong><br data-start="77" data-end="80">Model is 170 cm tall, weighs 55–56 kg and is wearing size S</p>';
  const shirt = '<ul><li>Beige</li><li>100% Pure Linen</li><li>Two Side Pockets</li><li>Male Model is 183 cm &amp; 78 kg wearing size Medium</li></ul>';
  const product = (handle: string, extra: object) => ({
    handle,
    name: 'Test ' + handle,
    dept: 'women',
    type: 'Test Type',
    kind: 'shorts',
    family: null,
    colour: null,
    groups: ['knitwear'],
    edits: ['new'],
    order: 3,
    rank: 7,
    price: 450,
    compareAt: 999,
    sizes: [{ label: 'S', available: true }],
    stock: 'in-stock',
    material: null,
    details: [],
    fabric: 'Linen',
    fit: null,
    model: null,
    care: null,
    published: '2026-04-08',
    images: [{ src: 'files/a.jpg?v=1', w: 1200, h: 1200, bg: '#e3e3e3' }],
    ...extra,
  });
  const catalog = () => ({
    checkedAt: '2026-10-15',
    origin: 'https://example.test',
    method: 'storefront',
    cdn: 'https://cdn.shopify.com/s/files/1/0000/0000/',
    counts: { published: 9, products: 4, inStock: 4, soldOut: 0, images: 4 },
    imageCheck: { checked: 4, ok: 4, failed: [] },
    backdrops: { square: 4, flat: 4 },
    products: [
      product('knit-short', {}),
      product('over-shirt', { material: '100% Pure Linen', details: ['Two Side Pockets', 'Male Model is 183 cm & 78 kg wearing size Medium'] }),
      product('unchanged', { material: '100% Cotton' }),
      product('delisted', {}),
    ],
  });
  // the storefront now differs in price, stock, sizes, images and title too: none of it may leak in
  const raw = (handle: string, body_html: string) => ({
    handle,
    title: 'Some Cotton Title',
    body_html,
    options: [{ name: 'Size' }],
    variants: [{ option1: 'XL', price: '5.00', compare_at_price: null, available: false }],
    images: [{ src: 'https://cdn.shopify.com/s/files/1/0000/0000/files/other.jpg', width: 10, height: 20 }],
  });
  const raws = [raw('knit-short', knit), raw('over-shirt', shirt), raw('unchanged', '<p>100% Cotton</p>'), raw('not-in-the-catalog', knit)];

  it('replaces only material, details, fit, model and care, keeping every other value and the key order', () => {
    const before = catalog();
    const input = catalog();
    const { catalog: next, changed, notFound } = refreshDescriptions(input, raws, { checkedAt: '2026-12-05' });
    expect(input).toEqual(before); // the input is not mutated
    expect(changed).toEqual(['knit-short', 'over-shirt']);
    expect(notFound).toEqual(['delisted']);
    expect(next.products.map((p: { handle: string }) => p.handle)).toEqual(before.products.map((p) => p.handle));
    const rest = (p: object) => Object.entries(p).filter(([k]) => !DESCRIPTION_FIELDS.includes(k));
    next.products.forEach((p: object, i: number) => {
      expect(Object.keys(p)).toEqual(Object.keys(before.products[i]));
      expect(rest(p)).toEqual(rest(before.products[i]));
    });
    expect(next.products[0]).toMatchObject({ material: '100% Cotton', details: [], model: 'Model is 170 cm tall, weighs 55–56 kg and is wearing size S', fabric: 'Linen' });
    expect(next.products[1]).toMatchObject({ material: '100% Pure Linen', details: ['Two Side Pockets'], model: 'Male Model is 183 cm & 78 kg wearing size Medium' });
    expect(next.products[2]).toEqual(before.products[2]);
    expect(next.products[3]).toEqual(before.products[3]);
  });

  it('records the re-read in the catalog head and leaves the rest of the head as it was', () => {
    const before = catalog();
    const { catalog: next } = refreshDescriptions(catalog(), raws, { checkedAt: '2026-12-05' });
    expect(next.descriptions).toEqual({ checkedAt: '2026-12-05', method: 'storefront', changed: ['knit-short', 'over-shirt'], notFound: ['delisted'] });
    expect(Object.keys(next)).toEqual([...Object.keys(before), 'descriptions']);
    const { products: _p, descriptions: _d, ...head } = next;
    const { products: _q, ...headBefore } = before;
    expect(head).toEqual(headBefore);
  });

  it('refuses an empty read, or one that matches none of the catalog’s products', () => {
    expect(() => refreshDescriptions(catalog(), [], { checkedAt: '2026-12-05' })).toThrow(/no products/);
    expect(() => refreshDescriptions(catalog(), null, { checkedAt: '2026-12-05' })).toThrow(/no products/);
    expect(() => refreshDescriptions(catalog(), [raw('something-else', knit)], { checkedAt: '2026-12-05' })).toThrow(/none of the catalog/);
  });
});

describe('field cleaners', () => {
  it('compositions stop at the prose that follows them', () => {
    expect(cleanMaterial('70% Linen / 30% Cotton')).toBe('70% Linen, 30% Cotton');
    expect(cleanMaterial('60% Viscose / 40% Polyester Terry Towel fabric')).toBe('60% Viscose, 40% Polyester Terry Towel');
    expect(cleanMaterial('100% Washed Linen and a relaxed lounge fit')).toBe('100% Washed Linen');
    expect(cleanMaterial('82% Nylon 18% Elastane')).toBe('82% Nylon, 18% Elastane');
    expect(cleanMaterial('Lightweight Tencel Fabric')).toBeNull();
  });

  it('titles keep KAI’s words but get consistent apostrophes and casing', () => {
    expect(cleanName('women`s dusty taupe linen shirt')).toBe('Women’s Dusty Taupe Linen Shirt');
    expect(cleanName('Women Black linen top')).toBe('Women’s Black Linen Top');
    expect(cleanName('Festival del mare sarong')).toBe('Festival del Mare Sarong');
    expect(cleanName('Espresso By The Beach Swim Shorts')).toBe('Espresso By The Beach Swim Shorts');
  });

  it('garment kind, colour and print family come from the title', () => {
    expect(kindOf('Mini Yellow Zebra Swim Shorts', 'kids')).toBe('kids-swim-short');
    expect(kindOf('Black Tencel Cuban Shirt', 'men')).toBe('cuban-shirt');
    expect(kindOf('Women’s Off-White Crochet Poncho', 'women')).toBe('cover-up');
    expect(kindOf('Sahara Head Scarf', 'women')).toBe('scarf');
    expect(colourOf('Women’s Dusty Taupe Linen Shirt')).toBe('dusty-taupe');
    expect(colourOf('Festival del Mare Swim Shorts')).toBeNull();
    expect(familyOf('Mini Yellow Zebra Swim Shorts', 'kids-swim-short')).toBe('Yellow Zebra');
    expect(familyOf('Black Maya Bikini Top', 'bikini-top')).toBe('Black Maya');
  });
});
