# KAI COLLECTIONS — The Art of Escape · implementation report

Unofficial speculative concept by Omar Akram. Not affiliated with KAI Collections.
Repository `omarrakram/Concepts` · branch **`KAI`** · folder `kai-collections/` · first build 14–15 Oct 2026 · **production completion 15–16 Oct 2026** (direct access to kaicollections.com) · **review and QA pass 19 Oct – 5 Dec 2026** (§5a).

---

## 1. What changed in the production pass

The first build ran without access to kaicollections.com and was honest about it (search-index data, illustrative flats, a typeset wordmark, a text-view BEFORE). With access granted, every one of those stand-ins was replaced by the real thing — or retired:

| Before (first build) | Now |
| --- | --- |
| 56 products from search-engine snapshots, dated 2026-10-14 | **KAI's full SS26 assortment, 374 products**, read directly from KAI's Shopify storefront on 2026-10-15 (`npm run sync`); old snapshot kept as history and reconciled |
| No photography; illustrative garment flats | **1,732 KAI photographs** on every product surface; flats survive only as an optional, labelled **Sketch** view and as the image-failure / media-off fallback |
| Rendered material studies | **KAI's own close-up photographs** of seven cloths, with a ×3 loupe on the full-resolution file and that product's own composition |
| Rendered light studies in the journal | **KAI's campaign and product photographs** (16 images from KAI's SS26 homepage, 2026-10-15) in escape doors, departments, journal, lookbook, stores, mega menu |
| Typeset "KAI" wordmark | **KAI's official logo** (nav, menu, footer, finale, film) — and its KAI letters now stand on the WebGL horizon |
| Text-view BEFORE | **Genuine phone captures** of kaicollections.com (home, SS26 Mens Swimwear, Festival del Mare Swim Shorts), first captured 2026-10-15 and recaptured 2026-12-05 for the final film (§7) |
| `npm run sync` never exercised | Run, found broken, fixed (§3) |

## 2. Rights and the public repository

- KAI's logo and photographs are **referenced by URL** from KAI's own CDN — the files kaicollections.com itself serves (CORS `*`). None is stored in the repository; a unit test fails if git would commit any image, video or audio file other than the concept's own favicon.
- Anything that *captures* KAI's media is generated locally and **delivered separately**: BEFORE captures (`public/film/before/`, `output/before/`), film plates (`public/film/plates/`), site screenshots, the contact sheet and the MP4. The previously committed plates, screenshots, contact sheet and MP4 (from the first build) were removed from the tip of the branch, because the regenerated versions show KAI's photography. History was not rewritten.
- Committed text records instead: `research/before-capture.json` (URLs, time, viewports, titles, HTTP status), `output/video-verification.json`, manifests.
- `VITE_KAI_MEDIA=off npm run build` produces a build that requests nothing from KAI's CDN (verified: 0 requests across home, shop, product, lookbook, stores, sets; products show labelled sketches; the logo becomes a typeset stand-in that says it is not KAI's logo). Use it for any public hosting KAI has not approved. Since the review pass, that build also strips any locally captured film plates and BEFORE captures from its output and its `/showcase` says KAI's media is excluded, and its copy no longer claims photographs come from KAI's CDN.
- The concept stays labelled as unofficial everywhere (footer, film lockup, About). Not deployed.

## 3. `npm run sync` — run, verified, fixed

Bugs found by actually running it against the live store:

1. **It never reached the network.** Node's built-in `fetch` ignores `HTTPS_PROXY`; the script reported the site unreachable. It now re-runs itself with `NODE_USE_ENV_PROXY=1` when a proxy is configured. Browser scripts hand Chromium the proxy explicitly and keep loopback direct.
2. **Cents were guessed from magnitude** (`> 10000` ⇒ cents). Prices are now converted by payload shape (`.js` = integer cents, `products.json` = decimal strings).
3. **Composition regex swallowed prose** ("100% Washed Linen and a relaxed lounge f…", "100% Polyester fabric") and missed `70% Linen / 30% Cotton`. Rewritten with tests.
4. **Nested lists** (KAI wraps a whole list in one `<li>` on some pages) produced garbage lines — only innermost items are read now.
5. **A compare-at price lower than the price** (e.g. Black Tencel Pants 1,750 vs 1,599) was treated as a sale. Fixed.
6. It only refreshed the 56 curated handles (one 404). It now reads all published products and KAI's SS26 collection membership, checks every lead image resolves, tidies size-label whitespace, drops detail bullets that merely repeat fit/care, and reconciles the old snapshot.

A last step was added afterwards: it records the backdrop colour of square packshots (§4). It also runs alone as `npm run backdrops`, and was run that way on the 2026-10-15 snapshot without re-syncing, so prices and stock remain those of that date.

Result (2026-10-15): 1,051 published products → **374 SS26 products** (Men 181 · Women 175 · Kids 18), 308 with sizes available, 66 sold out, 1,732 photographs, 374/374 lead images resolving. Reconciliation of the old 56: 30 current SS26, 25 still published outside SS26 (not shown as current), 1 no longer listed.

## 4. Design pass around the photography

KAI shoots mostly 2:3 portraits — studio frames on light grey, and on-location frames full of terracotta and peach walls, pools, palms and sand. The concept's sea/sand/salt palette already sat in that light; the pass made the photographs the lead:

- Product stages follow KAI's 2:3 ratio (no cropped heads or hems); hover reveals KAI's second photograph; sold-out pieces desaturate; "New", "Sale" and "N sizes left" flags come from real data.
- KAI's square packshots (swim shorts, sarongs, scarves) are shown whole, letterboxed in their own backdrop colour, instead of having their sides cropped by the 2:3 stage. The colour comes from the photographs themselves: the sync reads the edge rows of all 77 square photos (70 flat — 62 of them KAI's #e3e3e3 studio grey; the 7 on-model linen-short crops keep the crop).
- Phone shop toolbar: the category row scrolls on its own line with size and the two toggles beneath it at full label width (they were squeezed into two- and three-line labels at 360–390 px), and the toolbar scrolls with the page on phones instead of pinning three rows of controls.
- Product page care: the piece's own care note where KAI gives one (62 products), plus the general "Care Instruction" block KAI's theme shows on every product page, quoted verbatim. (The first pass wrongly said KAI gives no care instructions for the other 312.)
- The WebGL hero now raises **KAI's own letterforms** out of the sea (CORS-clean texture from the logo PNG, rows 0–412 of 518); the film lockup completes the logo with the COLLECTIONS line cropped from KAI's own artwork rather than typesetting it.
- Escape doors and departments are opened by KAI's campaign photographs with a tide gradient for legibility; the kids panel pairs the Mini and grown-up Yellow Zebra photos.
- The Material Edit inspects KAI's own fabric close-ups; the builder lays KAI photos on the towel; the journal pairs KAI photographs with verbatim quotes and marks a product *Pictured* only when KAI uses that exact file on its page.
- Stores: KAI's store-front photograph beside the verified store list (26 locations incl. stockists; Cairo Festival City shown as KAI lists it, temporarily closed). The UAE stockists come from KAI's About Us page and, since 2026-12-05, from kaicollections.ae's "Stock List UAE" (Galeries Lafayette at The Dubai Mall, That Concept Store at Mall of the Emirates, MINIML at Dubai Hills Mall); Jashanmal Dubai is named on About Us but not on that list, and the concept says so.

## 5. Routes (all load directly and survive refresh)

`/` · `/shop` · `/shop/men` · `/shop/women` · `/shop/kids` · `/shop/swimwear` · `/shop/linen` · `/shop/resort` · `/shop/everyday` · `/shop/sets` · `/shop/new-arrivals` · `/shop/sale` · `/product/:handle` (374) · `/lookbook` · `/about` · `/stores` · `/showcase` (+ `?stage`, `?capture`, `?t=`, `?loop`) · 404.

## 5a. Review and QA pass (19 Oct – 5 Dec 2026)

An adversarial code review (site, scripts, honesty of claims, each finding re-checked by a second reviewer) and a screenshot audit of every route at 360/390/768/1024/1440 px found real defects. All were fixed, each with a test where testable:

**Site**
- **The media-off build blanked the homepage** (the outfit builder had no in-stock pieces without photos and threw). It now shows sketches; empty slots are skipped. A unit test renders the builder with media off.
- **Per-size prices were ignored**: KAI prices some sizes differently (e.g. 3XL of two reduced swim shorts at the full EGP 1,699). The product page, quick view, bag lines and subtotal now use the chosen size's price, and sale marks appear only when compare-at exceeds it.
- Search silently dropped sold-out pieces matched outside their name (/shop?q=kids showed 15 of 18).
- The film stage and the media-off build: see §2.
- The Material Edit "×3" loupe magnified ~1.1× off-centre; it is now a true ×3 of the point under the pointer.
- "Added — view bag" added a second unit; a swipe kept the previous photo's close-up; arrow keys from a sold-out size jumped to the wrong size; stale stored bag entries from the first build inflated the badge; a sold-out Lookbook piece was shown without a sold-out mark; one material slug was wrong.

**Scripts**
- The sync parser missed compositions after `<br data-…>` and "Male Model is …" lines. `npm run sync -- --descriptions-only` (new) re-read KAI's descriptions on 2026-12-05 and corrected 8 products (composition and model lines for the women's knit short/polo, model lines for the linen overshirts) without touching the 2026-10-15 prices, sizes or stock. Products without a written composition: 95 → 91.
- The sync now refuses to overwrite the catalog when a department collection comes back empty or the store cannot be read; fixture runs write only to `.cache/`.
- Captures: BEFORE pages must answer HTTP 200 and a pass is published only when it fully succeeds; plates and screenshots fail when a photograph did not load (checked on the network, since the site swaps a failed photo for a sketch); the plate manifest is written only after a clean capture.
- Backdrop sampling keeps a photograph's backdrop when it cannot be read; the preview server no longer leaves orphans; the browser launcher passes proxy credentials; verify-video honours `FFMPEG`/`FFPROBE`; manifests no longer claim checks that did not run.

**Visual** (screenshot audit)
- The Horizon's chapter text drifted off the left edge and under the product cards at 768–1024 px (now a tablet layout; text stays in the gutter).
- The phone time rail truncated into garbled labels.
- Prices broke between "EGP" and the amount.
- The phone builder bar covered half a card.
- Low-contrast hero kicker, concept chip, rail and Atlas labels.
- The finale button vanished in the sun glint; 768 px department panels clipped "Shop women"; mobile-menu links were 14 px tall.
- The nav's blur never applied (minifier kept only the `-webkit-` declaration).

## 6. Testing

All run on 2026-12-05, on the final code, in this repository and again in a clean checkout of the pushed branch (`git archive` of `origin/KAI`, fresh `npm ci`, no local plates or captures).

| Check | Result |
| --- | --- |
| `npm run typecheck` (TypeScript strict) | clean |
| `npm test` (Vitest) | **48 / 48**: catalog contract and reconciliation, sync parser (incl. `<br data-…>`, "Male Model" lines), sync sanity checks, `--descriptions-only` (field-only replacement, refusal on an empty read), shop logic, per-size prices, search incl. sold-out pieces, size stepping, stored-state restore, editorial references in stock or marked sold out, material slugs, the outfit builder with media off, rights hygiene (no image, video or audio file that git would commit except the favicon) |
| `npm run build` | passes; JS 768 kB (178 kB gzip), CSS 64 kB (14 kB gzip), film split into its own chunk |
| `npm run test:e2e` (Playwright, desktop 1440 + touch phone 390) | **84 / 84** in the working copy (film capture stage seeks real plates) and **84 / 84** in the clean checkout (film stage shows its "not part of this build" message) |
| Widths | every route at **360, 390, 768, 1024, 1440 px**: visible, no horizontal overflow, no console or page errors (E2E) |
| Accessibility | axe WCAG 2 A/AA: no serious or critical violations on `/`, `/shop/women`, a product page, `/shop/sets`, `/lookbook`, `/about`, `/stores`; axe colour contrast (no serious failures) on the women's shop and a product page, excluding the photo-backed page head and sketch captions; keyboard paths for search, size picker, menu and drawers |
| `VITE_KAI_MEDIA=off` build | **0** requests to kaicollections.com or cdn.shopify.com across `/`, `/shop`, `/shop/women`, `/shop/sets`, a product page, `/lookbook`, `/about`, `/stores`, `/showcase`; no page errors; homepage and builder render; `film/plates` and `film/before` hold only `.gitkeep` although this machine has local captures |
| Visual audit | every route captured at all five widths plus menu, search, quick view and bag states (local screenshots, not committed). The homepage audit at all widths found the defects listed in §5a, all fixed and re-checked by screenshot; the automated audit of the other pages was cut short by usage limits, so those pages rely on the E2E width checks and a manual review of the 8 delivery screenshots |
| Rights / secrets scan of tracked files | only `public/favicon.svg` (the concept's own); no tokens, keys or credentials; no files outside `kai-collections/` changed except one index line in the repository's root README (from the first build) |
| Film | 13 / 13 verification checks (§7) |

## 7. Film

`output/kai-before-after-16s.mp4` — **delivered separately, not committed** (it shows KAI's photography and live captures of kaicollections.com). Final render 2026-12-05 from the reviewed build: BEFORE recaptured, plates recaptured (`npm run render -- --plates`, 16 plate groups, every photograph checked to load), 960 frames rendered headless through `/showcase?capture` in about 90 s, encoded in about 46 s; re-rendered once more after the homepage quotes and photo credits were dated (§9). (The first-session render of 2026-10-16 was lost with that cloud machine; see §9.)

| Check (`npm run verify:video`, 2026-12-05T11:01:09Z) | Result |
| --- | --- |
| Duration (container / video / audio) | 16.000 s / 16.000 s / 16.000 s |
| Frames · rate | 960 · 60/1 |
| Size | 1080 × 1920 (9:16) |
| Video | H.264 High, yuv420p, ≈12.5 Mbit/s, faststart (moov first) |
| Audio | AAC, 48 kHz stereo, ≈192 kbit/s — synthesised in `scripts/make-audio.mjs` |
| Black stretches · frozen stretches | none · none |
| File | 25,517,175 bytes (24.3 MB) |

All 13 checks pass; the full record is `output/video-verification.json`, the contact sheet (24 frames) is `output/showcase-contact-sheet.png` (local only).

- **BEFORE (0–2.8 s) is genuine footage**: phone captures (432 × 768 CSS px at 2.5×) of kaicollections.com's homepage, SS26 Mens Swimwear and Festival del Mare Swim Shorts, captured 2026-12-05 with `npm run capture:before` (all HTTP 200; prices in EGP chosen in KAI's own currency selector; record in `research/before-capture.json`). It shows the site as it was that day: the winter new drop on the homepage, swim shorts at EGP 999 (was 1,999), and KAI's floating currency selector over the product price. Each page is one tall capture scrolled in the film, so KAI's sticky header appears once, as on the phone. Desktop captures at 1440 × 900 (first screen + long page) are in `output/before/` for review — local only.
- **AFTER** is the finished concept: live components rendered at `t` (the sea, KAI's logo letters on the horizon, The Horizon with KAI's photographs) and plates photographed from the built site (homepage, wardrobes, Women shop, Black Sade One Piece product page, size, bag, Builder, Journal, Atlas). Its prices are the concept's 2026-10-15 snapshot, as its product pages say. Storyboard and timings unchanged (`output/video-storyboard.md`).

## 8. Deployment readiness

`vercel.json` (Vite, `npm ci`, `npm run build`, `dist`, SPA rewrite excluding `/assets/` and `/film/`, immutable asset caching, `noindex`). No backend, no secrets, no localhost URLs in the bundle. Root Directory `kai-collections`; add `VITE_KAI_MEDIA=off` unless KAI approves public use of its media. `/showcase` on a clean checkout explains that the film is delivered separately, and in a media-off build that KAI's media is excluded. **Not deployed** (no authorisation).

Bundle: JS 768 kB (178 kB gzip) — of which the 374-product catalog is the largest part — CSS 64 kB (14 kB gzip); film code split into its own chunk.

## 9. Known limitations

- Prices and availability are a snapshot (2026-10-15), not live; the site says so on every product page. Re-run `npm run sync` to refresh (between two syncs five hours apart, 14 products changed price or stock). A re-check on 2026-10-19 found prices unchanged on the film's pieces but sizes moved: Black Sade One Piece M (38) has sold out (the film's XS (34) is still available), and Festival del Mare M (32-34) and Yellow Zebra L (34-36), sold out in the snapshot, now show as available. The snapshot was kept, because the film, research and this report all describe it. By 2026-12-05 the drift is larger: Festival del Mare is EGP 999 (was 1,189) and Black Sade One Piece EGP 1,199 with only XS (34) left. The film's BEFORE (captured 2026-12-05) shows KAI's prices of that day; its AFTER shows the concept's 2026-10-15 snapshot.
- 91 products have no written composition on KAI's page; the concept shows the fabric named in the title and says the composition is not stated.
- Public hosting of KAI's photographs and logo needs KAI's permission (use `VITE_KAI_MEDIA=off` otherwise).
- kaicollections.ae could not be reached on 2026-10-15; on 2026-12-05 it answered, and only its stores page was read (UAE stockists, above). Instagram and Facebook redirect to a login wall from this environment; social content is not audited directly.
- KAI's homepage has moved from SS26 to FW26 since the concept was built. The three homepage lines the concept quotes and the 16 campaign photographs it uses are now labelled as KAI's SS26 homepage of 2026-10-15; 15 of those photographs are no longer on KAI's homepage but are still served from KAI's CDN (all checked on 2026-12-05).
- Live availability has moved well away from the snapshot: on 2026-12-05 only 212 of the 374 products had a size available (308 in the snapshot).
- KAI's currency widget converts prices by the visitor's IP location (USD from this machine); the BEFORE capture selects EGP in KAI's own selector, as a visitor in Egypt would (`--currency=auto` leaves it alone).
- The first-session media (2026-10-15 BEFORE captures, the 2026-10-16 MP4, screenshots) were lost with a replaced cloud machine, since by design they were never committed; they were regenerated on 2026-12-05 (§7).
- WebGL in headless/software renderers is slow; real GPUs render it in milliseconds. A CSS-gradient fallback covers browsers without WebGL.

## 10. Git delivery

Repository `omarrakram/Concepts`, branch **`KAI`** only, with normal pushes. Nothing was force-pushed or merged, `main` was not touched, and no other branch was created. Commits are authored `Claude <noreply@anthropic.com>`. Every change is inside `kai-collections/`, apart from one index entry in the repository's root README from the first build.

| Commit | |
| --- | --- |
| `298ea3c`, `bc612d4` | First build (14–15 Oct) |
| `85162c1` | Production pass: live catalog, KAI photography and logo, live BEFORE, rights separation |
| `bb6744a`, `7a36fe5`, `1eaec3e` | Research fact-checks begun; film-stage fix for SPA hosts; snapshot drift recorded |
| `7fe6710` | e2e falls back to a preinstalled Chromium |
| `fe61a4c` | Review fixes in the site (§5a) |
| `2911910`, `e313085` | Script hardening (checkpoint, then completed) and the `--descriptions-only` refresh |
| `d793808` | Visual fixes at every width; BEFORE recaptured in EGP |
| `497c04b`, `212190b`, `3d4b019` | Storyboard, film record, testing results |
| `f423c9e`, `c9298dc` | SS26 homepage material dated; UAE stockists; brand audit, sources and current-site audit fact-checked |

Each push was confirmed with `git ls-remote origin refs/heads/KAI` matching the local `HEAD`. A clean checkout of the pushed branch (`git archive`, `npm ci`) typechecks, passes the unit tests, builds, and passes the E2E suite (§6). The final commit SHA, which this file cannot contain, is given in the delivery note.
