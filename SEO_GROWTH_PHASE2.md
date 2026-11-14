# SEO Growth Phase 2: Local SEO and Google Search Growth

**Status:** **Step A implemented locally** on branch `seo-phase2-step-a` (commits `14b2c31`, `7af82d5`, `9ea07a1`; see `IMPLEMENTATION_PROGRESS.md` §11). Not merged, pushed or deployed. Steps B–F await approval or client facts. No hosting, redirect, DNS or Cloudflare setting has been changed.
**Prepared:** 2026-11-14, on branch `mobile-booking-phase1` at `597e09e` (nothing merged, pushed or deployed).
**Goal:** more qualified inquiries and confirmed paid rides from Google Search, measured as booking requests and calls from organic and Maps traffic, not as traffic alone.

**Inputs:** `DEDHAM_WEBSITE_AUDIT.md` (IDs TECH, LOC, PERF, A11Y), `CLIENT_ACQUISITION_PLAN.md` (IDs D, E, G, H) and `IMPLEMENTATION_PROGRESS.md`; the current source; a fresh production build; read-only requests to the live site on 2026-11-14.

**Limits of this review:**
- No access to Google Search Console, Google Business Profile, Google Ads or GA4. Query, impression and click-through figures are therefore **not** quoted; section 7 explains how to get them.
- No keyword volumes are quoted. The keyword map (section 10) ranks by booking intent; volumes should be pulled from Search Console and Keyword Planner before the content work.
- Distances, landmarks, prices, service coverage, reviews and operational policies are **not** added or changed here. Where content needs facts, the fact is listed as a client question (section 12).

---

## 0. The 5 highest-impact improvements (approval requested)

| # | ID | Change | Why it ranks here | Effort | Needs client facts? | Needs hosting change? |
|---|---|---|---|---|---|---|
| 1 | SEO-01 | Put every page's prerendered content **inside `<main>`** instead of in a hidden block after the footer | Affects all 35 pages; content is invisible to crawlers that do not run JavaScript; one-line fix | XS | No | No |
| 2 | SEO-02 | **One URL per page**: 301 `/page` → `/page/` at the edge, and make schema and machine-readable URLs match the canonicals | Every page is served at 2 URLs with status 200 on the live site | S | No | **Yes (Cloudflare rule, approval needed)** |
| 3 | SEO-03 | **Internal links to the money pages and to the booking form** (homepage area list, service cards, Services page, town and route pages, navigation) | The homepage body links to only 2 pages; the 14 town pages and 12 route pages are linked only from the footer hubs and from each other | S | No | No |
| 4 | SEO-04 | **Resolve the Dedham cannibalisation and make the 14 town pages genuinely local** (no new town pages) | Town pages are 45–78% identical after the town name is removed; `/dedham-taxi/` targets the same query as the homepage | M | **Yes** | No |
| 5 | SEO-05 | **Add one Logan Airport car service page** (`/logan-airport-car-service/`) for the highest-intent generic airport searches | No page targets "Logan airport car service / taxi"; every route page is framed "Logan → X" | M | **Yes** | No |

Items 1 and 3 can be built and tested immediately. Item 2 needs your approval for one Cloudflare redirect rule, plus a small code change. Items 4 and 5 need verified facts from the client before any copy is written.

Each item is specified in full below: files, current problem, proposed solution, expected impact on qualified inquiries, risk, validation and rollback.

---

## 1. Verified current state

### 1.1 Titles, descriptions, H1s and canonicals (built HTML, 35 pages)

| Check | Result | Notes |
|---|---|---|
| Unique `<title>` per page | **Pass** (35/35) | Lengths 45–92 characters. `/services/` (92) and `/boston-cruise-terminal-transportation/` (85) will be truncated in results. |
| Unique meta description | **Pass** (35/35) | 12 route descriptions are 195–247 characters and will be truncated; the town descriptions (155–162) fit. |
| Description accuracy | **Issue** | Every route page, including Gillette Stadium and the cruise terminal, says "flight-tracked" (generated in `landingPages.js:64`). That is irrelevant for a stadium ride. |
| One visible H1 | **Mostly pass** | `/services/` uses a visually hidden H1 (`sr-only`, audit TECH-06). `/about/` H1 "Reliable Luxury Taxi & Livery Service" names no place. |
| Canonical tag | **Pass** (35/35) | Absolute, `https`, trailing slash, matches the sitemap. Also correct on the live no-slash duplicates. |
| `robots` meta | **Pass** | `index, follow`; `404.html` is `noindex, follow`. |
| Sitemap | **Pass, one weakness** | 35 URLs, all canonical, all 200 live. `lastmod` is the build date on every URL (audit TECH-07), so Google learns to ignore it. |
| `robots.txt` | **Pass** | Allows everything and lists the sitemap. No change needed. |
| Open Graph | **Weak** | One shared WebP `og:image` for all pages, no width/height/alt (audit TECH-05). Low search impact; matters for shared links. |
| Main content in HTML | **Fail: see SEO-01** | The H1 and body text are in the HTML, but outside `<main>`, inside `<div hidden>` after the footer. |

### 1.2 Live URL behaviour (Render behind Cloudflare, checked 2026-11-14)

| Request | Status | Expected |
|---|---|---|
| `/norwood-taxi/` | 200 | 200 |
| `/norwood-taxi` (and every other page without the slash) | **200, identical body** | 301 → `/norwood-taxi/` |
| `/index.html` | **200** (homepage copy) | 301 → `/` |
| `/limo-service`, `/terms-and-conditions` | 301 → `/services/`, `/terms/` | OK (set in the Render dashboard, not in the repo) |
| `http://` and `www.` | 301 → `https://dedhamairporttaxi.com/` | OK |
| Unknown URL | 404 | OK |
| `/NORWOOD-TAXI/` | 404 | OK (no case duplicates) |
| HTML cache | `max-age=0, s-maxage=300`, `cf-cache-status: HIT` | OK |
| Hashed JS/CSS/images | `max-age=0` | Should be 1 year `immutable` (audit TECH-02) |

The repo's `public/.htaccess`, `public/_redirects` and `vercel.json` are not used by Render.

### 1.3 Internal links (from `<main>` of the built pages)

| Page | Links in the main content | Links to `/contact/` in main |
|---|---|---|
| `/` | 2 (`/contact/`, `/services/`) | 1 |
| `/services/` | 1 | 3 (the panel buttons) |
| `/about/` | 1 | 1 |
| `/contact/` | 1 | — |
| Each town page | 11 (breadcrumb, 8 sibling towns, hub, `/contact/`) | 1 |
| Each route page | 11 (same pattern) | 1 |
| `/service-areas/`, `/routes/` | 14 and 12 | 0 |
| `/safety/`, `/terms/`, `/privacy/` | 0 | 0 |

- The homepage section "Our Service Areas" lists 37 town names **as plain text**. None of the 14 towns that have a page is linked.
- The top navigation is HOME · ABOUT · SERVICES · CONTACT · SAFETY · TERMS & CONDITIONS. The hubs are reachable only from the footer.
- Town pages link to the **first 8** siblings in array order (`LandingPage.jsx:16-18`), so they almost all link to the same towns (Dedham through Milton, plus Wellesley from those 8 pages). **Medfield, Dover, West Roxbury, Roslindale and Hyde Park receive no link from any other town page.** Their only internal link is from `/service-areas/`. Route pages have the same pattern: **Portland, Gillette Stadium and the cruise terminal receive no link from any other route page**, only from `/routes/`.
- No internal link uses a no-slash URL (pass).

### 1.4 Structured data

| Page | Types emitted | Issues |
|---|---|---|
| `/` | `TaxiService` (`@id …/#taxi-service`), `FAQPage` | `areaServed` is the 37-name list that disagrees with the town pages (audit LOC-01). `sameAs` is a Maps *search* URL, not the listing. No `geo` (correctly left out until the coordinates are confirmed). |
| `/about/`, `/contact/` | `AboutPage`/`ContactPage` with a **separate anonymous `Organization`** | Splits the business into several entities (audit TECH-03). `/about/` repeats the unconfirmed "15+ years" claim. |
| `/services/` | 3 × `Service` (Airport, Corporate, Special Events) | The visible page shows Point to Point, Night Out and Hourly Limo, so the schema does not describe the page. |
| Town and route pages | `Service`, `BreadcrumbList`, `FAQPage` | 2 URLs per page **without the trailing slash** (the `Service.url` and the breadcrumb items). |
| `/service-areas/`, `/routes/` | none | Could carry an `ItemList` and a breadcrumb. |
| All | — | No `aggregateRating` is emitted (correct: no verified numbers yet). |

---

## 2. Top 5 in detail

### SEO-01: Put each page's content inside `<main>` in the prerendered HTML

- **Files:** `src/entry-server.jsx` (one option added to `prerender()`); `scripts/check-dist.mjs` (a new build check so it cannot come back).
- **Current problem:**
  - React 19's static `prerender()` "outlines" large Suspense boundaries. Because every route is inside `<Suspense>` (`src/App.jsx:107`), each built page ships `<main><template id="B:0"></template></main>`, then the footer, then the whole page body (H1, text, FAQ, links) inside **`<div hidden id="S:0">`** after the footer. An inline script moves it into `<main>` when it runs.
  - This is on **all 35 live pages** (checked on `/norwood-taxi/`; the same in every built page).
  - For Google the effect is probably small: Google renders JavaScript and indexes the final page. But crawlers that read the HTML without running scripts, and the first, HTML-only processing pass, see the body text in a hidden element after the footer, with the H1 at the end of the document. That includes link-preview bots and the AI and answer-engine crawlers that increasingly send referral traffic.
  - The whole value of the existing prerender work (`SEO_FIXES.md`) is that crawlers get the full page without JavaScript. Today they get it hidden.
- **Proposed solution:** pass `{ progressiveChunkSize: Number.POSITIVE_INFINITY }` as the second argument to `prerender()` in `src/entry-server.jsx`. React then writes the completed content directly inside `<main>`. Add a check to `scripts/check-dist.mjs` that fails the build if any page contains `hidden id="S:` or has no `<h1>` inside `<main>`.
  - Prototype result (scratch copy, not the repo): with the option set, the 4 sampled pages render `<main><!--$--><section…` with the H1 inside `<main>`, and no hidden block.
- **Expected impact on qualified inquiries:**
  - Indirect but site-wide. Every town, route and service page becomes fully readable in plain HTML, in the right order, for all crawlers.
  - It removes a risk that would undermine every content improvement in SEO-04 and SEO-05.
  - **Lab performance (measured, mobile emulation with 4× CPU slowdown and a slow-4G profile):** layout shift (CLS) fell from **about 0.89 to about 0.01–0.02** on every page measured, and town-page LCP roughly halved. See section 6.1.
- **Risk:** low.
  - Hydration has to accept the server HTML as before. React hydrates a completed boundary the same way; the lazy page chunk loads and attaches.
  - The risk is a hydration mismatch or a flash. The existing browser suite checks for console and hydration errors on all 10 page and size combinations, so a regression would be caught.
- **Validation:**
  1. `npm run build`, `npm run check` (with the new assertion).
  2. Form contract identical, and the 16-check browser suite (no hydration warnings, same EmailJS payload and analytics events).
  3. View-source of 3 page types: the H1 sits inside `<main>`, and there is no `hidden id="S:0"`.
  4. After deploy: URL Inspection → "View crawled page" in Search Console shows the H1 in the HTML.
- **Rollback:** revert the one commit. The output then returns to the current form.

### SEO-02: One URL per page

- **Files:**
  - Repo:
    - `src/data/schema.js` (route every schema URL through a trailing-slash helper)
    - `public/ai-catalog.json`, `public/.well-known/ai-catalog.json`, `public/.well-known/ard.json` (they use no-slash URLs; audit TECH-10)
    - `scripts/postbuild.mjs` (sitemap `lastmod`)
    - optionally label `public/.htaccess`, `public/_redirects` and `vercel.json` as unused
  - Outside the repo (**approval needed**): one Cloudflare redirect rule, or equivalent rules in the Render dashboard.
- **Current problem:**
  - All 35 pages answer with 200 both with and without the trailing slash, and `/index.html` answers 200 with the homepage.
  - The canonical tags limit the damage, but the problems remain:
    - Links and shares to the no-slash form split signals.
    - Google may spend crawl budget on duplicates.
    - Analytics and Ads reports show two URLs per page.
    - Every town and route page's own schema points to the non-canonical URL. The schema `Service.url` and breadcrumb items are without the slash on 26 pages, and the About, Contact, Services, Safety and Terms schemas likewise.
  - The repo's trailing-slash rules (`.htaccess`, `vercel.json`) are for hosts that are not used.
- **Proposed solution:**
  1. **Edge rule (preferred, one rule, approval required).** Cloudflare → Rules → Redirect Rules → *Single Redirect*:
     - When: `(http.host eq "dedhamairporttaxi.com" and not ends_with(http.request.uri.path, "/") and not http.request.uri.path contains ".")`
     - Then: dynamic redirect to `concat("https://dedhamairporttaxi.com", http.request.uri.path, "/")`, status **301**, **preserve query string** (so `gclid`, UTMs and `?coupon=` survive).
     - A second rule: `/index.html` → `/` (301).
     - Unknown paths without a slash get one extra hop and then the real 404, which is harmless.
     - If `ends_with()` is not available on the account's plan, use an explicit list instead: `http.request.uri.path in {"/about" "/services" "/contact" …}`, generated from the same route list as the sitemap (35 paths). It works on every plan and cannot touch assets.
  2. **Render alternative.** Add one redirect rule per route (generated from the route list) in the Render dashboard. Render documents that its rules do not apply where a file exists. `/norwood-taxi` is a directory, not a file, but this must be tested on a Render preview first. The Cloudflare rule avoids that uncertainty.
     - A `render.yaml` in the repo only takes effect if the service is managed as a Render Blueprint, so adding one would change nothing on its own.
  3. **Repo changes (no hosting impact):**
     - Make every schema URL end in `/`.
     - Generate one `ai-catalog.json` from the route list with slash URLs, and remove the two duplicate copies.
     - Set `lastmod` from the last git commit date of the page's data, or drop it.
- **Expected impact on qualified inquiries:**
  - Modest and indirect: signals are consolidated onto one URL per page, crawl budget goes to the real pages, and reports are cleaner.
  - The redirect also protects ad landing pages from two-URL reporting confusion.
- **Risk:**
  - Edge rule: low if the expression excludes files (anything with a `.`) and preserves the query string. If it were mis-scoped it could redirect assets. The validation list below covers that.
  - Repo changes: none for users; schema only.
- **Validation:**
  1. Before enabling: run the checks below with the rule in *preview*, or enable it and test immediately.
  2. With curl (`-I`):
     - `/norwood-taxi` → 301 `/norwood-taxi/`; `/norwood-taxi?gclid=x` → 301 `/norwood-taxi/?gclid=x`
     - `/norwood-taxi/` → 200; `/` → 200; `/index.html` → 301 `/`
     - `/sitemap.xml`, `/robots.txt`, `/assets/<file>.js`, `/images/hero-640.webp` → 200 (no redirect)
     - `/limo-service` → still one 301 to `/services/`, not a chain (it may become 2 hops if the Render rule runs after Cloudflare; if so, add `/limo-service` and `/terms-and-conditions` to the Cloudflare rule list directly)
     - `/nope` → 301 `/nope/` → 404
  3. Rich Results Test on one town page: the breadcrumb URLs end in `/`.
  4. In Search Console after 2–4 weeks: Pages → "Alternate page with proper canonical tag" count trends down.
- **Rollback:** disable the Cloudflare rule (instant). Revert the repo commit.

### SEO-03: Internal links to money pages and to the booking form

- **Files:**
  - `src/sections/ServiceAreas.jsx`, `src/data/serviceAreas.js` (homepage area list)
  - `src/sections/HomeServices.jsx`, `src/data/services.js` (service cards)
  - `src/pages/Services.jsx` (links to the hubs)
  - `src/pages/LandingPage.jsx` (sibling selection and a second CTA)
  - `src/components/Navbar.jsx` (**changes the navigation; approval needed** because Phase 1 asked to preserve it)
- **Current problem:** see section 1.3.
  - The homepage, the strongest page, passes no link value to any town or route page.
  - Visitors who land on the homepage from "Norwood airport taxi" cannot click "Norwood".
  - Every town page links to the same 8 siblings, so 5 town pages get far fewer internal links.
  - The Services page ("Airport Transfers" in the title) has no link to any airport route.
  - Town and route pages have one booking button near the top and none after the FAQ, which is where a reader who scrolled is ready to act.
- **Proposed solution:**
  1. **Homepage "Our Service Areas":** render the towns that have a page as links to `/<town>-taxi/`. The others stay plain text. This depends on SEO-07 for the list itself. Add a "See all service areas →" link to `/service-areas/` and "Airport routes →" to `/routes/`. Same visual style; only an underline on hover.
  2. **Homepage service cards:** "Airport Transfers" → the Logan page (SEO-05) or `/routes/` until it exists. "Corporate" and "Special Events" → `/services/`.
  3. **Services page:** under each panel, add one text link ("Airport routes we cover" → `/routes/`; "Towns we serve" → `/service-areas/`).
  4. **Town pages:** replace "first 8 siblings" with the **geographically nearest 6** (a `nearby` list per town in `locations.js`). Every town then gets a fair share of links and the links make sense to the reader. Add a closing CTA block after the FAQ: "Need a ride from Norwood? [Request a Ride] or call 781-777-8033". Use the same labels as the hero ("Request a Ride", which also fixes the "Book a Ride" mismatch noted in Phase 1).
  5. **Route pages:** link the TF Green page and the Gillette page from town pages only where the copy already mentions them. Every town page's highlights already mention TF Green (PVD), so they link to it. Walpole's blurb mentions Gillette Stadium, so it links to the Gillette page.
  6. **Navigation (approval needed):** HOME · SERVICES · AIRPORT ROUTES · SERVICE AREAS · ABOUT · CONTACT. Safety and Terms move to the footer only (they are already there). This is acquisition plan item E3.
- **Expected impact on qualified inquiries:**
  - Town and route pages start receiving homepage link equity, which typically lifts their rankings for "[town] taxi / car service to Logan" queries. These are bottom-of-funnel searches.
  - The second CTA gives readers who reached the end of a page a direct path to the form instead of the footer.
  - Measure: clicks to `/contact/` from town and route pages (GA4 path exploration), and organic impressions and position per town page in GSC.
- **Risk:** low.
  - Copy and links only; no change to the form, the integrations or the tracking.
  - The navigation change is visible on every page, hence the separate approval.
  - The homepage area list must not link to towns without a page (it would create 404s), so the link list is generated only from `locations.js`.
- **Validation:**
  1. Build and check.
  2. Inventory script: every town page has ≥ 3 inbound internal links from other pages (today Medfield, Dover, West Roxbury, Roslindale and Hyde Park have fewer); 0 broken internal links; all links end in `/`.
  3. Browser suite, plus screenshots at 360/390/768/1280 for the homepage area list and the town page CTA.
- **Rollback:** revert the commit (data and JSX only).

### SEO-04: Resolve the Dedham overlap and make the town pages genuinely local

- **Files:**
  - `src/data/locations.js` (new verified fields per town)
  - `src/data/landingPages.js` (the town template, the Dedham title/H1/description)
  - `src/pages/LandingPage.jsx` (render the new sections)
  - `src/data/rates.js` (only if the client supplies real prices)
- **Current problem:**
  - **Near-duplicate pages.** Compared after removing the town name, the 14 town pages share **45–78%** of their 5-word sequences (median 63%). The most similar pairs:

    | Pair | Shared |
    |---|---|
    | Dover / Medfield | 78% |
    | Medfield / Walpole | 75% |
    | Needham / Westwood | 73% |
    | Hyde Park / Roslindale | 72% |
    | Hyde Park / West Roxbury | 72% |

    Only the one-sentence blurb, 3 landmarks and the distance and time differ. Each page has about 255–270 words in its main content. Google's guidance treats sets of near-identical location pages as possible doorway pages. They tend to be crawled but not indexed, or indexed and not ranked.
  - **Dedham overlap.** The homepage targets "Dedham Airport Taxi & Car Service | Logan Airport Transportation", while `/dedham-taxi/` targets "Dedham Taxi & Car Service | Logan Airport Transfers". Both chase "Dedham taxi to Logan", so they compete with each other.
- **Proposed solution:**
  1. **No new town pages.** Keep the 14 and improve them. Add no further towns until Search Console shows demand (section 7).
  2. **Refocus `/dedham-taxi/`** on local Dedham rides:
     - New title: "Dedham Taxi & Local Car Service | Dedham, MA". The H1 changes to match.
     - Content: local trips (for example to commuter-rail stations, shopping, hospitals, offices), which the client confirms.
     - The homepage keeps "Dedham airport taxi / car service to Logan".
     - Alternative: 301 `/dedham-taxi/` → `/` (a hosting change, approval needed). I recommend the refocus, because "Dedham taxi" for local rides is a distinct need and the page already exists.
  3. **A verified local block per town** (new optional fields in `locations.js`, rendered only when filled):
     - Common pickup points and destinations (stations, hospitals, colleges, hotels, offices) that the client actually serves.
     - Pickup notes (for example "we meet you at the station's main entrance") if they are true.
     - Typical early-flight timing advice ("for a 6 a.m. Logan departure, most Norwood riders book a 3:45 a.m. pickup") if dispatch confirms it.
     - One real review from that town, if one exists (section 9).
     - A sample fare from `rates.js`, if the client supplies one (the component already supports it).
  4. **Make the 3 template FAQs town-specific** where a real answer differs. Drop the "Is there an airport taxi near me in X?" FAQ, which is the most templated and repeats the address.
  5. **Decision rule for the weakest pages** (Dover and Medfield first): after the improved pages have been live for 90 days, check Search Console.
     - A page with **no impressions** and no unique content the client can supply is **merged** into `/service-areas/`, which keeps a short paragraph for that town.
     - The merged page gets a 301 (a hosting change, approval needed) or, if redirects are not approved, `noindex` and removal from the sitemap (`sitePages`-style `index: false`).
- **Expected impact on qualified inquiries:**
  - Town pages target exactly the high-intent searches ("Norwood taxi to Logan", "Needham airport car service"). Making them unique is the precondition for them ranking at all.
  - Fixing the Dedham overlap lets the homepage rank for the brand-plus-airport query without competing with its own subpage.
  - Measure per town page: impressions, average position, clicks, and the inquiries that started on that page (once landing-page capture exists; see section 7.3).
- **Risk:**
  - Low for functionality (data and template only).
  - Content risk: anything not verified must not be published. The fields stay empty and render nothing until the client confirms them.
  - The Dedham retitle could cause short-term ranking movement for "Dedham taxi". Monitor it weekly in GSC.
- **Validation:**
  1. The inventory similarity check: target a median below 40% and no pair above 55% (today 63% and 78%).
  2. Build and check; screenshots.
  3. A client sign-off on every new fact (a checklist in the commit message).
  4. GSC weekly: queries for `/dedham-taxi/` vs `/`. They should diverge into local vs airport queries.
- **Rollback:** revert the commit. The new fields are additive, so earlier content returns unchanged.

### SEO-05: Add a Logan Airport car service page

- **Files:**
  - `src/data/landingPages.js` (a new page entry, or a new `airportPages` list)
  - `src/pages/LandingPage.jsx`, or a small new `src/pages/AirportPage.jsx` if the layout differs
  - `src/App.jsx` (route)
  - `src/data/schema.js` (`Service` with `areaServed` and the airport)
  - The sitemap and prerender pick it up automatically (`scripts/postbuild.mjs`).
- **Current problem:**
  - There is no page for the generic, highest-intent airport searches: "Logan airport car service", "taxi to Logan airport", "car service to Boston airport", "Logan airport limo".
  - The homepage is about Dedham. The 12 route pages are "Logan → destination" and are written for people arriving at Logan who are heading elsewhere.
  - Residents of the 14 towns who are flying out search "car service to Logan" and land on a generic page or a competitor.
- **Proposed solution:** one page, `/logan-airport-car-service/`, with:
  - **Search intent:** "I need a reliable ride to or from Logan."
  - **H1:** "Logan Airport Car Service from Dedham & the South-West Suburbs". The wording is to be confirmed.
  - **Content (only verified facts):**
    - How a Logan **pickup** works (where the driver meets you, how flight delays are handled, any wait-time policy).
    - How a **drop-off** works (terminal kerbside).
    - The vehicle options (sedan up to 3, SUV 3–6; already on the site).
    - Booking lead time.
    - Payment and cancellation terms (already in Terms §3–4; the client confirms them for display).
    - Links to all 14 town pages ("Logan rides from Norwood, Needham, …") and to TF Green as the alternative airport.
  - **CTA:** "Request a Ride" and Call, at the top and the bottom.
  - It is **not** a duplicate of the route pages, which stay focused on their destinations.
  - It becomes the target of the homepage "Airport Transfers" card and the main link from town pages ("See how Logan pickups work").
- **Expected impact on qualified inquiries:** high.
  - It is the only page aimed at the largest bottom-of-funnel query cluster, and it can also serve as the organic counterpart to the paid "generic airport" ad group (acquisition plan G2).
  - Measure: GSC impressions and clicks for queries containing "logan" and "airport" landing on this page, and inquiries from it.
- **Risk:**
  - Low for functionality.
  - The content risk is the highest of the five: Logan pickup procedures are regulated by Massport for pre-arranged ground transportation, so anything said about meeting points or permits must come from the operator.
  - Until then, the page should describe only what is already stated elsewhere on the site.
- **Validation:**
  1. Build: the page is in the sitemap, has a unique title, description, canonical and H1, and its H1 is inside `<main>` (SEO-01).
  2. Browser suite plus screenshots.
  3. Rich Results Test (Breadcrumb).
  4. The client signs off the copy.
  5. After launch: request indexing via URL Inspection, then a weekly GSC check.
- **Rollback:** revert the commit. If the page was already indexed, keep it live or 301 it to `/` (approval needed) rather than letting it 404.

---

## 3. Search-intent review of the existing key pages

| Page | Intent it should own | Fit today | Recommendation |
|---|---|---|---|
| `/` | Brand; "Dedham airport taxi", "airport car service Dedham", "Dedham to Logan" | Good title and H1. The H2 "Airport & Livery Services in Dedham, MA" is fine. The "150+ Reliable service" stat has no unit (plan O9). | Keep the targeting. Link the town and route pages (SEO-03). Fix the unit-less stat when the client confirms what it counts. |
| `/dedham-taxi/` | Local Dedham taxi rides | Overlaps the homepage | SEO-04: refocus on local rides |
| Town pages (13) | "[Town] taxi to Logan", "[Town] airport car service" | Correct intent in the title and H1; thin and templated content | SEO-04 |
| `/logan-to-*` route pages (10) | "Logan to [destination] car service" (arrivals heading out) | Good fit. Descriptions too long. | Shorten the descriptions to ≤ 155 characters (SEO-06). Add "Dedham → PVD" phrasing on the TF Green page, which the summary already mentions. |
| `/gillette-stadium-transportation/` | "Gillette Stadium car service / ride" | Good fit. The description wrongly says "flight-tracked". | SEO-06: event-specific description |
| `/boston-cruise-terminal-transportation/` | "Boston cruise terminal transfer", "Flynn Cruiseport car service" | Good fit. The title is 85 characters. | SEO-06: shorten |
| `/services/` | "Car service Dedham", "hourly car service", "wedding / prom car service Dedham" | The title says Airport/Corporate/Events while the panels say Point-to-Point/Night Out/Hourly (plan O7). The H1 is hidden. | SEO-06: align the title and a visible H1 to the panels; link to the hubs (SEO-03) |
| `/contact/` | Navigational ("book Dedham airport taxi") | Title "Book a Ride…" while the H1 says "Request a Ride" | SEO-06: "Request a Ride | Dedham Airport Taxi & Livery" (wording to be confirmed) |
| `/about/` | Brand trust | The H1 names no place; "15+ years" is unconfirmed | Fix after the client confirms the years (plan O3) |
| Logan generic | "Logan airport car service / taxi" | **No page** | SEO-05 |

---

## 4. Thin or duplicate location pages: per-page recommendation

| Page | Similarity to the nearest sibling | Recommendation |
|---|---|---|
| `/dedham-taxi/` | — (overlaps `/`) | Refocus on local Dedham rides (SEO-04) |
| `/norwood-taxi/`, `/needham-taxi/`, `/westwood-taxi/`, `/wellesley-taxi/`, `/canton-taxi/`, `/milton-taxi/` | 0.6–0.73 | Keep. They are the larger nearby towns, so add the verified local block first. |
| `/walpole-taxi/`, `/sharon-taxi/` | up to 0.75 | Keep. Add the Gillette tie-in (true in both blurbs) plus the local block. |
| `/west-roxbury-taxi/`, `/roslindale-taxi/`, `/hyde-park-taxi/` | 0.72 with each other | Keep while they are Boston neighbourhoods next to Dedham. Differentiate with stations and destinations. Note that they are missing from the schema area list (audit LOC-01). |
| `/medfield-taxi/`, `/dover-taxi/` | **0.78** | Lowest priority for content. Apply the 90-day decision rule (SEO-04 step 5). |

No new town pages are proposed. In particular, none for the 23 places in `serviceAreas.js` that have no page (Andover, Beverly, Marblehead and others). Those names should first be confirmed as real service areas (SEO-07).

---

## 5. Structured data against verified business details

### SEO-08: One business entity, correct URLs, honest details

- **Files:** `src/data/schema.js`, `src/data/business.js`, `src/data/serviceAreas.js`
- **Current problem:** see section 1.4.
- **Proposed solution:**
  1. Keep **one** `TaxiService` node (`@id https://dedhamairporttaxi.com/#taxi-service`) and reference it from every page:
     - `/about/` → `AboutPage.about = {@id}`
     - `/contact/` → `ContactPage.mainEntity = {@id}`
     - `Service.provider = {@id}` (already done)
     - Remove the two anonymous `Organization` objects.
  2. Add a `WebSite` node (`@id …/#website`, `publisher` → the business) on the homepage.
  3. Make every URL in the schema end in `/` (part of SEO-02).
  4. Generate `areaServed` from the single confirmed list (SEO-07) as `City` objects with `containedInPlace` Massachusetts. Use only places the client confirms.
  5. Make the `/services/` `Service` nodes match the visible panels after the service list is aligned (plan O7).
  6. **Only after client confirmation:**
     - `sameAs` → the real Google Business Profile URL (`https://maps.google.com/?cid=…`), not a Maps search
     - `geo` coordinates (the same values as the map marker; audit LOC-02)
     - years in business (the About schema says 15+, while the body copy says "over a decade")
     - a domain email
  7. **Never** add `aggregateRating` or `review` markup from on-site testimonials. Google does not show self-serving review stars for LocalBusiness, and invented or unverifiable numbers are an FTC risk. The current code correctly emits nothing while `REVIEW_STATS` is null.
  8. Remove the hard-coded "3 Allied Drive" from `hasMap`, the FAQ, the Dedham blurb and the hub intro, and build it from `ADDRESS`/`SHOW_ADDRESS` (audit LOC-02). This only matters if the client turns out to be a service-area business, but then it matters on 16+ pages.
- **Expected impact on qualified inquiries:** low to medium. Clearer entity signals support the website–GBP association that drives Maps rankings, where most "taxi near me" clicks happen. No rich-result change is expected (FAQ rich results are no longer shown for most sites).
- **Risk:** none for users (JSON-LD only). Invalid schema is caught by the validation step.
- **Validation:** the Rich Results Test and the Schema.org validator on `/`, `/contact/`, one town page and one route page. The build check asserts that every `"url"`/`"item"` in JSON-LD ends in `/`.
- **Rollback:** revert the commit.

### SEO-07: One confirmed service-area list

- **Files:** `src/data/serviceAreas.js`, `src/data/locations.js`, `src/data/faq.js`, `src/data/schema.js`, `src/sections/ServiceAreas.jsx`, `src/data/landingPages.js` (hub description)
- **Current problem:** 37 names in `serviceAreas.js` (feeding the schema, the homepage list and the FAQ) vs 14 town pages. 5 of the town pages (Walpole, Sharon, West Roxbury, Roslindale and Hyde Park) are **missing** from that list, while far-away places such as Andover, Beverly and Marblehead are claimed without a page (audit LOC-01).
- **Proposed solution:** one array `{ name, slug?, priority }`, confirmed by the client and mirrored in the GBP service-area settings. Everything else reads from it.
- **Impact:** consistent signals across the site, the schema and GBP. Removes claims of coverage the business may not want.
- **Risk:** low. The client must confirm the list; nothing is added without that.
- **Validation:** a unit-style build check that every town page is in the list; a manual comparison with GBP.
- **Rollback:** revert the commit.

---

## 6. Mobile performance, image loading, accessibility and Core Web Vitals

### 6.1 Lab measurements (this review)

- **Method:** headless Chrome; mobile emulation at 412×823; 4× CPU slowdown; 150 ms RTT and 1.6 Mbps down; cache disabled; Google tags blocked; median of 3 runs.
- **Comparison:** the current build vs the same build with SEO-01 applied.
- **Caveat:** these are lab numbers on a local server. They show the direction of the change, not field Core Web Vitals. Field data comes from the Search Console CWV report and PageSpeed Insights (CrUX) once the site has enough traffic.

Measured on 2026-11-14 against the build before step A and the step A build (SEO-01 + SEO-09 + SEO-03), median of 3 runs:

| Page | FCP before → after | LCP before → after | CLS before → after |
|---|---|---|---|
| `/` | 796 → 936 ms | 2816 → 2632 ms | **0.891 → 0.021** |
| `/norwood-taxi/` | 844 → 728 ms | **1628 → 844 ms** | **0.885 → 0.011** |
| `/contact/` | 820 → 808 ms | 936 → 5044 ms (see note) | **0.886 → 0.012** |

- **CLS was about 0.89 on every page** (Google's "good" threshold is 0.1). The footer was painted at the top of the page and then pushed down when the hidden content was moved into `<main>`. SEO-01 removes the shift.
- **`/contact/` LCP note:** the real LCP element on the booking page is the 307 KB background photo. Its download finished at about **5.3 s before** and **4.9 s after** (resource timing, 2 runs each), because the page no longer downloads the unused 93 KB homepage hero first (SEO-09). The old build's markup kept that photo from being counted as LCP. The after figure is therefore the honest one, and it is why SEO-10 (a responsive booking-page image) is the next performance step.
- The homepage FCP difference (±140 ms) is within run-to-run variation on this setup.

### 6.2 Built asset sizes (evidence)

| Asset | Size | Where it is used | Issue |
|---|---|---|---|
| `real-suburban-airport.webp` | 307 KB | `/contact/` background (the LCP element), `/services/` panel | CSS background, so the preload scanner cannot find it; no responsive sizes |
| `real-mercedes-side.webp` | 288 KB | `/about/`, `/safety/` | No `srcset`, not lazy, no width/height |
| `real-suburban-evening.webp` | 256 KB | `/services/` panel | CSS background |
| `real-mercedes-chauffeur.webp` | 141 KB | `/services/` panel | CSS background |
| `Montserrat-VariableFont_wght.woff2` | 201 KB | every page | Full variable font, not subset, not preloaded (audit PERF-01) |
| `hero-640/1024/1376.webp` | 23/49/93 KB | homepage only | **Preloaded with high priority on all 35 pages** (audit TECH-04) |
| Main JS bundle | 266 KB (uncompressed) | every page | Acceptable for now; measure INP from field data first (audit PERF-04) |

### 6.3 Proposals

| ID | Change | Files | Current problem | Expected impact | Risk | Validation and rollback |
|---|---|---|---|---|---|---|
| SEO-09 | Preload the hero image **only on `/`** | `index.html`, `scripts/postbuild.mjs` | 34 pages spend bandwidth on an image they never show, at high priority, competing with their own LCP | Faster LCP on the town, route and contact pages (the landing pages for organic traffic) | Very low | The lab run before and after; check that `/` still preloads the hero. Revert the commit. |
| SEO-10 | `/contact/` LCP: responsive image (640/1024/1600 widths) as an `<img>` with `fetchpriority="high"` behind the overlay, instead of a 307 KB CSS background | `src/pages/Contact.jsx` (**layout only, not the form**), new image files in `public/images/` | The booking page's LCP is a 307 KB image the browser discovers late | Faster form page on mobile data, where travellers book | Low; the visual design must stay identical (screenshot diff), and the form contract and browser suite must be unchanged | Screenshots at 5 sizes; contract and browser suite; lab LCP. Revert the commit. |
| SEO-11 | Font: subset to Latin and weights 400–700, preload it, add a size-adjusted fallback | `public/fonts/`, `src/styles/tailwind.css`, `index.html` | 201 KB on every first visit; late discovery causes a text swap | Typically a 70–80% smaller font file; earlier text paint; less CLS | Low; glyph coverage must include the characters used (–, ’, &, é) | Visual diff; check characters on all pages. Revert. |
| SEO-12 | `loading="lazy"`, `decoding="async"`, `width`/`height` on below-the-fold images; responsive sizes for the About and Safety images | `src/pages/Home.jsx`, `About.jsx`, `Safety.jsx`, `src/sections/*` | No image below the fold is lazy; no dimensions, so there is layout-shift risk | Less data on mobile; lower CLS | Very low | CLS in the lab run; screenshots. Revert. |
| SEO-13 | 1-year `immutable` cache for `/assets/*`, `/fonts/*`, `/images/*` | **Cloudflare Cache Rule or Render headers (approval needed)** | Hashed files are revalidated on every visit (`max-age=0`) | Faster repeat visits and page-to-page navigation (returning airport customers) | Low for hashed files. `/images/hero-*.webp` are not hashed, so give them a shorter TTL (for example 1 week) or rename them on change. | `curl -I` checks; revert the rule. |
| SEO-14 | A visible H1 on `/services/`; the About H1 names the place; a skip link; a pause control on the promo marquee | `src/pages/Services.jsx`, `About.jsx`, `src/App.jsx`, `PromoBanner.jsx` | Audit TECH-06, A11Y-02, UX-03 | Small relevance gain; WCAG 2.2.2 compliance | Visible design change on Services and About, so it needs approval | Screenshots; axe. Revert. |

---

## 7. Using Google Search Console to prioritise pages

### 7.1 One-time setup (account work, no code)
1. Verify a **Domain property** (DNS TXT in Cloudflare; this is a DNS change, so it needs approval) or, if one already exists, grant read access.
2. Submit `https://dedhamairporttaxi.com/sitemap.xml`. Link Search Console to GA4.
3. Check the **Pages** report for "Duplicate without user-selected canonical", "Alternate page with proper canonical tag" (the no-slash duplicates, SEO-02) and "Crawled – currently not indexed" (an early warning for the town pages, SEO-04).

### 7.2 Monthly "impressions but low CTR" routine
1. **Performance → Search results**, last 3 months, compare with the previous period. Tick Impressions, Clicks, CTR and Position.
2. **Remove brand queries:** Query filter → *Custom (regex)* → *Doesn't match* `dedham\s*(airport\s*)?(taxi|livery)|dedhamairporttaxi`.
3. **Pages tab:** export. For each page, note impressions, CTR and average position.
4. Prioritise in this order:
   - **Position 1–5 with CTR below the site's own median for that position band.** The page already ranks, so the snippet is not winning. Rewrite the title and description (SEO-06): name the town or route, state verified differentiators (for example "flat rate confirmed before you ride", "24/7"), and keep it within about 155 characters. Change one page group at a time, and record the date.
   - **Position 5–15 with meaningful impressions.** Strengthen the content and internal links (SEO-03, SEO-04). Titles alone rarely move these.
   - **Position over 20, or no impressions after 90 days.** Apply the consolidation rule (SEO-04 step 5). Do not create more pages.
5. For each candidate page, open it under **Queries** and check the queries match the page's intent. If "Norwood taxi" queries land on `/` instead of `/norwood-taxi/`, that page needs more internal links and more local content.
6. Re-measure 28 days after each change, comparing the same days of the week. Keep a simple change log (date, page, old and new title).

### 7.3 Connect search to bookings (planned for a later phase)
GSC shows clicks, not rides. The acquisition plan's lead ledger (H1, H2) should store the **landing page** and the source with every inquiry. That is a change to the submission payload and is **not** part of this phase. Until then:
- Use GA4: landing page → `generate_lead` (organic channel) and `click_to_call`.
- Ask callers "how did you find us?".

---

## 8. Internal links from service pages to the booking form

| From | Link text (proposed) | To | Status |
|---|---|---|---|
| Town page, after the FAQ | "Need a ride from {Town}? Request a Ride" + Call | `/contact/` | New (SEO-03) |
| Town page, top button | "Request a Ride" (was "Book a Ride") | `/contact/` | Relabel to match the hero and the form |
| Route page, after the FAQ | "Plan your {destination} transfer: Request a Ride" | `/contact/` | New |
| Services, each panel | The existing buttons (BOOK POINT TO POINT, RESERVE FOR TONIGHT, REQUEST HOURLY RATE) | `/contact/` | Keep. Optionally pre-select the service type through a query parameter in a later phase; that touches the form, so it is out of scope now. |
| Homepage service cards | "Airport transfers →" | Logan page / `/routes/` | New |
| Logan page (SEO-05) | Top and bottom CTAs | `/contact/` | New |
| `/service-areas/`, `/routes/` | "Don't see your town? Call or request a quote" | `/contact/` | New. It only invites a request and claims no coverage. |

No change to the booking form, its fields, validation, integrations or analytics is needed for any of these.

---

## 9. Authentic reviews and verified business information

### SEO-15: Real reviews, shown honestly

- **Files:** `src/data/testimonials.js` (add `rating`, `source`, `date`, `url`), `src/sections/Testimonials.jsx`, `src/data/business.js` (`GBP_REVIEW_URL`, `REVIEW_STATS`)
- **Current problem:**
  - Every testimonial shows 5 stars hard-coded in the component. None has a source or date, and nothing links to the Google reviews.
  - Two About-page names ("John D.", "Kesia S.") read like placeholders (audit LOC-06).
  - Reviews are the main driver of Maps rankings and of the booking decision.
- **Proposed solution:**
  1. The client confirms each testimonial is a real customer review, ideally copied from GBP with a link. Remove any that cannot be confirmed.
  2. Show the actual star rating per review, plus "Google review" with the date.
  3. Add "Read our Google reviews" and "Leave a review" links (the GBP review URL), on the homepage, on `/contact/` near the form, and on town pages that have a local review.
  4. `REVIEW_STATS` (for example "4.9 from 37 Google reviews") is used **only as visible text**, only with real numbers, and is updated monthly. No review schema (SEO-08 step 7).
  5. **Ops:** text the review link after every completed ride (acquisition plan D2).
- **Impact:** high on conversion (trust at the decision point) and on Maps rankings over time.
- **Risk:** low technically. Legal and policy risk exists only if unverified reviews remain.
- **Validation:** the client signs off each review; the links open the correct GBP listing.
- **Rollback:** revert the commit.

### SEO-16: A verified "booking facts" block

- **Files:** a new `src/components/BookingFacts.jsx` (or extend the town-page facts list), `src/data/business.js`
- **Content:** only facts already stated in the Terms or the FAQ, **after** the client re-confirms them for display:
  - 24/7 availability
  - sedan up to 3, SUV 3–6
  - flat rate confirmed before the ride (note the Terms say "estimated fares", plan O4; resolve this first)
  - free cancellation up to 60 minutes before pickup (Terms §3)
  - cash, Visa/Mastercard, Venmo (Terms §4)
  - the phone number
  - Add the licence or Logan permit details only if the client supplies them.
- **Placement:** town pages, route pages, the Logan page, and next to the form (the left column on desktop, below the form on mobile).
- **Impact:** medium. It answers the questions people otherwise call or leave to ask.
- **Risk:** low. The block is only shown for facts that have been confirmed.

---

## 10. Keyword-to-page map (high-intent first)

Volumes are intentionally not listed (no data access). Rank inside each tier using Search Console impressions once available.

| Tier | Query cluster (examples) | Intent | Target page | Status | Action |
|---|---|---|---|---|---|
| **1: book now** | dedham airport taxi; dedham airport car service; taxi dedham to logan; car service dedham ma to logan | Transactional, local | `/` | Exists | SEO-01, SEO-03, reviews (SEO-15) |
| 1 | logan airport car service; car service to logan airport; taxi to logan airport (from the south-west suburbs); logan airport limo service | Transactional | `/logan-airport-car-service/` | **Missing** | SEO-05 |
| 1 | norwood taxi to logan; norwood airport taxi; needham airport car service; westwood / wellesley / canton / milton / walpole / sharon airport taxi | Transactional, town | `/<town>-taxi/` | Exists, thin | SEO-03, SEO-04 |
| 1 | west roxbury / roslindale / hyde park car service to logan | Transactional, neighbourhood | `/<area>-taxi/` | Exists, thin | SEO-04 |
| 1 | medfield / dover airport taxi | Transactional, town | `/medfield-taxi/`, `/dover-taxi/` | Exists, thinnest | SEO-04 step 5 (90-day rule) |
| **2: book this week** | logan to cape cod car service; boston airport to hyannis; logan to woods hole ferry car | Transactional, long trip | Route pages | Exist, good fit | SEO-06 (descriptions), sample fares when supplied |
| 2 | dedham to tf green; car service to providence airport; logan to tf green | Transactional | `/logan-to-tf-green-airport/` | Exists | Add "from Dedham" phrasing (the copy already supports it) |
| 2 | gillette stadium car service; ride to gillette stadium; patriots game car service | Transactional, event | `/gillette-stadium-transportation/` | Exists | SEO-06: event-specific description |
| 2 | boston cruise terminal car service; flynn cruiseport transfer | Transactional, seasonal | `/boston-cruise-terminal-transportation/` | Exists | SEO-06: shorten the title |
| 2 | logan to providence / newport / manchester nh / plymouth / worcester / portland maine car service | Transactional | Route pages | Exist | Keep; shorten the descriptions |
| **3: local, non-airport** | dedham taxi; taxi near legacy place; cab dedham ma | Local transactional | `/dedham-taxi/` | Overlaps `/` | SEO-04: refocus |
| 3 | hourly car service dedham; wedding car service dedham; prom limo dedham; night out car service | Transactional, occasion | `/services/` | Exists, misaligned title and hidden H1 | SEO-06, SEO-14 |
| 3 | corporate car service dedham; executive car service route 128 | Commercial | `/services/` (until a corporate page exists) | Weak | A corporate page later (plan E5), only if the client offers accounts |
| **4: support** | how much is a taxi from dedham to logan; how long from norwood to logan | Commercial research | The FAQ on `/` and the town pages | Exists | Answer with real sample fares once supplied (`rates.js`) |
| Brand | dedham airport taxi & livery; dedham livery; dedham airport taxi reviews | Navigational | `/`, GBP | Exists | Reviews (SEO-15); the GBP link in `sameAs` |

Not targeted: informational-only topics ("Logan terminal map", "Logan parking prices") unless a page already answers them as part of booking.

---

## 11. Remaining proposals (after the top 5)

### SEO-06: Titles and descriptions for click-through

- **Files:** `src/data/landingPages.js` (templates), `src/pages/Contact.jsx` (PageMeta only), `src/pages/Services.jsx` (PageMeta only), `src/pages/About.jsx` (PageMeta only)
- **Current problem:**
  - The route descriptions are 195–247 characters and truncated.
  - "Flight-tracked" appears on the stadium and cruise pages.
  - The `/services/` title is 92 characters and misaligned with the panels.
  - The `/contact/` title says "Book a Ride" while the page says "Request a Ride".
  - The About title repeats the unconfirmed "15+ years".
- **Proposed solution:**
  - Route descriptions: about 150 characters, built from `summary` + "Flat rate confirmed at booking. 24/7. Call 781-777-8033." Drop "flight-tracked" for `kind: 'event'`.
  - Shorten `/services/` and the cruise titles.
  - Align the `/contact/` title with "Request a Ride".
  - Leave the About title until the years are confirmed.
  - Prioritise further rewrites from GSC (section 7.2).
- **Impact:** a higher CTR on the pages that already have impressions. Exact gains depend on GSC data; measure 28 days before and after.
- **Risk:** none functionally. Title changes can briefly move rankings, so change one group at a time.
- **Validation:** the build check for title and description length (warn above 60 and 160 characters); GSC CTR comparison.
- **Rollback:** revert.

### SEO-17: Sitemap `lastmod` and the machine-readable files

These are part of SEO-02 step 3 and are listed here for completeness. The files are `scripts/postbuild.mjs` and `public/*ai-catalog.json`/`ard.json`. The validation is that the sitemap dates change only when a page changes.

---

## 12. Information needed from the client (blocks SEO-04, SEO-05, SEO-07, SEO-08, SEO-15, SEO-16)

1. The confirmed **service-area list** (which towns they actually want to serve), matching the Google Business Profile.
2. The **GBP listing URL** (`maps.google.com/?cid=…`), the categories, and whether the office at 3 Allied Dr Ste 303 is staffed (address shown, or a service-area business).
3. **Office coordinates** for the map marker and the schema.
4. Per town: real pickup points and destinations they serve often, and any local timing advice dispatch can stand behind.
5. **Logan procedure:** where drivers meet arriving passengers, the wait and delay policy, and the permit or licence details they are willing to publish.
6. **Sample flat rates** per town and route, sedan and SUV (optional, but high impact).
7. **Reviews:** confirmation of each testimonial, the current Google rating and count, and the review link.
8. **Years in business** (15+ vs "over a decade") and whether a domain email exists.
9. **Pricing statement:** flat rate vs "estimated fares" in the Terms (plan O4).
10. Approval for the **hosting-side changes**: the Cloudflare redirect rule (SEO-02), the cache rule (SEO-13), and DNS verification for Search Console (7.1).

---

## 13. Proposed order of work

| Step | Items | Needs | Can start |
|---|---|---|---|
| A | SEO-01, SEO-02 repo part (schema URLs, ai-catalog, lastmod), SEO-03 without the nav, SEO-09, SEO-06 (route and event descriptions) | Approval of this plan | Immediately |
| B | SEO-02 edge rule, SEO-13 cache rule, GSC Domain verification | Hosting/DNS approval | After A is deployed |
| C | SEO-10, SEO-11, SEO-12 | Approval; visual sign-off | After A |
| D | SEO-07, SEO-08, SEO-15, SEO-16 | Client facts (section 12) | When the facts arrive |
| E | SEO-04, SEO-05 | Client facts; copy sign-off | When the facts arrive |
| F | Navigation change (SEO-03 step 6), SEO-14 | Design approval | Any time |

Every step follows the same procedure as Phase 1:
- local branch, small commits, `npm run build` + `npm run check`
- the form-contract comparison and the browser regression suite (no change to the booking payload, validation or analytics)
- screenshots at 360/375/390/768/1280
- an `IMPLEMENTATION_PROGRESS.md` entry
- **no merge, push or deploy without approval**

The rollback tag for the start of Phase 2 will be created at the then-current commit before the first change.
