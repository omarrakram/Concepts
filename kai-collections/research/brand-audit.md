# KAI COLLECTIONS — brand audit

Part of an **unofficial, speculative redesign concept**. It has no affiliation with KAI Collections and KAI has not endorsed it.
Research date: **15 October 2026**. This version replaces the 14–15 October draft, which was written from search-engine snapshots before the build container could reach kaicollections.com.
Fact-checked: **16 October 2026**. Every number, quote, URL, store name and HTTP status below was re-checked against the live site, the repository data (`src/data/catalog.live.json`, final sync of 2026-10-15) or the concept's code. Corrections from that pass carry the date 2026-10-16.
Fact-checked again: **5 December 2026**. A complete pass from the top. Every derived number was recomputed from `src/data/catalog.live.json`, and the quotes, store list, press links and channels were re-read live. October observations that no longer match the live site are kept with their date, followed by a "Re-checked 2026-12-05" note.

## Provenance key

Every factual line below carries one of these labels.

| Label | Meaning |
| --- | --- |
| **Direct (live site, 2026-10-15)** | Read on 15 October from kaicollections.com (pages, `products.json`, `/products/<handle>.js`, `/collections/<handle>.json`). "Computed" means a count or price statistic worked out from that live data, mostly from `src/data/catalog.live.json` (the concept's final sync of 2026-10-15: 374 products, 308 in stock, 66 sold out, 1,732 photographs). Re-checked on 16 October unless a row says otherwise. |
| **Direct (live site, 2026-10-16)** | Read or recomputed from the live site on 16 October, during the first fact-check. Used where the 15 October text was wrong or incomplete. |
| **Direct (live site, 2026-12-05)** | Read on 5 December, during the second fact-check, from kaicollections.com or from the other page the row names (kaicollections.ae, jay-stores.com, tiktok.com). Used in "Re-checked 2026-12-05" notes. |
| **Indexed (search engines, ≤2026-10-14)** | From the earlier draft, which used search-engine snapshots. These could **not** be re-checked on 15 or 16 October. They stay in only where they are still useful. Where a 5 December re-read confirmed one, the row says so. |
| **Press (year)** | Third-party press. When the article loaded, the label says "re-read directly" with the date. |
| **Repository (2026-10-16)** / **Repository (2026-12-05)** | A statement about this concept's own code or data, checked in `src/` on that date. Not a fact about KAI. |

Interpretation and concept copy are labelled **Interpretation**. They are not facts about KAI.

`catalog.live.json` keeps the prices, stock and photographs of the 15 October sync. Only its product descriptions were re-read, on 2026-12-05 (8 products changed). Prices and stock on the live site have moved since (see §2).

## How this was checked, and what could not be

- Pages were fetched with `curl` through the container's proxy. Working copies were kept in session scratchpads outside the repository. None of them was saved into the repository.
- Pages read directly on 15–16 October: `/`, `/pages/about-us`, `/pages/store-list`, `/pages/contact-us`, `/products/mini-pink-polar-swim-shorts` (HTML and `.js`), the `.js` endpoints for Tipsy Sardine, Butter Isla, Festival del Mare, Yellow Zebra and Mini Yellow Zebra, every page of `/products.json` (5 pages of up to 250 products), `/collections/{ss26-mens,ss26-womens,ss26-kids-swim}/products.json`, and `/collections/like-father-like-son(.json)`. Six spot-checked products (the five above plus Mini Pink Polar) matched `catalog.live.json` exactly on price and compare-at price. Direct (live site, 2026-10-16).
  - Re-checked 2026-12-05: the same pages and endpoints were read again. All six spot-checked products have since changed price or compare-at price (§2), as expected after seven weeks. Direct (live site, 2026-12-05).
- **Could not be reached on 15 and 16 October:**
  - `kaicollections.ae` (home page and `/pages/stores`): the connection failed. curl reported HTTP status `000` because the proxy answered `403` to `CONNECT` (curl error 56).
  - Facebook, TikTok and LinkedIn: refused the same way.
  - Press sites Egyptian Streets, Flair Magazine, Enterprise, Scoop Empire and Arab News: refused the same way. So was `jay-stores.com`.
  - `instagram.com/kaicollections.eg`: redirected (`301` to `www.instagram.com/kaicollections.eg`, then `302`) to Instagram's login page `/accounts/login/`. So no posts, follower counts or captions could be read.
  - CairoScene **did** load (`200`) and was re-read on 15 and 16 October.
- **Re-checked 2026-12-05**, Direct (live site, 2026-12-05):
  - Now loading (`200`) and re-read: `kaicollections.ae` (home and `/pages/stores`), Egyptian Streets, Flair Magazine, both Enterprise articles, Arab News (`arab.news/mwr2k` redirects to arabnews.com), `jay-stores.com`, the TikTok profile, and both CairoScene articles.
  - Still unreachable: **Instagram** (`301`, then `302` to the login page, which answered `429`); **Facebook** (`302` to its login page); **LinkedIn** (status `999`, its block for automated clients); **Scoop Empire** (`403`, a "Just a moment..." bot-check page).
- Not to be confused with KAI Collective (London, kaicollective.com) or other Hawaiian "Kai" labels. Results for those were discarded (Indexed (search engines, ≤2026-10-14)).

---

## 1. Brand facts

### KAI's own words: the About Us page, verbatim

Direct (live site, 2026-10-15), https://kaicollections.com/pages/about-us. Re-checked 2026-12-05: the text is unchanged, word for word (Direct (live site, 2026-12-05)).

> KAI - Hawaiian for:
> {noun} Ocean, sea, beach, seaside, seawater
>
> Kai Collections is a premium swimwear and resort wear brand founded in 2018. The brand is recognized for its modern, high-quality swimwear and apparel for men, women, and children—designed and locally produced in Cairo.
>
> Built on the core values of quality, integrity, and local empowerment, Kai Collections offers a versatile product range that includes swimwear, linen sets, relaxed knitwear and seasonal winterwear. Each collection blends comfort, style, and function, reflecting a modern coastal lifestyle.
>
> Over the years, Kai has established a strong presence both online and in leading retail destinations across Egypt and the UAE. These include flagship locations at Cairo Festival City Mall, Mall of Egypt, Mall of Arabia, City Centre Almaza, and District 5 in Cairo, as well as Galeries Lafayette Dubai and Jashanmal Dubai. The brand also operates seasonal stores in several locations in the North Coast of Egypt including Marassi & Mountain View.
>
> For more information, contact us at info@kaicollections.com

### Fact table

| Fact | Provenance |
| --- | --- |
| "KAI" glossed as Hawaiian for "Ocean, sea, beach, seaside, seawater" (noun) | Direct (live site, 2026-10-15), About Us. Same on 2026-12-05 |
| Founded in 2018 | Direct (live site, 2026-10-15), About Us. Same on 2026-12-05 |
| "premium swimwear and resort wear brand" | Direct (live site, 2026-10-15), About Us. Same on 2026-12-05 |
| Swimwear and apparel "for men, women, and children—designed and locally produced in Cairo" | Direct (live site, 2026-10-15), About Us. Same on 2026-12-05 |
| Core values: "quality, integrity, and local empowerment" | Direct (live site, 2026-10-15), About Us. Same on 2026-12-05 |
| Range: "swimwear, linen sets, relaxed knitwear and seasonal winterwear" | Direct (live site, 2026-10-15), About Us. Same on 2026-12-05 |
| Self-description: "reflecting a modern coastal lifestyle" | Direct (live site, 2026-10-15), About Us. Same on 2026-12-05 |
| Flagships named: Cairo Festival City Mall, Mall of Egypt, Mall of Arabia, City Centre Almaza, District 5 | Direct (live site, 2026-10-15), About Us. Same on 2026-12-05 |
| UAE retail named: Galeries Lafayette Dubai, Jashanmal Dubai | Direct (live site, 2026-10-15), About Us. These two **do not appear** on the store-list page (see §4). Same on 2026-12-05 |
| Seasonal North Coast stores "including Marassi & Mountain View" | Direct (live site, 2026-10-15), About Us. Same on 2026-12-05 |
| Contact: info@kaicollections.com. The contact page also gives "DM us on Instagram: @kaicollections.eg" and "Message us on Facebook: @kaicollections.eg" | Direct (live site, 2026-10-15), About Us + /pages/contact-us. Same on 2026-12-05 |
| Site-wide description: "Premium swim & ready-to-wear in Egypt and UAE" (og:description and meta description); `<title>` "KAI Collections" | Direct (live site, 2026-10-15), homepage source. Same on 2026-12-05 |
| Store platform: Shopify, theme "Pipeline" 8.0.0 (theme_store_id 739), theme name "SS26 June drop", shop `kai-designs.myshopify.com`, currency EGP | Direct (live site, 2026-10-15), homepage source. Re-checked 2026-12-05: the theme is now named "FW26"; Pipeline 8.0.0, theme_store_id 739, the shop and EGP are unchanged |
| Founder Karim Safadi, described in May 2018 as "the 20-year-old Egyptian founder of Kai Collections" | Press (2018), CairoScene, re-read directly 2026-10-15 and 2026-12-05 |
| Origin: in Safadi's words, "The idea first came to me when the devaluation of the currency occurred, all the prices sky rocketed and Egypt really had to stop relying on imports and foreign products and start relying more on local production to help boost the economy, that's when I saw that market gap" | Press (2018), CairoScene, re-read directly 2026-10-15 and 2026-12-05 |
| "His family's hands-on experience in Egypt's textile industry proved to be useful to bring his vision to life" | Press (2018), CairoScene, re-read directly 2026-10-15 and 2026-12-05 |
| Launched as a **men's** swimwear brand ("Egypt's newest men's swimwear brand") | Press (2018), CairoScene, re-read directly 2026-10-15 and 2026-12-05 |
| Founder was a McGill University business student. Egyptian Streets: "Karim Safadi, a 20-year-old Egyptian student who is currently studying Business Management at McGill University, is fueling his lifelong entrepreneurial spirit through the development of his swimwear brand, Kai Collections." | Press (2018), Egyptian Streets (18 Apr 2018), re-read directly 2026-12-05. Before that: Indexed (search engines, ≤2026-10-14), not re-verifiable on 15–16 October |
| The name also abbreviates Cairo and carries the K of Karim. Safadi to Flair: "KAI stands for and represents three main things. In Hawaiian, it means beach and ocean. It is also a short acronym for Cairo, to emphasize the roots of the brand. Lastly, it starts with the letter K, which goes with my name Karim." Egyptian Streets also writes that the name "originates from the Hawaiian word ocean and references Cairo". KAI's own About Us gives only the Hawaiian meaning | Press (2018), Flair Magazine (9 Aug 2018) and Egyptian Streets (18 Apr 2018), re-read directly 2026-12-05. Before that: Indexed (search engines, ≤2026-10-14) |
| Facebook page tagline "Men's Premium Swimwear from Cairo, Egypt" | Indexed (search engines, ≤2026-10-14). Not verifiable: Facebook was unreachable on 15–16 October and redirected to its login page on 2026-12-05 |
| LinkedIn: founded 2018, 2–10 employees | Indexed (search engines, ≤2026-10-14). Not verifiable: LinkedIn was unreachable on 15–16 October and answered `999` on 2026-12-05 |

---

## 2. Product range at the 15 October snapshot, measured from the live catalogue

### Size of the catalogue

| Measure | Value | Provenance |
| --- | --- | --- |
| Published products in `/products.json` | **1,051**. Recounted page by page on 15 October: 1,051 unique handles, all with vendor "Kai Collections". Re-checked 2026-12-05: **1,164** unique handles, all with vendor "Kai Collections" (the FW26 winter range has been added) | Direct (live site, 2026-10-15); the 1,164 is Direct (live site, 2026-12-05) |
| …with at least one size available | 470 when first counted on 2026-10-15; **467** at a recount later that day and again on 2026-10-16 (stock moves). Re-checked 2026-12-05: 467 of 1,164 | Direct (live site, 2026-10-15 and 2026-10-16); Direct (live site, 2026-12-05) |
| SS26 department collections (the targets of KAI's Men › Summer › Shop all, Women › Summer › Shop all and Kids › Kids Swimwear links) | Men `ss26-mens` **181** · Women `ss26-womens` **175** · Kids `ss26-kids-swim` **18** = **374**. Recounted via each collection's `products.json`: identical, and the same 374 handles as catalog.live.json. Re-checked 2026-12-05: still 181 / 175 / 18, the same 374 handles, and the same menu links | Direct (live site, 2026-10-15; same on 2026-10-16 and 2026-12-05) |
| …the collections' own `products_count` field | 185 / 184 / 18. The difference from the public listing could not be explained from outside (possibly products not published to the online store). The concept uses the public listing | Direct (live site, 2026-10-15; same on 2026-10-16 and 2026-12-05) |
| SS26 with at least one size available / sold out | **308** / **66** at the final sync. An earlier sync the same day measured 311 / 63; stock moved between the two. The live count on 2026-10-16 was also 308 in stock. Re-checked 2026-12-05: 212 in stock / 162 sold out (Men 69, Women 88, Kids 5 sold out) | Direct (live site, 2026-10-15), computed from catalog.live.json `counts`; Direct (live site, 2026-12-05) |
| SS26 photographs | The concept references **1,732** photographs: KAI's first eight per product (7 products have more than eight). On 2026-10-16 the 374 listings carried 1,743 images in all (same on 2026-12-05). All 374 lead images resolved on 2026-10-15 | Direct (live site, 2026-10-15), from catalog.live.json `counts` and `imageCheck`; the 1,743 total is Direct (live site, 2026-10-16) |
| SS26 products also in KAI's "New Arrivals" collection | 270 of 374 | Direct (live site, 2026-10-15), computed |
| SS26 publication dates | Mostly March–August 2026 (343 of 374). The oldest items still in SS26 collections were published in 2022–2025 (2022: 1, 2023: 4, 2024: 5, 2025: 20) | Direct (live site, 2026-10-15), computed |
| Age of the wider catalogue | Still-published products were created from 2020-01-04 (e.g. "Egyptian Postcard", "Pool Party", "Soda Pop Funk", type "Swimwear") through 2026. Creation year: 2020 9 · 2021 50 · 2022 120 · 2023 146 · 2024 179 · 2025 231 · 2026 316. Re-checked 2026-12-05: 2020 9 · 2021 50 · 2022 120 · 2023 146 · 2024 178 · 2025 232 · 2026 429 | Direct (live site, 2026-10-15), computed from products.json; Direct (live site, 2026-12-05) |
| Earlier search snapshot (56 products) | 30 in SS26, 25 still published outside SS26, 1 no longer listed (`green-labyrinth-swim-shorts`, 404; still 404 on 2026-12-05) | Direct (live site, 2026-10-15), see `catalog-reconciliation.json` |

### What the 374 SS26 products are

Direct (live site, 2026-10-15). Computed from catalog.live.json. "Kind" is the concept's normalised garment type, derived from KAI's titles.

| Department | Products | Composition |
| --- | --- | --- |
| Men | 181 | 40 tees · 34 swim shorts · 26 shirts · 24 pants · 20 Cuban shirts · 20 shorts · 13 polos · 4 linen overshirt jackets |
| Women | 175 | 35 one-pieces · 22 sarongs · 20 pants · 17 tops · 11 skirts · 11 shorts · 10 tanks · 10 shirts · 8 bikini tops · 8 bikini bottoms · 7 cover-ups · 6 head scarves · 5 dresses · 3 knit tops · 2 polos |
| Kids | 18 | 18 "Mini" swim shorts (the copy addresses "your little guy"). Nothing else is listed in SS26 kids |

By KAI's own sub-collections (a product can sit in several, so the rows overlap):

- Matching sets: 118
- Linen: 103
- Swimwear: 103 (men 34, women 51, kids 18)
- Bottoms: 79
- Tops: 46
- Cover ups: 41
- T-shirts: 40
- Shirts: 39
- Knitwear: 29
- Skirts & dresses: 16
- Accessories: 6

Swim is **28%** of SS26 (103 of 374). Linen collections hold another 103, with no overlap. All of this is Direct (live site, 2026-10-15), computed.

Product titles name linen on 117 products, Tencel on 28, knit on 40 (30 say "knit", 10 say "knitted"), crochet on 15 and terry towel on 9. A title can name more than one, as in "Brown Crochet Knit T-Shirt". Direct (live site, 2026-10-16), computed from KAI's titles; the same counts on 2026-12-05. The 15 October text gave 23 for knit. That was the concept's own `fabric` field, which keeps only one fabric per title, not a count of titles.

KAI's own `product_type` field has **52 distinct values** across the 374 SS26 products and **95** across all 1,051 (11 are blank). Several differ only in spelling, for example "Oversized T-shirt" / "Oversized T-Shirt", "Linen Shorts" / "linen shorts", "Kids Swimwear" / "Kid's Swimwear" and "Women's Linen Shirt" / "womens linen shirt". 18 SS26 titles start with a lower-case letter. All of this is Direct (live site, 2026-10-15), computed. Re-checked 2026-12-05: still 52 in SS26 and 18 lower-case SS26 titles; across the 1,164 products now published there are 121 distinct values (12 blank). Direct (live site, 2026-12-05).

### Prices by category (EGP)

Direct (live site, 2026-10-15). Computed from catalog.live.json (final sync: 308 in stock, 66 sold out). Six products were re-checked live through their `.js` endpoints on 2026-10-16, and all six matched.
- **Selling** is the price on the site at the 15 October snapshot.
- **Full** is the compare-at price where it is above the selling price, otherwise the selling price.
- Each price cell gives min–max with the median in brackets.

| Category (KAI sub-collections) | Products | Selling | Full | With a compare-at price | Sold out |
| --- | --- | --- | --- | --- | --- |
| **All SS26** | 374 | 175–2,299 (887) | 350–2,999 (1,689) | 313 (84%) | 66 |
| Men | 181 | 450–2,299 (999) | 750–2,999 (1,699) | 143 (79%) | 17 |
| Women | 175 | 175–1,679 (850) | 350–2,499 (1,299) | 152 (87%) | 46 |
| Kids | 18 | 450–630 (450) | 799–899 (899) | 18 (100%) | 3 |
| Swimwear | 103 | 450–1,699 (1,190) | 799–2,399 (1,699) | 99 (96%) | 5 |
| Linen | 103 | 600–2,299 (1,099) | 1,199–2,999 (2,250) | 101 (98%) | 16 |
| Shirts (men) | 39 | 650–1,750 (1,125) | 1,299–2,499 (2,250) | 37 (95%) | 3 |
| T-shirts (men) | 40 | 450–999 (799) | 750–1,999 (999) | 23 (58%) | 5 |
| Knitwear (men) | 29 | 680–850 (750) | 1,399–1,699 (1,699) | 29 (100%) | 5 |
| Bottoms | 79 | 450–2,299 (999) | 450–2,299 (1,599) | 56 (71%) | 11 |
| Tops (women) | 46 | 450–1,250 (720) | 599–2,499 (1,349) | 35 (76%) | 13 |
| Skirts & dresses | 16 | 650–1,299 (750) | 1,299–1,799 (1,499) | 15 (94%) | 6 |
| Cover ups | 41 | 250–1,299 (450) | 599–2,499 (599) | 33 (80%) | 22 |
| Accessories | 6 | 175 | 350 | 6 (100%) | 5 |
| Matching sets | 118 | 450–2,299 (999) | 450–2,999 (1,699) | 98 (83%) | 23 |

The "Sold out" column follows the final sync. The earlier same-day sync gave 63 in all (Women 43, Bottoms 10, Tops 12, Skirts & dresses 4, Cover ups 20, Matching sets 22). Recomputed from the final sync, every price range, median and compare-at count in both tables is the same as before. The T-shirt share is 23 of 40, which is 57.5%, now rounded to 58%. Every cell in both tables was recomputed again from catalog.live.json on 2026-12-05 and matches.

**Prices have moved since the snapshot.** Re-checked 2026-12-05 against the live SS26 collections, Direct (live site, 2026-12-05):
- 271 of the 374 products now sell for less than at the snapshot, and none for more. The compare-at price changed on 128.
- The SS26 median selling price is now 799 (887 at the snapshot). 318 of 374 (85%) carry a compare-at price above the selling price, with a median discount of 60% (50% at the snapshot).
- Examples: Festival del Mare Swim Shorts EGP 999, compare-at 1,999 (snapshot 1,189 / 1,699). Tipsy Sardine and Yellow Zebra Swim Shorts 999 / 1,999 (snapshot 999 / 1,699). Butter Isla One Piece 1,199 / 2,399 (snapshot 1,679 / 2,399). Mini Pink Polar and Mini Yellow Zebra 350 / 899 (snapshot 450 / 899).
- The tables above therefore describe 15 October, not the live site.

Key garments:

| Garment | Products | Selling | Full | With a compare-at price | Sold out |
| --- | --- | --- | --- | --- | --- |
| Men's swim shorts | 34 | 999–1,699 (1,190) | 1,699 for all 34 | 32 | 0 |
| Kids "Mini" swim shorts | 18 | 450–630 (450) | 799–899 | 18 | 3 |
| Women's one-pieces | 35 | 1,199–1,679 (1,679) | 1,440–2,399 (2,399) | 33 | 0 |
| Bikini tops / bottoms (sold separately) | 8 + 8 | 840–850 | 1,200 each | 16 | 2 tops |
| Sarongs | 22 | 250–599 (399) | 499–599 | 19 | 16 |
| Head scarves | 6 | 175 | 350 | 6 | 5 |
| Cuban shirts | 20 | 650–1,499 | 1,299–2,250 | 18 | 0 |
| Polos | 15 | 559–850 | 750–1,699 | 14 | 3 |
| Linen overshirt jackets | 4 | 2,250 | 2,999 | 4 | 1 |

### Share of products with a compare-at price, and markdown depth

Direct (live site, 2026-10-15), computed:

- **84% of SS26 products (313 of 374)** carry a compare-at price above the selling price. The implied discount runs from 25% to 76%, **median 50%**. (Re-checked 2026-12-05: 85%, median 60%; see above.)
- Swimwear is marked down less (median 30%) than linen, knitwear and shirts (median 50%).
- Across the whole published catalogue the share is the same: **882 of 1,051 (84%)**. Lowest-variant prices across all 1,051 run from EGP 95 to 2,798 (median 840). Re-checked 2026-12-05: 812 of 1,164 (70%); lowest-variant prices EGP 95 to 4,499 (median 899). Direct (live site, 2026-12-05).
- 84 SS26 products have every size available. **106 in-stock products that come in more than two sizes have two or fewer sizes left.** These are final-sync figures; the earlier sync gave 87 and 104.
- KAI's product page leaves sold-out sizes out of its size picker. On Tipsy Sardine Swim Shorts, XL (36-38) was sold out and the picker showed XS, S, M, L, 2XL and 3XL only. Direct (live site, 2026-10-16), rendered in Chromium. Not re-rendered on 2026-12-05.
- Interpretation: the snapshot was taken in mid-October, after the Egyptian summer season, so the markdown level partly reflects timing. Indexed (search engines, ≤2026-10-14) snapshots from earlier in the season also showed frequent 30–60% markdowns.

### Prints and named styles

All Direct (live site, 2026-10-15), from catalog.live.json and KAI's titles, spelled as KAI spells them:

- **Men's swim shorts: 30 named prints and 4 solids.** The prints are:
  - Yellow Zebra, Seaside Scribbles, Coral Paisley, Tropic Noir, Sky Clams, Abstract Blues
  - Khaki Maze, Pink Polar, Pistachio Swirls, Pink Starfish, Espresso By The Beach, Pink Palm
  - Taupe Paisley, Pink Giraffes, Olive Camels, Mocha Haze, Sunset Reef, Blue Maze
  - Mallorca, Festival del Mare, Almalfi (KAI's spelling), Mosaic Seashells, Capri Spritz, Blue Graffiti
  - Navy Whales, Midnight Bloom, Blue Aquatica, Navy Stingrays, Teen Shouki, Tipsy Sardine

  The four solids are Sage Green, Dusty Grey, Dusty Cherry and Baby Blue, each "(4 Way Stretch)".
- **Kids: 18 "Mini" swim shorts.** 15 share their print with an SS26 adult swim short:
  - Seaside Scribbles, Sunset Reef, Olive Camels, Yellow Zebra, Mosaic Seashells
  - Capri Spritz, Pink Polar, Espresso By The Beach, Navy Stingrays, Pink Starfish
  - Navy Whales, Blue Aquatica, Teen Shouki, Sky Clams, Pink Giraffes

  Mini Blue Elephants, Mini Navy Lobster and Mini Pink Monkeys have no SS26 adult counterpart.
- **Women's one-pieces: 35 pieces in 13 style names**: Perla, Kaia, Sade, Cala, Ayla, Gigi, Glaze, Isla, Nahla, Rimal, Antibes, Alara, Talia.
  - Colourways: Mocha 10, Black 7, Stone 4, Matcha 3, Olive 3, Ivory 3, Rust 2, Teal 1, Pear 1, Butter 1.
  - 33 give the composition 85% recycled polyester and 15% spandex. 19 write it as "85% Recycled Polyester, 15% Spandex" and 14 as "85% recycled polyester 15% Spandex". Direct (live site, 2026-10-16), from KAI's descriptions; the same on 2026-12-05. The other two (Olive Sade, Mocha Cala) had no description at all on 2026-12-05.
- **Bikinis: 4 style names sold as separates**: Zaria, Iris, Maya, Jouri, in Black, Teal, Mocha, Matcha and Butter.
- **Two names that the earlier draft could not find exist on the live site:**
  - Tipsy Sardine Swim Shorts: EGP 999, compare-at 1,699 on 2026-10-15.
  - Butter Isla One Piece: EGP 1,679, compare-at 2,399 on 2026-10-15. KAI's raw title is "Butter  Isla One Piece", with a double space (still so on 2026-12-05).

  Both were confirmed live through their `.js` endpoints. Re-checked 2026-12-05: Tipsy Sardine 999 / 1,999; Butter Isla 1,199 / 2,399. Direct (live site, 2026-12-05).
- **Older prints are still published outside SS26:**
  - Available: Fruit Salad Swim Shorts, Purple Octopus Swim Shorts.
  - Sold out: Funky Fish, Blue Bandana and Sky Penguins swim shorts.
  - The Funky Fish name also appears inside SS26, on the women's "Funky Fish Beaded Tank Top" in the homepage New Arrivals carousel (in October).
  - Re-checked 2026-12-05: the same availability for all five. Direct (live site, 2026-12-05).
- Interpretation: "Teen Shouki" reads as Egyptian Arabic for prickly pear. That is our reading; KAI does not explain it anywhere we found.

### Product copy

All Direct (live site, 2026-10-15), and the same on 2026-12-05 unless a line says otherwise:

- The copy is technical and specific. Festival del Mare Swim Shorts lists:
  - "100% Polyester fine mesh underwear lining"
  - "Custom Metal Engraved Drawcord (Nickel-Free)"
  - "Fabric is treated for protection against: Chlorine, Salt Water, and UV Rays"
  - "Mid-length slim fit cut"
  - "Made in Egypt"
  - "Model is 192 cm and 88 kg wearing size Medium"
- Men's swim sizes carry waist ranges, for example "XS (28-30)" to "3XL (40-42)" on Tipsy Sardine.
- The narrative copy repeats:
  - All 30 printed men's swim shorts open with the same paragraph ("Discover this seasons must-have swimwear for men with our premium mens swim shorts…"). The first paragraph's text is identical on all 30, both in the 15 October and the 16 October downloads. The earlier figure of 28 was wrong. Direct (live site, 2026-10-16).
  - The four "(4 Way Stretch)" solids open instead with a paragraph of their own, the same on all four ("Introducing our collection of 4-Way Stretch premium men's swim shorts…"). Direct (live site, 2026-12-05).
  - All 18 kids' shorts share one paragraph.
- **"Made in Egypt" appears on all 34 men's swim shorts and on no other SS26 product.** No SS26 product description mentions Cairo.
- Outside SS26, "Made in Egypt" appears on 141 more published products, all with KAI's product type "Swimwear". That makes 175 of 1,051 in the whole catalogue. Direct (live site, 2026-10-16), computed from products.json. Re-checked 2026-12-05: still 175 (34 + 141), now of 1,164.
- Many descriptions give no composition. Descriptions were re-read on 2026-12-05: 8 had changed (the four linen overshirt jackets now say "100% Pure Linen", and four women's knit shorts and polos say "100% Cotton"). After that re-read, **91 of the 374 SS26 products give no written composition**, down from 95. Most are sarongs (21), tanks (10), women's tops (9), skirts (8) and women's pants (7). Direct (live site, 2026-12-05), computed from catalog.live.json `descriptions`.

### The "Like Father, Like Son" line, verbatim

Direct (live site, 2026-10-15), https://kaicollections.com/products/mini-pink-polar-swim-shorts (Mini Pink Polar Swim Shorts, EGP 450.00, compare-at EGP 899.00, type "Kid's Swimwear"):

> Get ready for a splash of excitement with our stylish kids swim shorts! Designed for your little adventurers, these shorts are part of our "Like Father, Like Son" matching line, making it easy for you and your little guy to twin on the beach or pool. With playful patterns, bright colors, and comfortable fits, these shorts are the ultimate summer accessory for your mini adventurer.

Re-checked 2026-12-05: the paragraph is unchanged, word for word, and the type is still "Kid's Swimwear". The price is now EGP 350.00 (compare-at still EGP 899.00). Direct (live site, 2026-12-05).

All 18 SS26 kids' products contain the same "Like Father, Like Son" paragraph. An older collection titled **"Kids Like Father Like Son - SS25"** (`/collections/like-father-like-son`, published 2022-04-17) is still live. It pairs earlier prints such as Shark Tank, Royal Crabs, Navy Lobster, Pink Monkeys, Funky Fish and Navy Jellyfish. All Direct (live site, 2026-10-15); the same on 2026-12-05.

---

## 3. Positioning compared with what the site communicates

| KAI says | What the live site shows | Provenance |
| --- | --- | --- |
| Hawaiian *kai*, founded 2018, "designed and locally produced in Cairo" | The homepage's visible HTML text never mentions Cairo, Egypt, the Hawaiian meaning or 2018 (text inside images was not read). "About Us" is linked only from the footer; the header menu is Home · Men · Women · Kids · Sale · Stores. The story lives on one short page | Direct (live site, 2026-10-15); the same on 2026-12-05 |
| "premium swimwear and resort wear" | og:description says "Premium swim & ready-to-wear". The SS26 range is **28% swim**. The rest is ready-to-wear (linen, Tencel, knit, crochet, terry) plus sarongs, cover-ups and scarves. The homepage NEW ARRIVALS carousel opens with women's linen and Tencel pieces, not swim | Direct (live site, 2026-10-15) |
| Premium positioning | 84% of SS26 products are shown against a higher compare-at price, with a median 50% off. "Sale" is a top-level menu item, and the homepage has "LAST CHANCE / Shop sale" and "FEW PIECES LEFT" modules. Mid-October timing is a factor (Interpretation) | Direct (live site, 2026-10-15) |
| "for men, women, and children" | SS26 kids is 18 Mini swim shorts only, and their copy addresses "you and your little guy". The menu's Kids item has two entries: Kids Swimwear and Sale | Direct (live site, 2026-10-15); the same on 2026-12-05 |
| "local empowerment" / made in Cairo | In SS26, origin is stated only on the 34 men's swim shorts ("Made in Egypt"), not on linen, knitwear, women's or kids' pieces. Outside SS26 it appears on 141 older products of type "Swimwear" | Direct (live site, 2026-10-15); the outside-SS26 count is Direct (live site, 2026-10-16) |
| "modern coastal lifestyle" | Homepage lines: "Effortless, elegant, worn all summer" (SWIMWEAR banner), "Lightweight, breathable, made for summer." (Linens banner), "Pass by a store to try on the latest arrivals in person." (VISIT US). The hero text "RETREAT / NEW ARRIVALS" is part of the banner image. The announcement bar reads "International Shipping Available" | Direct (live site, 2026-10-15) |
| Named prints with character | The personality lives only in the names. Descriptions are shared boilerplate, and no print has a story or a print-level page | Direct (live site, 2026-10-15) |
| — | Season codes and working names reach the shopper:<br>• Men › Best sellers links to `/collections/ss26-mens-copy` and Women › Bestsellers to `/collections/ss26-womens-copy`.<br>• The top-level Sale item links to `/collections/black-friday-sale-ss25`. Its Men and Women entries link to `/collections/black-friday-sale-ss25-copy` and `/collections/black-friday-sale-ss25-copy-1`.<br>• Kids › Sale links to `/collections/kids-black-friday-sale-ss25`.<br>• A collection is titled "Kids Like Father Like Son - SS25". | Direct (live site, 2026-10-16), header links; all still so on 2026-12-05 |

Re-checked 2026-12-05, Direct (live site, 2026-12-05). The homepage has moved to the winter season:
- The Men and Women menus now have Winter and Summer groups. Winter links to `fw26-*` collections (`fw26-mens` lists 88 products, `fw26-womens` 46). Summer › Shop all still links to the SS26 collections above.
- NEW ARRIVALS now opens with women's knit zip sweaters. The SWIMWEAR banner is gone. A new banner image after NEW ARRIVALS carries the line "Effortless, elegant, worn all winter".
- The Retreat hero, the Linens banner with "Lightweight, breathable, made for summer." and the LAST CHANCE module are also gone. VISIT US now shows only the store photograph and "Find a Store", without the "Pass by a store…" line.
- Still there: "FEW PIECES LEFT", "International Shipping Available", and the footer.
- The October lines in the table above are KAI's own words on that date. The concept quotes some of them (see §7).

Interpretation: KAI's real differentiators are all present on the site but scattered:
- local manufacture, the founding idea in 2018 press
- a named-print system with humour (Tipsy Sardine, Olive Camels, Espresso By The Beach)
- matching father-and-son prints
- dense physical retail across Cairo and the coast

Day to day, the site leads with product grids and markdowns.

---

## 4. Store network (from /pages/store-list)

Direct (live site, 2026-10-15), https://kaicollections.com/pages/store-list. Re-checked 2026-12-05: every entry and heading below is unchanged, and Matcha Caesar's "Mobile:" field is still empty (Direct (live site, 2026-12-05)). Names follow KAI's wording. Stray spaces are tidied, and the ", North Coast" that KAI adds after most North Coast entries is left out under its heading. The page also publishes a mobile number for every own store except Matcha Caesar, whose "Mobile:" field is empty.

| Region (KAI's heading) | KAI stores |
| --- | --- |
| CAIRO, EGYPT | "(TEMPORARILY CLOSED) Cairo Festival City, New Cairo" · City Centre Almaza, Heliopolis, Cairo · Mall of Egypt, 6th of October, Giza · District 5 Mall, New Cairo, Cairo · Mall Of Arabia, Gate 3, 6th Of October, Giza |
| ALEXANDRIA, EGYPT | City Center Alex, Alexandria |
| NORTH COAST, EGYPT | Marassi The Hub · Mountain View Light House, Ras Hekma · Marassi, Beach Club House · Lakeyard, Hacienda Bay · Telal Beach, El Alamein · La Vista Bay East, El Dabaa · Kyma Beach, South Med, El Dabaa · Matcha Caesar, Sodic, Ras El Hekma |
| "READ SEA, EGYPT" (sic) | Habitat Destination, Soma Bay |
| STOCK LIST | Four Seasons Hotel - Sharm El Sheikh · Jay Store - Garden 8, New Cairo · Jay Store - Designa Mall, Alexandria · Jay Store - Diplo 3, North Coast · Surf Shop - Abu Tig Marina, El Gouna · Surf Shop - Senzo Mall, Hurghada · Wavy Swimwear - Soho Square, Sharm El Sheikh |

Totals: **15 KAI store entries** (5 Cairo, of which 1 is temporarily closed; 1 Alexandria; 8 North Coast; 1 Red Sea) and **7 stockist entries**. Direct (live site, 2026-10-15), counted; the same on 2026-12-05.

The two KAI pages disagree in places. All Direct (live site, 2026-10-15), and still so on 2026-12-05:
- About Us lists Cairo Festival City Mall as a flagship. The store list marks it "(TEMPORARILY CLOSED)".
- About Us names **Galeries Lafayette Dubai and Jashanmal Dubai**. The store list has **no UAE section**.
- The UAE store page (`kaicollections.ae/pages/stores`) cited in the earlier draft was unreachable on 15 and 16 October (Indexed (search engines, ≤2026-10-14)). So in October, UAE retail was confirmed only by KAI's own About Us wording.

Re-checked 2026-12-05: `kaicollections.ae/pages/stores` now loads. Direct (live site, 2026-12-05), kaicollections.ae:
- It is a separate Shopify store in AED ("KAI COLLECTIONS – Kai Collections AE"), on an older Pipeline theme (6.1.3).
- Under "Shop Our Flagship Store" it gives "Kai Collections - Lakeyard, Hacienda Bay, North Coast El Alamein, Egypt" and "Kai Collections - Marassi Beach Clubhouse, North Coast El Alamein, Egypt".
- Under "Stock List", UAE: "Galeries Lafayette - Dubai Mall, Dubai", "That Concept Store - Mall Of The Emirates, Dubai" and "MINIML - Dubai Hills Mall, Dubai". Kuwait: "It's Countless - Plaza Complex Hawalli, Kuwait".
- Its Egypt stockist list differs from the .com list: 0'Five (nine locations), Jay Store (three), Katana Wave in Dahab, Surf Shop in El Gouna and Billabong at Senzo Mall.
- It does **not** name Jashanmal. Galeries Lafayette Dubai is the only UAE name that both KAI sites give.
- Interpretation: given the older theme, the .ae page may not be kept up to date. Its list is dated evidence, not a current store network.

The homepage closes with a VISIT US module: a store photograph, the line "Pass by a store to try on the latest arrivals in person." and a "Find a Store" link. Direct (live site, 2026-10-15). Re-checked 2026-12-05: the photograph and "Find a Store" remain; the line is gone.

---

## 5. Press history

| Date | Outlet and headline | What it says about KAI | Check 2026-10-15/16 | Re-checked 2026-12-05 | Provenance |
| --- | --- | --- | --- | --- | --- |
| 18 Apr 2018 | Egyptian Streets: "Meet Kai Collections: The Premium Mens Swimwear Brand Defying Stigma", https://egyptianstreets.com/2018/04/18/meet-kai-collections-the-premium-mens-swimwear-brand-defying-stigma/ | Founder profile: Safadi "currently studying Business Management at McGill University"; the name "originates from the Hawaiian word ocean and references Cairo" | Unreachable (proxy refused) | **Loaded (200)**, re-read | Press (2018), re-read directly 2026-12-05. Before that, content Indexed (search engines, ≤2026-10-14) |
| 15 May 2018 | CairoScene: "Egypt's Newest Men's Swimwear Brand is Here to Up Your Sahel Game", https://cairoscene.com/Styled/Kai-Collection-Swimwear | Standfirst: "Locally designed and produced, Kai Collections is here to challenge international brands' dominance over the Egyptian men fashion market." Founder quotes on the devaluation and local production (§1). Safadi: "Our products and materials are made from scratch locally here in Egypt…" | **Loaded (200)** | **Loaded (200)**, quotes unchanged | Press (2018), re-read directly 2026-10-15 and 2026-12-05 |
| 5 Jul 2018 | CairoScene: "7 Best Men and Women's Egyptian Swimwear Brands of Summer 2018", https://cairoscene.com/Styled/Egyptian-Swimwear-Brand | Listed under MEN as "Kai Collection": "Locally produced and designed, Kai Swimwear boasts a large collection of cool patterns and slick material…"; "Prices: EGP 850/piece" | **Loaded (200)** | **Loaded (200)**, quotes unchanged | Press (2018), re-read directly 2026-10-15 and 2026-12-05 |
| 9 Aug 2018 | Flair Magazine: "Swim in Style with Egypt's KAI Collections", https://flair-magazine.com/2018/08/09/swim-in-style-with-egypts-kai-collections/ | Interview. Name = Hawaiian "beach and ocean" + "a short acronym for Cairo" + "the letter K, which goes with my name Karim" (quoted in full in §1) | Unreachable (proxy refused) | **Loaded (200)**, re-read | Press (2018), re-read directly 2026-12-05. Before that, content Indexed (search engines, ≤2026-10-14) |
| 7 May 2024 | Arab News: "6 regional brands for your summer swimsuits", https://arab.news/mwr2k (redirects to arabnews.com) | "The Egyptian brand is gearing up to launch its swimwear line soon. They have been teasing glamorous one-piece swimsuits and vibrant blue bikinis." The pieces teased are women's swim, so this need not conflict with the 2018 men's launch (Interpretation). Not used | Unreachable | **Loaded (200)**, re-read | Press (2024), re-read directly 2026-12-05 |
| 31 May 2024 | Enterprise: "Stressing over swimsuits? We got you", https://enterpriseam.com/egypt/2024/05/31/stressing-over-swimsuits-we-got-you/ | Swimwear round-up. KAI is #1 under MEN: "Hawaiian for ocean, sea, beach, seaside, seawater"; points fathers to KAI's matching "LikeFather, Like Son" section (Enterprise's spelling); "Prices for men's swim shorts range from EGP 840 to EGP 1.5k" | Unreachable | **Loaded (200)**, re-read | Press (2024), re-read directly 2026-12-05 |
| 5 Jun 2026 | Enterprise: "Your ultimate beach kit guide", https://enterpriseam.com/egypt/2026/06/05/your-ultimate-beach-kit-guide/ | "Locally manufactured"; "THE PRICE TAG- EGP 900-2.4k". That band is close to the swim full prices of EGP 799–2,399 at the 15 October snapshot (§2) | Unreachable | **Loaded (200)**, re-read | Press (2026), re-read directly 2026-12-05 |
| undated | Scoop Empire: "From Cairo to the coast: Egypt's trendiest swimwear brands", https://scoopempire.com/from-cairo-to-the-coast-discover-egypts-trendiest-swimwear-brands/ | Round-up mention | Unreachable | **Still unreachable**: `403`, a "Just a moment..." bot-check page | Press (year unknown). Content Indexed (search engines, ≤2026-10-14), not verified |

Stockist co-brand: a product titled "JAY X KAI - Men's Festival del Mare Swim Shorts" sold by Jay stores (https://jay-stores.com/products/ss26swm-213), as recorded in `research/search-index-snapshot.json`. Indexed (search engines, ≤2026-10-14). jay-stores.com was unreachable on 15–16 October, and no "JAY" product appears in KAI's own products.json (Direct (live site, 2026-10-15); still none on 2026-12-05). Re-checked 2026-12-05: the jay-stores.com page loads and carries that exact title, vendor "JAY X KAI", at EGP 1,699 (Direct (live site, 2026-12-05), jay-stores.com).

---

## 6. Channels

| Channel | Status | Provenance |
| --- | --- | --- |
| kaicollections.com (Shopify, EGP) | Live. Announcement bar "International Shipping Available". Footer: "Join the community / Be the first to discover new drops and special offers" email sign-up; links About Us, Stores, Refund policy, Shipping, Size Guide, Contact Us, FAQ, Terms of Service; payment marks labelled "American express", "Apple pay", "Master", "Visa" | Direct (live site, 2026-10-15); the same on 2026-12-05 |
| Online and in-store returns | Product pages state: "*International Orders Are Not Applicable for Exchange/Refund", "*Orders placed online can be exchanged in stores, however refunds can only be processed through our online sales channel by contacting our support team." and "*Orders purchased in stores can be exchanged online or in stores, but can only be refunded from any of our stores." | Direct (live site, 2026-10-15), Mini Pink Polar page; the same on 2026-12-05 |
| kaicollections.ae (UAE storefront) | **Unreachable on 15 and 16 October** (proxy refused, HTTP 000). At that time its existence and its `/pages/stores` page were known only from the earlier search snapshots. Re-checked 2026-12-05: it loads, as a separate Shopify store in AED with the description "Premium Swimwear & Resort Wear for Men & Women"; its store page is summarised in §4. UAE prices were not reviewed | Indexed (search engines, ≤2026-10-14); Direct (live site, 2026-12-05), kaicollections.ae |
| Instagram @kaicollections.eg | Linked from the footer. The contact page also names it in plain text ("DM us on Instagram: @kaicollections.eg"), without a link of its own. From here it **redirects (301, then 302) to Instagram's login page**, so posts, followers and captions were not checked. Same on 2026-12-05, when the login page also answered `429` | Direct (live site, 2026-10-16) for the link and the redirect; Direct (live site, 2026-12-05) |
| TikTok @kaicollections.eg · Facebook @kaicollections.eg | Linked from the footer. The contact page names the Facebook handle in plain text. Both were **unreachable** on 15–16 October (proxy refused). Re-checked 2026-12-05: Facebook redirects to its login page, so its content is still not checked. The TikTok profile loads: name "Kai Collections", bio "swim & ready-to-wear" / "Worldwide shipping", 4,963 followers and 110 videos in the page data | Direct (live site, 2026-10-15) for the links; Direct (live site, 2026-12-05), tiktok.com |
| LinkedIn (company page) | Unreachable on 15–16 October; answered `999` (blocked) on 2026-12-05 | Indexed (search engines, ≤2026-10-14) |
| Email and form | info@kaicollections.com; contact form protected by hCaptcha | Direct (live site, 2026-10-15); the same on 2026-12-05 |
| Physical retail | 15 KAI store entries + 7 stockists (§4); Dubai department stores named on About Us | Direct (live site, 2026-10-15); the same on 2026-12-05 |

---

## 7. Implications for the concept

These are interpretation, but each one rests on the measured facts above.

1. **Bring the story forward and quote it exactly.** The live homepage's HTML text never says Cairo, 2018 or *kai* = ocean. The concept's chapter 01 should quote About Us verbatim ("KAI - Hawaiian for: {noun} Ocean, sea, beach, seaside, seawater"; "designed and locally produced in Cairo") with a link. Founder details (Karim Safadi, the devaluation origin) must be attributed to CairoScene 2018 and not presented as KAI's own words. The Cairo/K-of-Karim reading of the name was labelled as Flair and unverified in October. Re-checked 2026-12-05: the Flair interview loads and gives the reading in Safadi's own words, so it can be quoted, attributed to Flair 2018. It is still not on KAI's own site.
   - Concept status, Repository (2026-12-05): chapter 01 (`src/home/Philosophy.tsx`) **paraphrases** About Us ("Kai is the Hawaiian word for ocean."). It does not yet quote it verbatim. It shows the Flair name reading (`FACTS.name`) as plain text. Its source line lists KAI About Us, CairoScene (2018) and Flair Magazine (2018) but does not say which statement comes from which source. Its pull quote "Effortless, elegant, worn all summer." is credited to "KAI, on its SS26 homepage" with the read date 2026-10-15 (`HOME_READ` in `src/data/brand.ts`). That dating is needed: on 2026-12-05 the live homepage reads "worn all winter" (§3). (This credit line was being edited in the working tree during the 2026-12-05 check; re-check it before quoting this item.)
2. **Keep "Made in Egypt" at the right level.** KAI makes the claim at brand level (About Us). At product level it appears in SS26 only on the 34 men's swim shorts; across the whole catalogue it is on 175 published products, all swimwear. Product pages in the concept should show "Made in Egypt" only where KAI's own page says it. Anywhere else, the brand claim should be attributed to About Us.
3. **Be truthful about departments.** SS26 kids means 18 Mini swim shorts, written for "your little guy". A "Three wardrobes" kids panel built on Mini/adult pairs (15 real SS26 pairs, e.g. Yellow Zebra) is accurate. Anything suggesting girls' swim or broader kidswear is not. The concept's chapter 04 kids panel pairs Mini Yellow Zebra with Yellow Zebra (`src/home/Departments.tsx`; Repository, 2026-12-05).
4. **Treat swim and linen as equals.** Swim and linen are each about 28% of SS26 (103 of 374 each), and KAI itself says "swim & ready-to-wear". The concept's chapter 03 doors (Swim / Linen / Resort / Knit, `src/home/Escape.tsx`) match the real assortment better than a swim-only story would.
5. **Use the naming systems KAI already has.**
   - 30 named men's prints, with Mini twins for the kids.
   - 13 one-piece style names and 4 bikini styles, in a consistent colour vocabulary (Mocha, Matcha, Butter, Stone, Ivory, Olive).

   The concept can give these names more presence (print-led browsing, style families). It must not invent print stories, because KAI publishes none.
6. **Present prices honestly.**
   - 84% of SS26 products are marked down, with a median of 50%, in an October snapshot. By 2026-12-05 most SS26 prices had dropped further (§2), so every price the concept shows must carry its snapshot date.
   - Show compare-at prices exactly as KAI lists them, dated.
   - Let editorial chapters lead with product and material rather than "sale".
   - "N sizes left" is backed by data: 106 in-stock items that come in more than two sizes have two or fewer left (final sync).
   - Concept status, Repository (2026-12-05): product cards show "2 sizes left" or "Last size left" under exactly that rule (`scarcity` in `src/components/ProductCard.tsx`). The product page lists every size KAI lists and shows the sold-out ones as disabled (`src/components/SizePicker.tsx`). KAI's own picker leaves sold-out sizes out instead (§2).
7. **Store locator.** Use the store-list page as the source of truth: 15 KAI entries and 7 stockists, with Cairo Festival City shown as temporarily closed and Matcha Caesar without a phone number. Show the Dubai stockists only as "named on KAI's About Us". Do not claim more UAE stores while kaicollections.ae cannot be checked. Re-checked 2026-12-05: kaicollections.ae now loads, but its store page names a different set of Dubai stockists (§4) and does not name Jashanmal. Any UAE name should therefore be credited to the page that gives it, with its date.
8. **Normalising the data is justified.** KAI's `product_type` field has 52 distinct values in SS26, several of which differ only in spelling. Its collection handles carry season codes, such as `ss26-mens-copy` and `black-friday-sale-ss25-copy`. Mapping these to clean categories is a real improvement. KAI's product handles should stay unchanged, so that every hand-off link opens the right page.
9. **Rights stay as stated in the README.** Repository (2026-12-05):
   - KAI's photographs and logo are referenced by URL from KAI's CDN (`src/data/media.ts`; the logo is `LOGO.src` on that CDN). No KAI photograph, logo file, site capture or film is committed.
   - Captures that show KAI's media are generated locally into git-ignored folders and delivered separately. These are the BEFORE captures, the film plates, the screenshots and the film.
   - When media is on, KAI's logo letters are drawn into the WebGL wordmark texture of the hero sea (`src/components/Seascape.tsx`). Product photographs sit in 2:3 stages.
   - Public hosting needs KAI's permission. A `VITE_KAI_MEDIA=off` build loads no KAI-hosted media: products fall back to labelled concept sketches, and the logo, including the one in the wordmark texture, falls back to a typeset stand-in. The build also deletes any local film plates and BEFORE captures from its output (`vite.config.ts`).
10. **Gaps resolved by the October checks:**
    - "Tipsy Sardine" and "Butter Isla" exist (SS26).
    - The store list was re-read.
    - The live nav, homepage modules and catalogue were confirmed.

    **Resolved by the 2026-12-05 re-check:**
    - The McGill and name-etymology press claims (Egyptian Streets and Flair re-read directly).
    - The JAY X KAI co-branded product (jay-stores.com re-read).
    - A UAE store list exists on kaicollections.ae, though it disagrees with About Us (§4).

    **Gaps that remain:**
    - KAI's brand guidelines, logo source files and colours
    - UAE pricing (kaicollections.ae loads but was not reviewed for prices), and which UAE store list is current
    - Instagram and Facebook content (login walls)
    - Scoop Empire's article (bot-check page) and LinkedIn (blocked)
    - Permission to use KAI's media
