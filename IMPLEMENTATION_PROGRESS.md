# Implementation Progress: Mobile Booking, Phase 1

**Date:** 2026-11-14
**Branch:** `mobile-booking-phase1` (local only, **not pushed, not deployed**)
**Rollback point:** tag `pre-mobile-booking-phase1` on commit `f66c103` (the `main` branch is unchanged)
**Source plan:** `CLIENT_ACQUISITION_PLAN.md`, limited to the five items approved for Phase 1

---

## 1. Approved scope and what was done

| # | Approved item | Commit | Status |
| --- | --- | --- | --- |
| 1 | Homepage CTA wording and a clear Call option | `4e601c5` | Done |
| 2 | Show the booking form earlier on mobile | `f8c593e` | Done |
| 3 | Fix iOS input zoom (font sizes) | `aa73fbc` | Done |
| 4 | Form spacing, labels and touch targets | `734098b` | Done |
| 5 | Make clear the form is a ride request, not a confirmed booking | `84dec8e` | Done |
| P1 | UI polish: contact heading, compact notice, form row alignment | `73e1d61` | Done (see §9) |
| P2 | UI polish: hero CTAs clear of the mobile action bar | `3acad3e` | Done (see §9) |

**Files changed (3):** `src/sections/Hero.jsx`, `src/pages/Contact.jsx` and `src/styles/tailwind.css` (polish only). The total diff against the rollback tag is 84 lines added and 38 removed.

**Not changed (verified with `git diff pre-mobile-booking-phase1..HEAD`):** `.env`, `apps-script/`, `src/lib/` (analytics), `src/App.jsx`, `src/components/` (navigation, sticky bar, AddressInput), `src/data/`, `index.html`, `scripts/`, `public/`, `package.json` and `package-lock.json`.

> Sections 2–8 describe Phase 1 as first implemented. Section 9 records the later UI polish, which changed the contact H1 to **"Request a Ride"** and shortened the request notice. Where the two differ, section 9 is current.

---

## 2. Changes in detail

### 1.1 Homepage hero CTA (`src/sections/Hero.jsx`)
- Primary button: "Book a Ride" became **"Request a Ride"**. It still links to `/contact/`.
- Secondary button: "Explore Our Services" became **"Call 781-777-8033"**, a `tel:` link built from `BUSINESS.phoneDisplay` and `TEL_HREF`, with the existing outline style and a phone icon.
- "Explore our services" is kept as a text link under the buttons, so the hero still links to `/services/`.
- New line under the buttons: *"Free, no-obligation quote. We confirm every ride with you by phone or text."* It only restates wording the site already uses: the FAQ (`faq.js:7`), the success message and the Terms page. It adds no prices, discounts, ratings or guarantees.
- Mobile only (≤600px): slightly tighter gaps, so both buttons sit above the sticky bar.

### 1.2 Form earlier on mobile (`src/pages/Contact.jsx`)
- Below the `lg` breakpoint, the left column uses `display: contents`, so its children can be ordered around the form: **H1 → form → intro text → contact details**.
- At `lg` and up the column is a normal block again, so the desktop layout is the same.
- The success panel gets the same ordering.

### 1.3 iOS zoom fix (`src/pages/Contact.jsx`)
- Inputs, selects, the textarea, the country-code select and the phone input changed from `text-xs sm:text-sm` (12px/14px) to **`text-base pointer-fine:sm:text-sm`**.
- Touch devices and narrow windows get 16px, the size below which iOS Safari zooms on focus. Mouse users at 640px and wider keep 14px.
- I did **not** add `maximum-scale=1` to the viewport tag, so pinch-zoom still works.

### 1.4 Spacing, labels and touch targets (`src/pages/Contact.jsx`)
On touch devices and narrow windows (the `pointer-fine:sm:` variant restores the original classes for desktop mouse users):
- Fields: `py-3` plus `min-h-12`, which makes them about 48–50px tall. The minimum height also stops empty iOS date and time inputs from collapsing.
- Labels: 10px → 12px, with slightly more space below.
- Round-trip checkbox: 16px → 20px, inside a row at least 44px tall.
- Helper and privacy text: 11px → 13px. Error text: 12px → 14px.
- Submit button: taller (`py-4`), with 14px text.

### 1.5 Request, not a confirmed booking (`src/pages/Contact.jsx`)
- H1: "Book Your Ride" became **"Request Your Ride"**.
- New note at the top of the form: **"This is a ride request, not a confirmed booking.** Your ride is confirmed only after our dispatch team contacts you by phone or text." This matches Terms §1 ("preliminary request").
- Submit button: "Submit Request →" became **"Send Ride Request →"**. The sending state, "Sending Request...", is unchanged.
- Success panel: the heading is now **"Ride request received"**, followed by "**Your ride is not confirmed yet.** Our dispatch team will contact you by phone or text to confirm it." and then "Need it sooner? Call 781-777-8033."
- The error message is unchanged.
- *Later revised:* the form note and the success panel now use the positive wording described in section 10.

---

## 3. Restrictions: how each one was respected

| Restriction | Result |
| --- | --- |
| Keep all booking fields, options, values and validation rules | **Verified identical.** The source contract (every control's attributes except `className`, all option arrays and defaults) and the built-HTML contract (every `input`/`select`/`textarea` attribute and all 21 option values) match the baseline exactly. |
| Passenger capacity stays 1–14 | Unchanged (`min="1" max="14"`) |
| Email stays required | Unchanged (`required`, `type="email"`) |
| No changes to EmailJS, Apps Script, webhook or analytics events | Unchanged. The submit handler, change handler and coupon-prefill effect hash identically to the baseline (SHA-256 of the source). `src/lib/analytics.js` and `apps-script/` are untouched. |
| No `booking_ref`, no payload change | **Verified at runtime.** The intercepted EmailJS request is identical (see 4.3). |
| No changes to prices, promotions, testimonials or service information | None touched. The promo banner, testimonials and services data are unchanged. |
| Keep the desktop design and existing navigation | The navbar, the "BOOK NOW" button, the footer, the sticky bar and the promo banner are unchanged. At 1280px the desktop form has the same field sizes and position. See section 5 for two small desktop differences caused by the new wording. |
| No production changes and no deploy | Nothing pushed, nothing deployed. Work is on a local branch only. |

---

## 4. Tests run

### 4.1 Build and site checks
- Ran `npm ci` (installs exactly what the lockfile lists; `package.json` and `package-lock.json` unchanged).
- Ran `npm run build` after every commit: **pass**, with all 35 routes and `404.html` prerendered.
- Ran `npm run check` (`scripts/check-dist.mjs`) after every commit: **35 sitemap URLs, 0 problems**. This checks the H1, the canonical tag and that the JSON-LD parses.
- Checked the generated CSS: all 33 new utility classes are emitted. The `pointer-fine:sm:` overrides come after the base utilities in the stylesheet, so they win on desktop.
- After each build, the tracked `dist/index.html` was restored with `git checkout -- dist`, so build output never entered a commit.

### 4.2 Form contract checks (static, after every commit)
A script compared Contact.jsx and the built `/contact/` page against the rollback tag. After every commit the result was **source equal: true and built equal: true**. It compares:

- All 22 form controls (name, id, type, required, min/max, maxLength, value binding, handlers, autoComplete, placeholder).
- The `COUNTRY_CODES`, `SERVICE_TYPES` and `CHILD_SEATS` arrays and the `initial` defaults.
- The 21 EmailJS payload keys.
- The 3 analytics calls and the imports.
- Hashes of the submit handler, the change handler and the coupon-prefill effect.

### 4.3 Browser regression tests (headless Chrome over the DevTools protocol)
Both the **baseline build (tag)** and the **new build** were served locally by a static server that behaves like the host (`/x/` returns 200, `/x` gets a 301, unknown paths get a 404). Both returned the same status codes.

Safety measures during testing:
- **EmailJS requests were intercepted and answered locally, so no email was sent.**
- Google Tag Manager, Analytics, Ads and map requests were **blocked**, so no analytics data was sent.
- The local `.env` has no webhook URL, so **no Calendar events could be created**.

| Test | Baseline | New | Result |
| --- | --- | --- | --- |
| Full submission (round trip, every field filled): EmailJS POST endpoint, request keys, credentials (compared by hash only) | as baseline | identical | **Pass** |
| The 21 `template_params` sent to EmailJS | as baseline | **byte-identical** | **Pass** |
| Analytics on success (`dataLayer`) | `booking_submit`, `generate_lead`, `conversion:AW-16623859488` | identical | **Pass** |
| Empty submit is blocked; invalid fields | name, email, phone, pickupLocation, dropoffLocation, pickupDate, pickupHour; 0 emails sent | identical | **Pass** |
| `?coupon=save25` prefill | `SAVE25` | `SAVE25` | **Pass** |
| EmailJS failure: error alert with phone number, form kept, no conversion events | yes | identical | **Pass** |
| Console errors, warnings and React hydration warnings (home and contact, 7 page/device combinations) | none | none | **Pass** |
| Success panel text | "Request received…" | "Ride request received. Your ride is not confirmed yet…" | As intended |

### 4.4 Layout measurements (same harness)

| Measure | 375×667 touch | 390×844 touch | 768×1024 touch | 1280×900 desktop |
| --- | --- | --- | --- | --- |
| Form top (px from page top), before → after | 572 → **266** | 572 → **221** | 583 → **262** | 182 → 182 (unchanged) |
| Input font size, before → after | 12 → **16px** | 12 → **16px** | 14 → **16px** | 14 → 14px (unchanged) |
| Input height, before → after | 34 → **50px** | 34 → **50px** | 38 → **50px** | 38 → 38px (unchanged) |
| Label font size, before → after | 10 → **12px** | 10 → **12px** | 10 → **12px** | 10 → 10px (unchanged) |
| Round-trip row height, before → after | 16 → **48px** | 16 → **44px** | 20 → **44px** | 20 → 20px (unchanged) |
| Submit button height, before → after | 40 → **52px** | 40 → **52px** | 40 → **52px** | 40 → 40px (unchanged) |

On the homepage, both hero buttons ("Request a Ride" and "Call 781-777-8033") sit above the sticky Call/Text/Book bar on 375×667 and 390×844 screens.

Screenshots of both builds at every size are in the session scratchpad (`shots/baseline-*.png`, `shots/new-*.png`). They were reviewed visually.

### 4.5 Not tested in this phase
- **A real iPhone in Safari.** Headless Chrome with touch emulation confirms the 16px sizing, but not iOS's actual zoom behaviour.
- **Real EmailJS delivery and template rendering.** The payload is byte-identical, so the template should render the same, but no real email was sent.
- **The production webhook and Calendar events.** That code is unchanged, and the webhook is not configured locally.
- **Google Places autocomplete.** No API key is configured, so this was not exercised; `AddressInput.jsx` is unchanged.
- **The live hosting stack (Render behind Cloudflare).**

---

## 5. Remaining risks and review items

1. ~~**Desktop differences caused by the new wording.**~~ **Resolved in §9.** The H1 is now "Request a Ride" and fits on one line at every width. The notice is more compact, so the left column now sits 26px lower than on the original site (it was 76px lower).
2. **CTA wording is now mixed.** The hero and form say "Request", while the navbar ("BOOK NOW"), the sticky bar ("Book"), the promo banner ("Book Now") and the `/contact/` page title ("Book a Ride") still say "Book". This was left as it is because navigation was out of scope. Align it in a later phase.
3. **The hero Call button feeds an existing, inflated conversion.** The new `tel:` link goes through the existing delegated click listener in `App.jsx`. That fires `click_to_call` (with `location: "body"`, since no tracking attribute was added, to avoid changing analytics), `phone_call_click` and the Google Ads `phoneCall` conversion. Expect more "phone call" conversions in Ads. **These are taps, not bookings** (audit `TRK-02`).
4. **Focus and reading order on mobile.** Below `lg` the DOM order (H1, intro, contact links, form) differs from the visual order (H1, form, intro, contact links). For keyboard and screen-reader users the order is still logical, but it doesn't match the screen. Desktop is unaffected.
5. ~~**A small overlap on 375×667.**~~ **Resolved in §9.** The link was covered by 9px at 375×667 and by 46px at 360×640. Every hero button and link now sits at least 27px above the bar at 360×640 and at least 54px above it at 375×667.
6. **iPad with a trackpad.** When the main pointer is a trackpad (`pointer: fine`) and the width is 640px or more, inputs stay at 14px, so iOS may still zoom. This is uncommon, and the behaviour there is the same as before.
7. **The wording must stay true.** "We confirm every ride with you by phone or text" and "confirmed only after our dispatch team contacts you" describe the current process (success message, Terms §1). The Terms page also mentions WhatsApp, so the client should confirm the wording. **Once this ships, the business must contact every requester, because the site now promises it.**
8. **Pre-existing issues that remain** (see `DEDHAM_WEBSITE_AUDIT.md`): `.env` is tracked in git, the form has no spam protection, the `dist/` files are tracked and stale, and `npm ci` warns about a deprecated `glob` dependency.

---

## 6. Measuring completed booking requests (no code changes in this phase)

- **What counts as a completed request:** the existing `booking_submit` / `generate_lead` GA4 events, which fire only after EmailJS reports success. They are unchanged, so before and after can be compared directly.
- **Comparison:** compare 2–4 weeks before and after deployment, using:
  - mobile sessions on `/contact/`
  - mobile `generate_lead` events
  - the conversion rate between the two
  - **booking emails actually received**, which are the source of truth because ad blockers hide some GA4 events
- **Hero effect:** GA4 click-through from `/` to `/contact/` on mobile, and `click_to_call` on mobile homepage sessions (with the caveat in risk 3).
- **Confirmed bookings:** the website cannot measure these. Dispatch needs to record each request as confirmed or lost (`CLIENT_ACQUISITION_PLAN.md`, H2).

---

## 7. Rollback

- **Nothing is deployed, so production needs no rollback.**
- Discard everything: `git switch main` (main is unchanged at `f66c103`), then optionally `git branch -D mobile-booking-phase1`.
- Undo a single change: `git revert <commit>` on the branch. Each of the five commits stands alone.
- Return to the exact baseline: `git reset --hard pre-mobile-booking-phase1` while on the branch.

## 8. Next steps (awaiting approval)

1. Review the branch diff (`git diff pre-mobile-booking-phase1..mobile-booking-phase1`) and the screenshots.
2. Test on a real iPhone (Safari) and an Android phone using a preview build. If there is no preview environment, run `npm run build && npm run preview` on the same Wi-Fi network.
3. Send one real end-to-end test request with dispatch aware, then delete the test email (and the Calendar event, if the webhook is enabled).
4. Decide on review items 1 and 2: the H1 wording and aligning the "Book"/"Request" labels.
5. With your approval: merge to `main`, push, and deploy through Render.

---

## 9. UI polish (before merge)

**Commits:** `73e1d61` (contact page) and `3acad3e` (hero and mobile bar), on the same branch. Nothing was merged, pushed or deployed.
**Scope:** layout and copy classes only. The form fields, values, validation, submit handler, EmailJS/Apps Script integration, payload and Google Ads tracking are unchanged, and no new features or dependencies were added.

### 9.1 Visual fixes

| # | Issue | Fix | File |
| --- | --- | --- | --- |
| 1 | The desktop contact H1 "Request Your Ride" wrapped to two lines. It also wrapped at 360 and 375. | The H1 is now **"Request a Ride"**. It is the same length as the original "Book Your Ride", matches the hero button, and fits on **one line at all 5 sizes**. Font size and weight are unchanged. | `src/pages/Contact.jsx` |
| 2 | The request notice pushed the layout down: 92px on desktop and 164px at 360/375, including its margin. | It keeps the teal box and the bold lead line **"This is a ride request, not a confirmed booking."**, adds a 4px teal left accent so it stays prominent, and gets tighter padding (`px-3 py-2`), a smaller margin (`mb-4`) and a shorter second sentence: *"We'll confirm your ride by phone or text."* Height including margin is now **67px on desktop, 70px at 768 and 88px at 360–390**. | `src/pages/Contact.jsx` |
| 2b | With 12px labels at 768px, "PICKUP FLIGHT NUMBER (OPTIONAL)" and "RETURN FLIGHT (OPTIONAL)" wrap, which pushed those inputs lower than the ones beside them. The return-trip offset already existed on the original site. | Two- and three-column form rows now bottom-align (`sm:items-end`), so inputs line up even when a label wraps. On desktop, where labels fit on one line, nothing changes. | `src/pages/Contact.jsx` |
| 3 | At 375×667 the sticky Call/Text/Book bar covered "Explore our services" by 9px; at 360×640 it covered it by 46px. | Only at **380px and below**: the hero sizes to its content (`min-h-0 py-6`) instead of a fixed 560px; gaps go from 16px to 12px; button padding is slightly smaller (buttons stay **48–49px** tall); the hero text is 15px and the line under the buttons 13px. The services link is `inline-block py-1`, a **28px** tap target instead of about 18px. Layouts at 390px, tablet and desktop are unchanged. | `src/sections/Hero.jsx` |
| 3b | Keyboard focus, or scrolling to an element, could leave it hidden under the fixed bar. | Below 768px, `html { scroll-padding-bottom: calc(60px + env(safe-area-inset-bottom)) }` keeps focused and scrolled-to elements above the bar. | `src/styles/tailwind.css` |

### 9.2 Results at 360, 375, 390, 768 and 1280px

| Measure | 360×640 | 375×667 | 390×844 | 768×1024 | 1280×900 |
| --- | --- | --- | --- | --- | --- |
| Hero links above the sticky bar (px clearance: Request / Call / Services) | 166 / 105 / **27** (was −46) | 193 / 132 / **54** (was −9) | 311 / 238 / 151 | no bar | no bar |
| Any hero link obscured (`elementFromPoint` test) | No | No | No | No | No |
| Contact H1 lines | **1** (was 2) | **1** (was 2) | 1 | 1 | **1** (was 2) |
| Form top on mobile (original → now) | 572 → **221** | 572 → **221** | 572 → **221** | 583 → **262** | 182 → 182 |
| Desktop left column compared with the original site | — | — | — | — | **+26px** (Phase 1: +76px) |
| Form rows aligned (round trip open and closed) | Yes | Yes | Yes | **Yes** (Phase 1 and original: No) | **Yes** (original: No) |
| Horizontal overflow | None | None | None | None | None |

### 9.3 Tests run after the polish (all passed)
- `npm run build`: pass, with 35 routes and 404.html prerendered.
- `npm run check`: 35 sitemap URLs, **0 problems**.
- Static form contract against the rollback tag: **source equal and built equal** (all controls, options, defaults, the 21 payload keys, the analytics calls, and the hashes of the submit, change and coupon handlers).
- CSS: all new utility classes are emitted, and `scroll-padding-bottom` is present.
- Browser regression suite (headless Chrome, 10 page and size combinations, original vs polished build). **16 of 16 checks passed:**
  - EmailJS POST endpoint, request keys and credentials (compared by hash only) are identical. The **21 `template_params` are byte-identical** for a full round-trip booking.
  - Analytics events on success are identical (`booking_submit`, `generate_lead`, the Ads `conversion`).
  - Validation on an empty submit is identical (same 7 required fields, no request sent).
  - The `?coupon=` prefill and the EmailJS error path are identical (alert shown, no conversions fired).
  - No console errors or hydration warnings, and no horizontal overflow.
  - Every hero link is in the first screen and not covered: at least 24px above the bar at 360, 375 and 390, and buttons at least 44px tall.
  - The contact H1 is on one line at all sizes, and the form rows are aligned at all sizes.
  - Desktop form fonts and field heights are identical to the original; touch inputs are 16px.
- Screenshots of the original, Phase 1 and polished builds were reviewed for all 5 sizes on both pages.
- During testing, EmailJS was intercepted (no emails sent), Google tags were blocked (no analytics sent), and no webhook was configured (no Calendar events).

### 9.4 Remaining limitations
1. **Placeholders are cut off at 768px.** In the two-column layout with 16px text, "(555) 000-0000" and "Street address, city, or airport" are truncated. Fixing this would mean changing the placeholder text (part of the form contract) or going below 16px (which brings back iOS zoom), so it was left. Labels and typed values are not affected.
2. **The hero is shorter on phones 380px wide and narrower.** It is now about 473px tall instead of 560px, which shows slightly less of the photo. Branding, image, colours and type styles are unchanged.
3. **The desktop left column is still 26px lower than on the original site.** It is vertically centred against a form that is now 52px taller because of the notice. The form's position is the same as the original.
4. ~~**Shorter notice wording.**~~ Superseded by the client-supplied wording in section 10.
5. Still open from section 5: mixed "Book" and "Request" labels (navigation unchanged), the hero Call button feeding the existing Ads phone conversion, mobile focus order, iPad with a trackpad, and **no test yet on a real iPhone**.

---

## 10. Positive copy for the form notice and success message

**Commits:** `ba522ee` (form notice) and the following commit (success message), on `mobile-booking-phase1`. Nothing was merged, pushed or deployed.
**Scope:** copy and presentation in `src/pages/Contact.jsx` only. Form fields, values, validation, the submit handler, the EmailJS/Apps Script integration, the payload and analytics/Ads tracking are unchanged. The only new import is the `CircleCheck` icon from `lucide-react`, which was already a dependency.

### 10.1 Changes
| Where | Before | After |
| --- | --- | --- |
| Notice at the top of the form | **"This is a ride request, not a confirmed booking."** We'll confirm your ride by phone or text. | **"Ready for Your Ride?"** (bold heading line) / "Fill out the form below, and our team will contact you to confirm your reservation details." Same teal box with the left accent. |
| Success panel heading | "Ride request received" | A teal check icon, then **"Thank You!"** with **"Your Ride Request Has Been Received."** on the line below |
| Success panel body | "**Your ride is not confirmed yet.** Our dispatch team will contact you by phone or text to confirm it." | "Our team will contact you by phone or text to review your ride details and confirm your reservation." |
| Kept unchanged | "Need it sooner? Call 781-777-8033." (tel link) and the "Submit another request" button | Same |

Both texts still say that the team confirms the reservation after it follows up, so neither implies that a booking is confirmed automatically. This is consistent with Terms §1 ("preliminary request"). The success panel previously showed no customer details, so there were none to keep.

### 10.2 Tests (all passed)
- `npm run build` passes, and `npm run check` reports 35 URLs with **0 problems**.
- The static form contract (source and built HTML) is **identical** to the Phase 1 polish contract.
- The browser regression suite (headless Chrome, 10 page and size combinations) gave the same results as the previous run, except for the expected copy changes:
  - The full round-trip booking sent the same EmailJS request: the same 21 `template_params`, endpoint and credential hash.
  - The analytics events on success are the same (`booking_submit`, `generate_lead`, the Ads `conversion`).
  - Validation on an empty submit, the coupon prefill and the error path are identical.
  - No console errors and no horizontal overflow at any size.
  - The success panel renders the new text (reviewed in a screenshot at 390px).
- Effect on layout: the form notice is about 22px taller than in section 9, which places the desktop left column about 10px lower (now about 36px lower than on the original site). Phone layouts are otherwise unchanged.
- During testing, EmailJS was intercepted (no emails sent), Google tags were blocked, and no webhook was configured.

### 10.3 Notes
- The client supplied the new wording. The words "reservation" and "confirm your reservation" now appear on the page, while the navigation still says "Book Now". It is still worth deciding on one set of labels across the site (section 5).
- Still not tested on a real phone or with real EmailJS delivery.

---

## 11. SEO Phase 2, step A (local SEO groundwork)

**Plan:** `SEO_GROWTH_PHASE2.md`, step A (approved). **Branch:** `seo-phase2-step-a` (from `mobile-booking-phase1` at `597e09e`). **Rollback tag:** `pre-seo-phase2-step-a`. Nothing was merged, pushed or deployed. No hosting, redirect, DNS or Cloudflare setting was changed.

### 11.1 Commits
| Commit | Items | Files |
| --- | --- | --- |
| `14b2c31` | SEO-01: page content prerendered inside `<main>` (it was in a hidden `<div>` after the footer on all 35 pages). SEO-02 (repo part): schema and ai-catalog page URLs use the trailing slash. New build checks. | `src/entry-server.jsx`, `scripts/check-dist.mjs`, `src/data/schema.js`, `public/ai-catalog.json`, `public/.well-known/ai-catalog.json`, `public/.well-known/ard.json` |
| `7af82d5` | SEO-09: the hero image is preloaded on `/` only. SEO-17: the sitemap no longer carries the build date as `lastmod`. | `index.html`, `scripts/postbuild.mjs` |
| `9ea07a1` | SEO-03: internal links (homepage area list, airport card, Services page, nearest-town links, related routes, all route-to-route links, closing "Request a Ride" CTA on town and route pages, hub-page prompt; the town-page button is relabelled from "Book a Ride" to "Request a Ride"). SEO-06: route meta descriptions ≤ 160 characters; "flight-tracked" removed from the event pages. | `src/data/landingPages.js`, `src/data/locations.js` (`nearby`), `src/data/services.js` (`homeLink`), `src/pages/LandingPage.jsx`, `src/pages/HubPage.jsx`, `src/pages/Services.jsx`, `src/sections/HomeServices.jsx`, `src/sections/ServiceAreas.jsx` |

`src/pages/Contact.jsx`, the EmailJS/Apps Script integration, the analytics code and the navigation are untouched.

### 11.2 Results (built site)
- **Content inside `<main>`:** 35/35 pages (before 0/35). There is no hidden Suspense segment, and every page has one H1 inside `<main>`.
- **Schema URLs without the trailing slash:** 0 (before 57 distinct URLs across 31 pages).
- **Hero preload:** on `/` only (before all 35 pages and `404.html`).
- **Inbound links from other pages' main content:**
  - Medfield 1 → 8, Dover 1 → 7, West Roxbury 1 → 7, Roslindale 1 → 6, Hyde Park 1 → 6
  - Portland 1 → 12, Gillette Stadium 1 → 13, cruise terminal 1 → 12, TF Green 12 → 26
  - Towns that used to be linked from every town page now receive links only from their neighbours and the homepage: Canton 14 → 6, Milton 14 → 5, Sharon 14 → 4 (Sharon is not on the homepage list because it is missing from `serviceAreas.js`; see SEO-07).
- **Homepage main-content links:** 2 → 13.
- **Route descriptions over 160 characters:** 0 (before 12). `/` (181) and `/about/` (174) are still over the limit; they were not in step A.
- **Lab speed** (headless Chrome, mobile emulation, 4× CPU slowdown, slow 4G, median of 3 runs):

  | Page | Layout shift (CLS) | LCP |
  | --- | --- | --- |
  | `/` | 0.891 → **0.021** | 2.8 → 2.6 s |
  | `/norwood-taxi/` | 0.885 → **0.011** | 1.6 → **0.8 s** |
  | `/contact/` | 0.886 → **0.012** | See below |

  - Before, the footer was painted first and then pushed down, so every page failed Google's CLS "good" limit of 0.1. They now pass.
  - On `/contact/` the booking page's 307 KB background photo now finishes downloading at about 4.9 s instead of 5.3 s, because the unused homepage hero is no longer fetched first. The old markup hid that photo from LCP measurement, so its lab LCP looked like 0.9 s; it is now reported honestly as about 5.0 s. Fixing that photo is SEO-10.

### 11.3 Tests (all passed)
- `npm run build`; `npm run check`: 35 URLs, **0 problems**, including the new checks. Run against the previous build, the same checks report 155 problems, which confirms they detect the old state.
- Form contract: **identical** to the previous version.
- Browser regression suite (10 page and size combinations): the booking submission payload, the analytics events, validation, the coupon prefill and the error path are **identical**; no console errors; no horizontal overflow.
- Extra page check at 390 and 1280 on `/`, `/norwood-taxi/`, `/walpole-taxi/`, `/logan-to-cape-cod/`, `/service-areas/`, `/routes/` and `/services/` (14 combinations): hydrated, one H1 in `<main>`, no console or hydration errors, no overflow.
- Screenshots reviewed: the homepage area list, the town-page CTA and links, the route links and the Services links.

### 11.4 Notes and limits
- The nearest-town lists were computed from approximate town-centre coordinates. They only choose which links appear; no distance is displayed.
- `ai-catalog.json` and its two copies were corrected in place, not merged into one generated file (removing published files was out of scope).
- SEO-02's edge redirect (`/page` → `/page/`), the cache rule (SEO-13) and the navigation change still need separate approval.
