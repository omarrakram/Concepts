# Sources

The reference list for the whole concept: every external URL it uses or relies on, with the HTTP status that URL returned each time it was requested for this file.

**How this was checked.** Each URL was requested with `curl -sS -o /dev/null -w '%{http_code}'`, plus `-w '%{redirect_url}'` for redirects, through this container's pre-configured egress proxy with TLS verification on. There have been two checks:

| Check | When (UTC) | Notes |
| --- | --- | --- |
| First | **2026-10-15**, 23:55 to 23:59 | Many third-party hosts were refused by the proxy (status `000`). |
| Second | **2026-12-05**, 09:45 to 10:50 | Every URL in this file was requested again. Hosts that were refused in October answered this time. |

Earlier statuses are kept, and the 2026-12-05 status sits beside them. Where a row says more than a status (page title, quote found, image type and pixel size), that came from the fetch on the date given, saved to a scratch folder outside the repository and deleted afterwards.

**Provenance labels**

- **Direct (fetched 2026-12-05)** or **Direct (fetched 2026-10-15)**: requested and read from the live URL on that date. Where both dates are given, the claim was confirmed on both.
- **Indexed only (search engines, ≤2026-10-14)**: known only from search-engine snapshots taken before this container had network access, and not read live since. Not to be treated as verified.
- **Press (year)**: a third-party article, by its own publication date. It also carries one of the labels above.

An earlier version of this file was written entirely from search-engine snapshots. Everything below has been requested again.

### What changed between the two checks

1. **KAI's homepage has moved to its winter season.** On 2026-12-05 it runs the theme "FW26". The three homepage lines the concept quotes as verbatim ("Effortless, elegant, worn all summer", "Lightweight, breathable, made for summer.", "Pass by a store to try on the latest arrivals in person.") are **no longer in the homepage HTML**. They were present on 2026-10-15. The hero now reads "Effortless, elegant, worn all winter". Of the 16 campaign photographs in `media.ts`, only the store photograph is still on the homepage. All 16 are still served by KAI's CDN (section 5).
2. **Hosts refused in October answered in December:** kaicollections.ae, Egyptian Streets, Flair, Enterprise (both articles), Arab News, Jay Stores and TikTok. Flair now confirms the three-part meaning of the name directly (section 6).
3. **Still unreachable on 2026-12-05:** Instagram and Facebook (302 to a login page), LinkedIn (999) and Scoop Empire (403 challenge page). See section 7.
4. **Catalog:** all 374 concept products are still published, with the same collection counts. Only 212 have a size available today, against 308 in the concept's snapshot (section 2).

## Rights

KAI's logo, campaign photographs, product photographs and product copy belong to **KAI Collections**. This is an unofficial concept, not affiliated with KAI. **The repository stores only URLs** to KAI's own pages and CDN. No KAI image, logo file, screenshot or HTML is committed. Browsers load the media straight from KAI's CDN, and a `VITE_KAI_MEDIA=off` build loads none of it. Showing KAI's media on any public URL needs KAI's permission.

---

## 1. KAI live site: pages

| Page | Used as | URL | 2026-10-15 | 2026-12-05 | Provenance |
| --- | --- | --- | --- | --- | --- |
| Homepage | `SOURCES.home`, `LOGO.page`; filmed by `scripts/capture-before.mjs` | https://kaicollections.com/ | 200 | 200 | Direct (fetched 2026-10-15, 2026-12-05) |
| About Us | `SOURCES.about` | https://kaicollections.com/pages/about-us | 200 | 200 | Direct (fetched 2026-10-15, 2026-12-05) |
| Store list | `SOURCES.stores` | https://kaicollections.com/pages/store-list | 200 | 200 | Direct (fetched 2026-10-15, 2026-12-05) |
| Contact | `SOURCES.contact` | https://kaicollections.com/pages/contact-us | 200 | 200 | Direct (fetched 2026-10-15, 2026-12-05) |

**Homepage.**

- *2026-10-15:* `<title>` "KAI Collections"; og:description "Premium swim & ready-to-wear in Egypt and UAE"; og:image the `KAI_WEBSITE_HEADER_DESIGNS_4acbd592-…jpg` Retreat banner; `Shopify.theme` name "SS26 June drop", schema "Pipeline" 8.0.0, theme_store_id 739; `Shopify.shop` "kai-designs.myshopify.com"; `Shopify.currency` active "EGP". Verbatim lines present, each once: "Effortless, elegant, worn all summer" · "Lightweight, breathable, made for summer." · "Pass by a store to try on the latest arrivals in person." · "International Shipping Available". Header logo `<img>`: `//kaicollections.com/cdn/shop/files/Untitled-2.png?v=1613517613&width=90`, `width="90" height="52"`, alt "Kai Collections".
- *2026-12-05:* `<title>`, og:description, `Shopify.shop`, `Shopify.currency` and the header logo `<img>` are unchanged. `Shopify.theme` name is now **"FW26"** (same schema "Pipeline" 8.0.0, theme_store_id 739). og:image is now `new_drop_2__jpg_a50b6669-…jpg`. "International Shipping Available" is still present once. **The other three lines above are absent.** The hero subheading reads "Effortless, elegant, worn all winter". The concept still quotes the summer lines as KAI's homepage: `FACTS.homeLine` (Philosophy, Lookbook), `FACTS.linenLine` (Journal) and `FACTS.tryOn` (`/stores`). They were verbatim on 2026-10-15 and should be read as dated to that day.

**About Us.** Verbatim on both dates: "KAI - Hawaiian for: {noun} Ocean, sea, beach, seaside, seawater" and "Kai Collections is a premium swimwear and resort wear brand founded in 2018. The brand is recognized for its modern, high-quality swimwear and apparel for men, women, and children—designed and locally produced in Cairo." Also present on both dates: quality, integrity and local empowerment as core values; the range "swimwear, linen sets, relaxed knitwear and seasonal winterwear"; flagships Cairo Festival City Mall, Mall of Egypt, Mall of Arabia, City Centre Almaza, District 5; Galeries Lafayette Dubai and Jashanmal Dubai; seasonal North Coast stores "including Marassi & Mountain View"; "Egypt and the UAE"; info@kaicollections.com.

**Store list.** The concept's `/stores` page is built from this page. Present on both dates: "TEMPORARILY CLOSED" (on 2026-12-05 the heading reads "CAIRO, EGYPT (TEMPORARILY CLOSED)", above Cairo Festival City), City Centre Almaza, Mall of Egypt, District 5, Mall Of Arabia, City Center Alex, Marassi, Hacienda, Telal, La Vista, Kyma, Soma Bay. Stock list: Four Seasons, Jay, Surf Shop, Wavy.

**Contact.** Linked from the concept's footer. Content not used.

KAI's footer links to `https://facebook.com/kaicollections.eg`, `https://instagram.com/kaicollections.eg` and `https://www.tiktok.com/@kaicollections.eg`. This was found on the homepage and About Us on 2026-10-15, and again on the homepage on 2026-12-05. Section 7 has what happened when each was requested.

## 2. Storefront endpoints read by `npm run sync`

`scripts/sync-catalog.mjs` reads `/products.json` (paged) and `/collections/<handle>/products.json` from `https://kaicollections.com`.

| Endpoint | 2026-10-15 | 2026-12-05 | Provenance |
| --- | --- | --- | --- |
| https://kaicollections.com/products.json | 200 | 200 | Direct (fetched 2026-10-15, 2026-12-05) |
| https://kaicollections.com/products.json?limit=250&page=1 … `page=5` | 200 ×5: 250 + 250 + 250 + 250 + 51 = **1,051 published products**, 467 with at least one variant `available: true` | 200 ×5: 250 + 250 + 250 + 250 + 164 = **1,164 published products**, 467 with at least one variant `available: true` | Direct (fetched 2026-10-15, 2026-12-05) |

**Reconciliation with the concept's snapshot** (`src/data/catalog.live.json`, `checkedAt` 2026-10-15, `counts`: 1,051 published, 374 products, 308 in stock, 66 sold out).

- *2026-10-15, 23:56 UTC:* all 374 concept handles were in products.json. The union of `ss26-mens`, `ss26-womens` and `ss26-kids-swim` was exactly those 374 handles. 308 had a size available and 66 were sold out, the same as the snapshot. (An earlier sync the same morning had measured 311 and 63. This file previously gave those as the snapshot's figures, but the committed snapshot says 308 and 66.) Across all 1,051 published products, 467 had a size available, against 470 earlier the same day.
- *2026-12-05:* all 374 concept handles are still in products.json, and the union of the three departments is still exactly those 374. Only **212** have a size available and **162** are sold out. Across all 1,164 published products, 467 have a size available.

Prices and availability in the concept are a dated snapshot of 2026-10-15.

## 3. SS26 collections used by the concept

Handles come from `DEPARTMENTS`, `GROUPS`, `EDITS` and `RANKED` in `scripts/sync-catalog.mjs`. `ss26-kids-swim` is both a department and a member of group `swimwear`. "Count" is the number of products in `/collections/<handle>/products.json?limit=250`, paged when there were more than 250. "Links" is the number of `href="/collections/<handle>"` links in the homepage HTML fetched that day. On 2026-10-15 the link text was recorded as well.

| Handle | Role in concept | 2026-10-15: page · products.json · count | Links 2026-10-15 | 2026-12-05: page · products.json · count | Links 2026-12-05 |
| --- | --- | --- | --- | --- | --- |
| [ss26-mens](https://kaicollections.com/collections/ss26-mens) | Department · Men | 200 · 200 · 181 | 7 (Men, Summer, Shop all, BESTSELLERS) | 200 · 200 · 181 | 4 |
| [ss26-womens](https://kaicollections.com/collections/ss26-womens) | Department · Women | 200 · 200 · 175 | 6 (Women, Summer, Shop all) | 200 · 200 · 175 | 4 |
| [ss26-kids-swim](https://kaicollections.com/collections/ss26-kids-swim) | Department · Kids; group swimwear | 200 · 200 · 18 | 4 (Kids, Kids Swimwear) | 200 · 200 · 18 | 4 |
| [ss26-mens-swimwear](https://kaicollections.com/collections/ss26-mens-swimwear) | Group · swimwear; filmed by `capture-before.mjs` | 200 · 200 · 40 | 3 | 200 · 200 · 40 | 2 |
| [ss26-womens-swimwear](https://kaicollections.com/collections/ss26-womens-swimwear) | Group · swimwear | 200 · 200 · 64 | 4 | 200 · 200 · 64 | 2 |
| [ss26-mens-linen](https://kaicollections.com/collections/ss26-mens-linen) | Group · linen | 200 · 200 · 75 | 4 | 200 · 200 · 75 | 2 |
| [ss26-womens-linen](https://kaicollections.com/collections/ss26-womens-linen) | Group · linen | 200 · 200 · 39 | 3 | 200 · 200 · 39 | 2 |
| [ss26-mens-knitwear](https://kaicollections.com/collections/ss26-mens-knitwear) | Group · knitwear | 200 · 200 · 29 | 3 | 200 · 200 · 29 | 2 |
| [ss26-mens-shirts](https://kaicollections.com/collections/ss26-mens-shirts) | Group · shirts | 200 · 200 · 50 | 2 | 200 · 200 · 50 | 2 |
| [mens-t-shirts-ss26](https://kaicollections.com/collections/mens-t-shirts-ss26) | Group · tees | 200 · 200 · 40 | 2 | 200 · 200 · 40 | 2 |
| [ss26-mens-linen-pants](https://kaicollections.com/collections/ss26-mens-linen-pants) | Group · bottoms | 200 · 200 · 27 | 2 | 200 · 200 · 27 | 2 |
| [ss26-mens-linen-shorts](https://kaicollections.com/collections/ss26-mens-linen-shorts) | Group · bottoms | 200 · 200 · 20 | 2 | 200 · 200 · 20 | 2 |
| [ss26-womens-pants](https://kaicollections.com/collections/ss26-womens-pants) | Group · bottoms | 200 · 200 · 36 | 3 | 200 · 200 · 36 | 2 |
| [ss26-womens-tops](https://kaicollections.com/collections/ss26-womens-tops) | Group · tops | 200 · 200 · 47 | 3 | 200 · 200 · 47 | 2 |
| [skirts-dresses](https://kaicollections.com/collections/skirts-dresses) | Group · skirts & dresses | 200 · 200 · 17 | 2 | 200 · 200 · 17 | 2 |
| [ss26-womens-cover-ups](https://kaicollections.com/collections/ss26-womens-cover-ups) | Group · cover-ups | 200 · 200 · 44 | 3 | 200 · 200 · 44 | 2 |
| [ss26-womens-accessories](https://kaicollections.com/collections/ss26-womens-accessories) | Group · accessories | 200 · 200 · 6 | 2 | 200 · 200 · 6 | 2 |
| [ss26-mens-sets](https://kaicollections.com/collections/ss26-mens-sets) | Group · sets | 200 · 200 · 53 | 2 | 200 · 200 · 53 | 2 |
| [ss26-womens-sets](https://kaicollections.com/collections/ss26-womens-sets) | Group · sets | 200 · 200 · 66 | 3 | 200 · 200 · 66 | 2 |
| [ss26-new-arrivals](https://kaicollections.com/collections/ss26-new-arrivals) | Edit · New arrivals | 200 · 200 · 272 | **0**: not linked from the homepage; reached by handle | 200 · 200 · 272 | **0** |
| [ss26-mens-copy](https://kaicollections.com/collections/ss26-mens-copy) | Ranked · Men's Best sellers (Featured sort) | 200 · 200 · 181 | 2 (Best sellers) | 200 · 200 · 181 | 2 |
| [ss26-womens-copy](https://kaicollections.com/collections/ss26-womens-copy) | Ranked · Women's Bestsellers (Featured sort) | 200 · 200 · 146 | 2 (Bestsellers) | 200 · 200 · 146 | 2 |
| [ss26-copy](https://kaicollections.com/collections/ss26-copy) | Not read by sync; the target of KAI's October homepage hero (Retreat / New Arrivals) | 200 · 200 · 265 | 1 (hero image link) | 200 · 200 · 265 | **0**: the hero now links to FW26 |

Provenance for every row: **Direct (fetched 2026-10-15, 2026-12-05)**. On 2026-12-05 every SS26 collection still resolves with the same count, and all but `ss26-new-arrivals` and `ss26-copy` are still linked from KAI's homepage, now beside new `fw26-*` collections.

## 4. Product pages linked from the concept

Every product in the concept links to `https://kaicollections.com/products/<handle>` (`officialUrl` in `src/data/catalog.ts`). All 374 handles appear in products.json on both dates (section 2). The pages below were also requested one by one, with their `.js` endpoint. These are the pages the concept quotes or features by name. Titles end in " – Kai Collections", which is left out below. Each title was the same on both dates.

| Handle | 2026-10-15: page · `.js` | 2026-12-05: page · `.js` | Page `<title>` | Where the concept uses it | Provenance |
| --- | --- | --- | --- | --- | --- |
| [black-kaia-one-piece](https://kaicollections.com/products/black-kaia-one-piece) | 200 · 200 | 200 · 200 | Black Kaia One Piece | Material Edit (recycled swim jersey); Lookbook | Direct (fetched 2026-10-15, 2026-12-05) |
| [festival-del-mare-swim-shorts](https://kaicollections.com/products/festival-del-mare-swim-shorts) | 200 · 200 | 200 · 200 | Festival del Mare Swim Shorts | Material Edit (swim polyester); Journal; film; filmed by `capture-before.mjs`. `SOURCES.festivalShorts`. The quote "Fabric is treated for protection against: Chlorine, Salt Water, and UV Rays" was found verbatim on both dates (3 occurrences on 2026-10-15, 4 on 2026-12-05). | Direct (fetched 2026-10-15, 2026-12-05) |
| [mini-pink-polar-swim-shorts](https://kaicollections.com/products/mini-pink-polar-swim-shorts) | 200 · 200 | 200 · 200 | Mini Pink Polar Swim Shorts | Journal; Atlas. `SOURCES.miniPinkPolar`. The quote "making it easy for you and your little guy to twin on the beach or pool" was found verbatim on both dates (5 occurrences on 2026-10-15, 6 on 2026-12-05). | Direct (fetched 2026-10-15, 2026-12-05) |
| [white-short-sleeve-linen-shirt](https://kaicollections.com/products/white-short-sleeve-linen-shirt) | 200 · 200 | 200 · 200 | **White Cuban Linen Shirt**. KAI's title differs from the handle. | Material Edit (washed linen); Horizon; Journal; Atlas; Edit | Direct (fetched 2026-10-15, 2026-12-05) |
| [pink-polar-swim-shorts](https://kaicollections.com/products/pink-polar-swim-shorts) | 200 · 200 | 200 · 200 | Pink Polar Swim Shorts | Journal; Atlas; Edit | Direct (fetched 2026-10-15, 2026-12-05) |
| [olive-kaia-one-piece](https://kaicollections.com/products/olive-kaia-one-piece) | 200 · 200 | 200 · 200 | Olive Kaia One Piece | Material Edit; Lookbook | Direct (fetched 2026-10-15, 2026-12-05) |
| [women-s-white-linen-v-neck-top](https://kaicollections.com/products/women-s-white-linen-v-neck-top) | 200 · 200 | 200 · 200 | Women\`s White Linen V-Neck Top | Material Edit; Journal; Atlas | Direct (fetched 2026-10-15, 2026-12-05) |
| [yellow-zebra-swim-shorts](https://kaicollections.com/products/yellow-zebra-swim-shorts) | 200 · 200 | 200 · 200 | Yellow Zebra Swim Shorts | Material Edit; Three wardrobes (Kids) | Direct (fetched 2026-10-15, 2026-12-05) |
| [green-labyrinth-swim-shorts](https://kaicollections.com/products/green-labyrinth-swim-shorts) | **404** · 404 | **404** · 404 | 404 Not Found | Not presented as current. It appears only in the history files (`research/search-index-snapshot.json`, `research/catalog-reconciliation.json`) as "no longer listed". | Direct (fetched 2026-10-15, 2026-12-05) |

## 5. KAI CDN assets referenced by the concept

Each URL is the `cdn` field of `src/data/catalog.live.json` (`https://cdn.shopify.com/s/files/1/1868/5457/`) plus the `src` in `src/data/media.ts`. `LOGO.src` is built the same way. The prefix on its own is not a page: it answers 404 (2026-12-05).

- *2026-10-15:* every URL was downloaded and inspected. Each returned **200** with an `image/*` content type and `access-control-allow-origin: *`. Each also returned **200 `image/webp`** when requested with `&width=720` and a WebP `Accept` header, which is how the concept loads them.
- *2026-12-05:* every URL was requested with GET, HEAD and `-r 0-0`, and downloaded to a scratch folder to read its pixel size. Each returned **200** (206 to the range request where the CDN honoured it) with an `image/*` content type and `access-control-allow-origin: *`. Each pixel size matches `media.ts`, apart from the logo (see the note). Each also returned **200 `image/webp`** with `&width=720` and `Accept: image/webp,*/*`. With an AVIF-first `Accept` header the CDN now answers `image/avif`.

| id | Used by KAI on (2026-10-15) | Still on KAI homepage 2026-12-05 | URL | 2026-10-15: status · type | 2026-12-05: status · type | Pixels (file), both dates | `media.ts` w×h |
| --- | --- | --- | --- | --- | --- | --- | --- |
| logo | Header logo | Yes | https://cdn.shopify.com/s/files/1/1868/5457/files/Untitled-2.png?v=1613517613 | 200 · image/png | 200 · image/png | **1573×906** | 900×518, see note |
| swim | Homepage · Swimwear banner | No | https://cdn.shopify.com/s/files/1/1868/5457/files/IMG_2951.png?v=1776630115 | 200 · image/png | 200 · **image/jpeg** (JPEG bytes, despite the `.png` name) | 1800×3000 | 1800×3000 |
| linen | Homepage · Linens banner | No | https://cdn.shopify.com/s/files/1/1868/5457/files/IMG_3666.jpg?v=1780610849 | 200 · image/jpeg | 200 · image/jpeg | 3119×4679 | 3119×4679 |
| last-chance | Homepage · Last Chance banner | No | https://cdn.shopify.com/s/files/1/1868/5457/files/bdb7ea9a7117416b444a429ed1e5c9a2.jpg?v=1767456789 | 200 · image/jpeg | 200 · image/jpeg | 1448×1920 | 1448×1920 |
| retreat | Homepage · hero (Retreat / New Arrivals) | No | https://cdn.shopify.com/s/files/1/1868/5457/files/KAI_WEBSITE_HEADER_DESIGNS_4acbd592-d175-4821-9ec6-6e1e294cee5b.jpg?v=1775677968 | 200 · image/jpeg | 200 · image/jpeg | 2500×1666 | 2500×1666 |
| men-linen | Trending now · Linen | No | https://cdn.shopify.com/s/files/1/1868/5457/files/DSC09277.jpg?v=1773890709 | 200 · image/jpeg | 200 · image/jpeg | 1200×1800 | 1200×1800 |
| women-sets | Trending now · Sets | No | https://cdn.shopify.com/s/files/1/1868/5457/files/DSC09085_b255652d-27f9-4e17-99d4-4d89911c9da9.jpg?v=1775760470 | 200 · image/jpeg | 200 · image/jpeg | 1200×1800 | 1200×1800 |
| men-knit | Trending now · Knitwear | No | https://cdn.shopify.com/s/files/1/1868/5457/files/IMG_3505.jpg?v=1780608631 | 200 · image/jpeg | 200 · image/jpeg | 3120×4680 | 3120×4680 |
| cover-ups | Trending now · Cover ups | No | https://cdn.shopify.com/s/files/1/1868/5457/files/DSC08488_22e6f6cf-db2f-446d-bead-90976faa9c49.jpg?v=1773865801 | 200 · image/jpeg | 200 · image/jpeg | 1200×1800 | 1200×1800 |
| women-linen | Shop women · Bestsellers | No | https://cdn.shopify.com/s/files/1/1868/5457/files/DSC09379.jpg?v=1773886949 | 200 · image/jpeg | 200 · image/jpeg | 1079×1619 | 1079×1619 |
| women-swim | Shop women · Swimwear | No | https://cdn.shopify.com/s/files/1/1868/5457/files/IMG_0552.jpg?v=1773868290 | 200 · image/jpeg | 200 · image/jpeg | 1200×1800 | 1200×1800 |
| women-tops | Shop women · Tops | No | https://cdn.shopify.com/s/files/1/1868/5457/files/DSC09533.jpg?v=1773884372 | 200 · image/jpeg | 200 · image/jpeg | 1200×1800 | 1200×1800 |
| women-bottoms | Shop women · Bottoms | No | https://cdn.shopify.com/s/files/1/1868/5457/files/DSC08753.jpg?v=1773866346 | 200 · image/jpeg | 200 · image/jpeg | 1200×1800 | 1200×1800 |
| men | Shop men | No | https://cdn.shopify.com/s/files/1/1868/5457/files/IMG_3731_82dc6b8d-7e40-4802-8358-027ee8c35b67.jpg?v=1780608894 | 200 · image/jpeg | 200 · image/jpeg | 3648×5472 | 3648×5472 |
| men-swim | Shop men · Swimwear | No | https://cdn.shopify.com/s/files/1/1868/5457/files/DSC07568.jpg?v=1781470994 | 200 · image/jpeg | 200 · image/jpeg | 643×965 | 643×965 |
| men-tops | Shop men · Shirts | No | https://cdn.shopify.com/s/files/1/1868/5457/files/IMG_3521.jpg?v=1780609662 | 200 · image/jpeg | 200 · image/jpeg | 2997×4495 | 2997×4495 |
| store | Homepage · Visit us | Yes (Visit us) | https://cdn.shopify.com/s/files/1/1868/5457/files/Screenshot_2026-06-08_at_3.34.33_PM.png?v=1780922080 | 200 · image/png | 200 · **image/jpeg** (JPEG bytes, despite the `.png` name) | 1120×1306 | 1120×1306 |

Provenance for every row: **Direct (fetched 2026-10-15, 2026-12-05)**. "Used by KAI on" describes KAI's homepage on 2026-10-15, which `media.ts` also records. On 2026-12-05 only the logo and the store photograph are still referenced in the homepage HTML. The other 15 files are still served by the CDN at the same URLs and sizes. Two files that were served as PNG in October now come back as JPEG at the same pixel size. The concept loads `&width=` renditions, and those came back as `image/webp` for all 17.

**Logo note.** The original `Untitled-2.png` is **1573×906** px, an RGBA PNG of 42,521 bytes. An identical file (same SHA-256 on both dates) is served at KAI's own path https://kaicollections.com/cdn/shop/files/Untitled-2.png?v=1613517613 (200 `image/png` on both dates, `access-control-allow-origin: *`). **900×518** is what that file returns when requested with `&width=900` (re-confirmed 2026-12-05). That is the size recorded in `media.ts` and in earlier notes. The aspect ratio is the same (1.736 against 1.737), so the concept's proportions still hold. But 900×518 is a resized rendition, not the file's natural size. On the homepage, on both dates, KAI renders the logo at `width=90` (90×52), with 2× and 3× srcset entries at `width=180` and `width=270`.

**Product photography** (1,732 image references in `catalog.live.json`, 1,676 distinct URLs) is on the same CDN.

- *2026-10-15:* the sync's own check found that all 374 lead images resolved (`imageCheck`: 374 checked, 374 ok).
- *2026-12-05:* a HEAD request to every one of the 1,676 distinct URLs returned **200** with an image type (1,674 `image/jpeg`, 2 `image/png`). That includes all 373 distinct lead images (two products share one).

Provenance: **Direct (fetched 2026-10-15, 2026-12-05)**.

## 6. Press and other third-party sources

| Source | Title | Date | URL | 2026-10-15 | 2026-12-05 | Provenance | Used in the concept for |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CairoScene | "Egypt's Newest Men's Swimwear Brand is Here to Up Your Sahel Game" (byline: Staff Writer) | May 15, 2018, as shown on the page | https://cairoscene.com/Styled/Kai-Collection-Swimwear | 200 | 200 | **Press (2018) · Direct (fetched 2026-10-15, 2026-12-05)** | `SOURCES.cairoScene`, `FACTS.origin` / Journal (paraphrase, marked not verbatim). Verbatim in the page on both dates: "explains Karim Safadi, the 20-year-old Egyptian founder of Kai Collections"; og:description "Locally designed and produced, Kai Collections is here to challenge international brands' dominance over the Egyptian men fashion market." |
| CairoScene | "7 Best Men and Women's Egyptian Swimwear Brands of Summer 2018" (byline: Staff Writer) | Jul 05, 2018, as shown on the page | https://cairoscene.com/Styled/Egyptian-Swimwear-Brand | 200 | 200 | **Press (2018) · Direct (fetched 2026-10-15, 2026-12-05)** | Background only. Lists "Kai Collection" with "Prices: EGP 850/piece" (both dates). |
| Egyptian Streets | "Meet Kai Collections: The Premium Mens Swimwear Brand Defying Stigma" (byline: Richel Hodder & Farah Khairat) | April 18, 2018, as shown on the page | https://egyptianstreets.com/2018/04/18/meet-kai-collections-the-premium-mens-swimwear-brand-defying-stigma/ | **000**, blocked (proxy 403 on CONNECT) | 200 | **Press (2018) · Direct (fetched 2026-12-05)**. Indexed only until then. | `SOURCES.egyptianStreets`, `/about` timeline "KAI is founded". Verbatim on 2026-12-05: "Newly launched, Kai Collections aims to support the Egyptian economy, boost local production, and defy the stigma around buying Egyptian clothing through local manufacturing in Cairo." and "Karim Safadi, a 20-year-old Egyptian student who is currently studying Business Management at McGill University". Also: "The company’s name, Kai, originates from the Hawaiian word ocean and references Cairo". |
| Flair Magazine | "Swim in Style with Egypt's KAI Collections" (byline: Sarah Guirguis) | 9 Aug 2018 (`article:published_time` 2018-08-09) | https://flair-magazine.com/2018/08/09/swim-in-style-with-egypts-kai-collections/ | **000**, blocked (proxy 403 on CONNECT) | 200 | **Press (2018) · Direct (fetched 2026-12-05)**. Indexed only until then. | `SOURCES.flair`, `FACTS.name` (homepage Philosophy and `/about` timeline). Verbatim on 2026-12-05, in an interview with "its young founder, Karim Safadi, 20": "KAI stands for and represents three main things. In Hawaiian, it means beach and ocean. It is also a short acronym for Cairo, to emphasize the roots of the brand. Lastly, it starts with the letter K, which goes with my name Karim." **All three parts of the name are now confirmed Direct.** |
| Enterprise | "Your ultimate beach kit guide" | 5 Jun 2026 (`article:published_time` 2026-06-05) | https://enterpriseam.com/egypt/2026/06/05/your-ultimate-beach-kit-guide/ | **000**, blocked (proxy 403 on CONNECT) | 200 | Press (2026) · **Direct (fetched 2026-12-05)**. Indexed only until then. | `SOURCES.enterprise` is defined, but no fact in the concept cites it. Verbatim on 2026-12-05: "#1- Kai Collections: Locally manufactured, Kai Collections offers premium swimsuits that are simple, effortless, and tailored." and "THE PRICE TAG- EGP 900-2.4k". |
| Enterprise | "Stressing over swimsuits? We got you" | 31 May 2024 (`article:published_time` 2024-05-31) | https://enterpriseam.com/egypt/2024/05/31/stressing-over-swimsuits-we-got-you/ | **000**, blocked (proxy 403 on CONNECT) | 200 | Press (2024) · **Direct (fetched 2026-12-05)**. Indexed only until then. | Not used. Lists "KAI COLLECTIONS" under MEN #1, glossed as "Hawaiian for ocean, sea, beach, seaside, seawater". |
| Scoop Empire | "From Cairo to the coast: Egypt's trendiest swimwear brands" (from index) | Not known | https://scoopempire.com/from-cairo-to-the-coast-discover-egypts-trendiest-swimwear-brands/ | **000**, blocked (proxy 403 on CONNECT) | **403**, a "Just a moment..." challenge page, not the article | Press · **Indexed only** | Not used. |
| Arab News (short link) | "6 regional brands for your summer swimsuits" (byline: Arab News) | 7 May 2024 (`article:published_time` 2024-05-07) | https://arab.news/mwr2k | **000**, blocked (proxy 403 on CONNECT) | **302** to `https://www.arabnews.com/node/2506106/6-regional-brands-your-summer-swimsuits%C2%A0`, then 308 to `https://www.arabnews.com/the-six/6-regional-brands-for-your-summer-swimsuits-2506106`, which answers 200 | Press (2024) · **Direct (fetched 2026-12-05)**. Indexed only until then. | Not used, because it conflicts with KAI's own "founded in 2018". Verbatim on 2026-12-05, under the heading "KAI Collections": "The Egyptian brand is gearing up to launch its swimwear line soon. They have been teasing glamorous one-piece swimsuits and vibrant blue bikinis." |
| Jay Stores (stockist) | "JAY X KAI - Men's Festival del Mare Swim Shorts – jay Stores" | Not known | https://jay-stores.com/products/ss26swm-213 | **000**, blocked (proxy 403 on CONNECT) | 200 | **Direct (fetched 2026-12-05)**. Indexed only until then. | Not used. KAI's own store list names "Jay" stores in its stock list (Direct). The page is a separate Shopify store (`Shopify.shop` "eca1f3-pt.myshopify.com"). |

## 7. Unreachable, login-walled and other hosts

**Unreachable on 2026-12-05:** Instagram and Facebook (302 to a login page), LinkedIn (999) and Scoop Empire (403 challenge page, section 6). None of their content could be read, so nothing in the concept may rest on them as verified.

**kaicollections.ae was not unreachable on 2026-12-05.** The proxy refused it on 2026-10-15 (`000`). On 2026-12-05 both URLs below answered **200** on each of four requests between 09:45 and 10:50 UTC.

| Source | URL | 2026-10-15 | 2026-12-05 | What that means |
| --- | --- | --- | --- | --- |
| KAI UAE storefront | https://kaicollections.ae/ | **000**. The proxy answered 403 to CONNECT. | **200** | **Direct (fetched 2026-12-05).** `<title>` "KAI COLLECTIONS – Kai Collections AE"; `Shopify.shop` "kai-collections-uae.myshopify.com"; `Shopify.currency` active "AED"; banner "FREE NEXT DAY SHIPPING ACROSS UAE ON Orders OVER 499 AED". This is a separate UAE storefront, which supports the `/about` timeline line "a UAE storefront". About Us does not mention it. |
| KAI UAE stores page (`SOURCES.storesAE`) | https://kaicollections.ae/pages/stores | **000**, same as above | **200** | **Direct (fetched 2026-12-05).** `<title>` "Stores – Kai Collections AE". Its meta description lists flagships "Kai Collections - Lakeyard, Hacienda Bay" and "Kai Collections - Marassi Beach Clubhouse" (North Coast, Egypt), and "Stock List UAE": "Galeries Lafayette - Dubai Mall, Dubai", "That Concept Store - Mall Of The Emirates, Dubai", "MINIML - Dubai Hills Mall, Dubai". It does not name Jashanmal, which About Us does. The concept's UAE stockists (Galeries Lafayette Dubai, Jashanmal Dubai) come from About Us. |
| Instagram (`SOURCES.instagram`; footer) | https://www.instagram.com/kaicollections.eg/ | **302** to `https://www.instagram.com/accounts/login/?next=…` | **302** to `https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Fkaicollections.eg%2F&is_from_rle` | **Login wall on both dates.** Profile and posts not checked. KAI's footer link `https://instagram.com/kaicollections.eg` answers 301 to `https://www.instagram.com/kaicollections.eg` (both dates). |
| Facebook | https://facebook.com/kaicollections.eg · https://www.facebook.com/kaicollections.eg/ | **000** for both (proxy 403 on CONNECT) | **301** to `https://www.facebook.com/kaicollections.eg`, which answers **302** to `https://www.facebook.com/login/?next=…`. The `www` URL with the trailing slash also answers **302** to the login page. | **Login wall.** Not checked. The URL is confirmed only as a link in KAI's footer (Direct). The indexed description "Men's Premium Swimwear from Cairo, Egypt" is **Indexed only**. |
| TikTok | https://www.tiktok.com/@kaicollections.eg | **000** (proxy 403 on CONNECT) | **200** | **Direct (fetched 2026-12-05).** The page data names `uniqueId` "kaicollections.eg", nickname "Kai Collections", bio "swim & ready-to-wear / Worldwide shipping", 4,965 followers that day. Linked from KAI's footer. Not used by the concept. |
| LinkedIn (`SOURCES.linkedin`) | https://www.linkedin.com/company/kai-collections | **000** (proxy 403 on CONNECT) | **999**, with a 1,530-byte script page and no company content | **Not checked.** The indexed details ("founded 2018, 2–10 employees") are **Indexed only**. |
| Shopify shop domain | https://kai-designs.myshopify.com/ | **000** (proxy 403 on CONNECT) | **301** to `https://kaicollections.com/` | Not needed. The domain name itself is confirmed Direct from `Shopify.shop` in KAI's homepage HTML (both dates). |

**Outbound map links (not a source).** The concept's `/stores` page links each store to `https://www.google.com/maps/search/?api=1&query=<store name and area>` (`src/pages/Stores.tsx`). These links are built from `src/data/stores.ts`. They are a convenience, not a source for any fact. One of them, `https://www.google.com/maps/search/?api=1&query=KAI%20Collections%20Cairo%20Festival%20City%20New%20Cairo`, answered 200 on 2026-12-05.

## 8. Earlier indexed KAI URLs, re-checked (history)

These collections were listed in the earlier, index-only version of this file. All still resolve, but they are previous-season (SS25 / FW25) or general collections, and **the concept does not use them**. Titles are KAI's page `<title>` and "Count" is the first page of `products.json` (250 means 250 or more), both from 2026-10-15. On 2026-12-05 only the status was requested again.

| URL | 2026-10-15 | 2026-12-05 | Title (2026-10-15) | Count (2026-10-15) |
| --- | --- | --- | --- | --- |
| https://kaicollections.com/collections/all | 200 | 200 | Products | 250 |
| https://kaicollections.com/collections/new-arrivals | 200 | 200 | New Arrivals | 250 |
| https://kaicollections.com/collections/ss24-womens-swimwear | 200 | 200 | Womens Swimwear - SS25 | 51 |
| https://kaicollections.com/collections/bikinis | 200 | 200 | Bikinis | 33 |
| https://kaicollections.com/collections/linen-collection | 200 | 200 | Mens Linen - SS25 | 57 |
| https://kaicollections.com/collections/linen-pants | 200 | 200 | Mens Linen Pants - SS25 | 8 |
| https://kaicollections.com/collections/linen-shirts | 200 | 200 | Mens linen shirts - SS25 | 38 |
| https://kaicollections.com/collections/linen-overshirts | 200 | 200 | Mens Linen Overshirts - SS25 | 4 |
| https://kaicollections.com/collections/womens-linen-collection | 200 | 200 | Womens Linen - SS25 | 22 |
| https://kaicollections.com/collections/womens-linen-shirts | 200 | 200 | Womens Linen Shirts | 13 |
| https://kaicollections.com/collections/womens-linen-shorts | 200 | 200 | Womens Linen Shorts | 5 |
| https://kaicollections.com/collections/winter-collection | 200 | 200 | Mens - FW25 | 55 |
| https://kaicollections.com/collections/kids-swimwear | 200 | 200 | Kids swimwear - SS25 | 43 |
| https://kaicollections.com/collections/like-father-like-son | 200 | 200 | Kids Like Father Like Son - SS25 | 30 |
| https://kaicollections.com/collections/kids-collection-bs | 200 | 200 | Kids Collection BS | 13 |
| https://kaicollections.com/collections/summer-sale | 200 | 200 | SALE - SS25 | 59 |
| https://kaicollections.com/collections/end-of-season-sale | 200 | 200 | End Of Season Sale | 250 |

Provenance for every row: **Direct (fetched 2026-10-15)** for title and count; **Direct (fetched 2026-10-15, 2026-12-05)** for status. Each title ends in " – Kai Collections", which is left out above.

The earlier search-index product snapshot (56 products) is kept as history in `research/search-index-snapshot.json` and reconciled against the live store in `research/catalog-reconciliation.json`.

## Not to be confused with

Search results for other "Kai" labels were discarded: KAI Collective, a London label; David Shepard Hawaiʻi's "Kai Collection"; and other Hawaiian "Kai" brands. **Indexed only (search engines, ≤2026-10-14).** No URL for them is used anywhere in the concept.
