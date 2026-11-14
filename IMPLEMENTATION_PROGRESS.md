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

**Files changed (2):** `src/sections/Hero.jsx` and `src/pages/Contact.jsx`. The total diff against the rollback tag is 62 lines added and 27 removed.

**Not changed (verified with `git diff pre-mobile-booking-phase1..HEAD`):** `.env`, `apps-script/`, `src/lib/` (analytics), `src/App.jsx`, `src/components/` (navigation, sticky bar, AddressInput), `src/data/`, `index.html`, `scripts/`, `public/`, `package.json` and `package-lock.json`.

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

1. **Desktop differences caused by the new wording.**
   - At 1280px the H1 "Request Your Ride" wraps to two lines. "Book Your Ride" fitted on one.
   - The new notice box makes the form about 90px taller. The left column is vertically centred against the form, so it sits about 76px lower.
   - Field sizes, columns and navigation are unchanged.
   - *Option:* use a shorter H1 such as "Request a Ride", or accept the wrap.
2. **CTA wording is now mixed.** The hero and form say "Request", while the navbar ("BOOK NOW"), the sticky bar ("Book"), the promo banner ("Book Now") and the `/contact/` page title ("Book a Ride") still say "Book". This was left as it is because navigation was out of scope. Align it in a later phase.
3. **The hero Call button feeds an existing, inflated conversion.** The new `tel:` link goes through the existing delegated click listener in `App.jsx`. That fires `click_to_call` (with `location: "body"`, since no tracking attribute was added, to avoid changing analytics), `phone_call_click` and the Google Ads `phoneCall` conversion. Expect more "phone call" conversions in Ads. **These are taps, not bookings** (audit `TRK-02`).
4. **Focus and reading order on mobile.** Below `lg` the DOM order (H1, intro, contact links, form) differs from the visual order (H1, form, intro, contact links). For keyboard and screen-reader users the order is still logical, but it doesn't match the screen. Desktop is unaffected.
5. **A small overlap on 375×667.** On first load, the bottom 9px of the "Explore our services" text link sits under the fixed sticky bar until the user scrolls. Both CTA buttons are fully visible.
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
