# Partner landing pages and quote capture

The partner app is `@vantage/clients` in [apps/clients](../apps/clients/AGENTS.md), with local port 3000. Its root is another landing page in this app. The organic site lives in the monorepo's separate `@vantage/main-site` app.

## Current state (December 29, 2026)

Checked on the live site and against the deployed main server (`c30376ac`).

- **Pages:** `/`, `/top10`, `/tbm` and `/tbm-primes`, each with its own phone and its own copy of the policies. `/getmovers` is gone (404).
- **References:** each partner page keeps its own [`ref_no`](#ref_no-from-the-ad-to-granot).
- **Offer:** the $500 pop-up shows only on the four landing pages.
- **Links:** footer links, links inside policies and the thank-you page's privacy link open a new tab. The logo and breadcrumb stay in the same tab.
- **Search and AI:** an llms.txt for each landing page, robots.txt, a sitemap and one share image.
- **Waiting on the Owner:** hiding the partner pages from search, mentioning text messages beside the quote button, and confirming the $500 offer and $1,899 price.

## Landing pages, phone and attribution

Each entry point passes its [partner configuration](../apps/clients/src/content/partners.ts) and server-fetched testimonials to [LandingPage](../apps/clients/src/components/LandingPage.tsx). That component owns the shared hero, featured logos, services, reviews, differentiators, coverage map, savings, FAQ and final CTA. [Hero](../apps/clients/src/components/sections/Hero.tsx) supplies the selected source and phone to QuoteForm.

The values in this table come from [partners.ts](../apps/clients/src/content/partners.ts).

| Entry point | `source_company` | `source_company_site` | Configured sales phone |
| --- | --- | --- | --- |
| [`/`](../apps/clients/src/app/page.tsx) | `main_site` | `vantagequotes.com` | (888) 477-9232 |
| [`/top10`](../apps/clients/src/app/top10/page.tsx) | `top10_leads` | `vantagemoves.com/top10` | (888) 724-0625 |
| [`/tbm`](../apps/clients/src/app/tbm/page.tsx) | `tbm_leads` | `vantagequotes.com/tbm` | (888) 316-4387 |
| [`/tbm-primes`](../apps/clients/src/app/tbm-primes/page.tsx) | `tbm_prime_leads` | `vantagequotes.com/tbm-primes` | (888) 308-3612 |

All four are live on **vantagemoves.com**. The `vantagequotes.com…` values above are reporting labels the main server matches on, not addresses: `vantagequotes.com/tbm` returns 404. Do not change them alone; the server's [outage recovery](website-implementation-map.md#where-a-quote-becomes-a-form-lead) recognizes each page by its exact pair.

Top10 has one number, (888) 724-0625. (888) 397-1005 was retired on December 28, 2026. Calls to the root number, (888) 477-9232, become Call Leads but stay off the lead sheets.

`/getmovers` was retired on December 28, 2026 and returns 404, including its policy and thank-you pages. The quote handler still accepts `get_movers_leads` from pages opened before then.

- [Header](../apps/clients/src/components/layout/Header.tsx), [Footer](../apps/clients/src/components/layout/Footer.tsx) and [PromoProvider](../apps/clients/src/components/promo/PromoProvider.tsx) independently resolve the route for branding and phone links. The root has no partner logo. TBM Main uses Best Moving, Prime uses Prime Moving Experts, and Top10 uses the supplied wordmark. [CallLink](../apps/clients/src/components/ui/CallLink.tsx) formats dial targets and records click locations. Confirmation uses the same partner phone.
- [Invoca](../apps/clients/src/components/analytics/Invoca.tsx) loads one asynchronous provider script per campaign document. TBM Main uses 2054/1311993143 and Prime uses 2054/1745759082; each tag swaps only its own page number, so they are not interchangeable. Top10 keeps 1666/0059077809 on vantagemoves.com only. The code still allows TBM tags on vantagequotes.com, which no longer serves these pages. The root page has no Invoca tag. Invoca replaces numbers once when it loads, so CallLink asks it to run again whenever a phone link is added later, such as in the offer or on the confirmation page. Local and preview hosts do not load Invoca. The server maps the three existing source IDs to TBM Forms, TBM Prime Forms and Top10 Forms. Matching a live call requires separate provider evidence.
- [Partner reference](../apps/clients/src/lib/partner-reference.ts) trims `ref_no`, accepts up to 256 UTF-8 bytes, and rejects controls and unpaired surrogates. A valid current query value updates that partner's own host-scoped session cookie on arrival (`vantage_top10_ref`, `vantage_tbm_ref`, `vantage_tbm_primes_ref`) and takes precedence at submit. With no valid current value, the form tries the saved value. Storage errors are tolerated. Two partners can issue the same number, so no page reads another partner's cookie. The root page only uses its current query value. [Hash recovery](../apps/clients/src/lib/hash-parameters.ts) moves parameters that a redirect left after `#quote` back into the query first. Lead source comes from the route's config, independently of the reference.
- Every policy has a copy inside each partner path, such as `/top10/privacy`, so visitors keep the header, number and Invoca tag of the page they came from. [PolicyRoute](../apps/clients/src/components/policy/PolicyRoute.tsx) builds the canonical and partner copies of Privacy, Terms, SMS Privacy, SMS Terms, Cancellation and Consumer Information from [one set of documents](../apps/clients/src/content/legal). Partner copies are noindex. The Cancellation Policy keeps its own cancellation line, (954) 839-6936, so existing customers do not count as campaign calls. Use `partnerPath` for any new internal link. Footer links, and links between policies, open a new tab so the visitor keeps their page and quote. A new tab starts its own offer limit and does not inherit `?qa=1`.
- The shared API client reads published testimonials from the main server. [Testimonials](../apps/clients/src/components/sections/Testimonials.tsx) fills the carousel with up to eight distinct reviews, preferring API results and filling remaining slots from [local reviews](../apps/clients/src/content/reviews.ts).
- The [offer trigger](../apps/clients/src/hooks/usePromoTrigger.ts) tracks inactivity, eligible exit intent and the per-tab automatic display. PromoProvider limits the offer to the four landing pages, so policy and thank-you pages never show it. It gives the root and Top10 a 10-second inactivity limit, disables root exit intent, and uses [the configured duration](../apps/clients/src/content/promo.ts) elsewhere. The savings button in the quote panel uses the same provider. Focus in the form, the date input and a pending submission affect suppression.

## ref_no: from the ad to Granot

`ref_no` is the partner's own click or lead number. It never decides the lead source; the page does.

| Visit | `ref_no` sent with the lead |
| --- | --- |
| `/tbm?ref_no=A` | `A`, and remembered for TBM |
| Back to `/tbm`, `/tbm#quote`, or "Get a Quote" from `/tbm/privacy` in the same browser session | `A` |
| `/tbm?ref_no=B` later | `B`, which replaces `A` |
| `/top10` or `/tbm-primes` after only visiting TBM | None. Partners never share a reference, even when their numbers match |
| `/?ref_no=A`, then `/` | `A` only while it is in the address. The root page remembers nothing |
| `/tbm#quote?ref_no=A` | `A`. A script in the page moves it back into the query |
| `/tbm%23quote?ref_no=A` | `A`. The site redirects to `/tbm?ref_no=A` |
| Blank, over 256 bytes, or with control characters | Ignored; a remembered reference is used if there is one |

1. **Page:** [partner-reference.ts](../apps/clients/src/lib/partner-reference.ts) keeps it in a session cookie, one per partner. [hash-parameters.ts](../apps/clients/src/lib/hash-parameters.ts) and the redirects in [next.config.ts](../apps/clients/next.config.ts) repair misplaced parameters.
2. **`POST /api/quote`:** cleans it again. A bad reference is dropped, but the lead is still sent.
3. **Main server:** stores it as `ref_no` on the Form Lead. With none, Top10 leads store an empty value and all others store `not provided`.
4. **Granot and Sheets:** Granot receives it as `leadno`, empty when there is none. The server's Granot matching uses that value to find the lead again, so do not rename, shorten or reuse it. The lead sheet row carries it too.

A missing reference is not always a fault: the visitor may have arrived without one. To check quickly, compare the share of leads with a reference per source before and after a change.

## ZIP entry, submission and confirmation

1. [QuoteForm](../apps/clients/src/components/quote-form/QuoteForm.tsx) advances through Location (pickup and destination ZIPs), Info (native date and move size), and Estimate (first name, last name, email and phone). React Hook Form keeps values across steps and validates each step against the [shared schema](../apps/clients/src/schemas/quote-form.schema.ts). The phone must be a dialable 10-digit U.S. number, with an optional leading 1. The client joins the two trimmed names for the existing intake name field. Every step links to Privacy and explains contact for moving updates, offers and related information. The current form sends `sms_consent: true` on submission. The wording beside the button does not mention text messages; only the linked policies do. Whether to add that is an open Owner decision.
2. [ZipCompletionField](../apps/clients/src/components/quote-form/ZipCompletionField.tsx) debounces a three-digit prefix by 250 ms. Both fields reuse cached results from [GET /api/zip-suggestions](../apps/clients/src/app/api/zip-suggestions/route.ts), which uses the bundled U.S. ZIP directory. The field filters to five suggestions and supports keyboard or pointer selection. A manually entered five-digit ZIP can pass even when lookup cannot verify it. This app makes no Google Places calls.
3. The browser posts the validated fields, attribution and consent to the partner app's [POST /api/quote](../apps/clients/src/app/api/quote/route.ts). It revalidates, maps the fields to the Lead contract and falls back to `main_site` for an unknown source. Every partner sets `post_to_granot: true` and explicitly selects `api/v1/form-leads` on the [server-only client](../packages/api-client/src/index.ts), so the `FORM_LEAD_ROUTE` override does not apply to this app. Top10 also forces `vantagemoves.com/top10`. Every page's reference is cleaned or omitted. The handler runs in UTC, so its move date check accepts any date that is still today at UTC-12. The route accepts older `smsConsent` callers when `sms_consent` is absent.
4. The main server owns Lead creation and downstream work. The website client treats any successful upstream HTTP status as capture, including a `202` from the [website-intake recovery path](website-implementation-map.md#where-a-quote-becomes-a-form-lead). Clients returns `leadCaptured: true` in that case and discards the upstream receipt and capture status. The page can advance while durable Lead creation is pending. The answer to the browser is only `leadCaptured`; there is no price estimate. Confirmation promises a coordinator callback. Verify Lead persistence, Granot delivery and SMS separately in the owning system.
5. On an upstream error the website handler returns `502` with `leadCaptured: false` for every partner. The browser also handles errors in the request or response. It displays a retry or call message, retains entered values while the form stays mounted, and clears the in-progress and promo suppression state. A guard blocks simultaneous submissions from the same form. The [server client](website-implementation-map.md#where-a-quote-becomes-a-form-lead) retries safely on its own. The browser does not: if every attempt fails, the visitor's own retry is a new request.
6. With a successful response and `leadCaptured: true`, the form replaces the current history entry with [`/thank-you`](../apps/clients/src/app/thank-you/page.tsx) at the root or [`/<partner>/thank-you`](../apps/clients/src/app/%5Bpartner%5D/thank-you/page.tsx) for configured partners. These are directly accessible pages. [QuoteConfirmation](../apps/clients/src/components/quote-form/QuoteConfirmation.tsx) shows the $500 call offer (written in the component, not read from `promo.ts`), the callback steps and the partner's sales phone, and PromoProvider suppresses automatic offers there.

## Owner template V2

The sections use the owner’s layout and photos. The responsive rules and color tokens are in [landing.css](../apps/clients/src/styles/landing.css). It loads after [base.css](../apps/clients/src/styles/base.css), which only sets element defaults. The shared [quote panel](../apps/clients/src/components/quote-form/QuoteForm.tsx) supports both #quote and #quote-form. Every landing page uses the same [offer dialog](../apps/clients/src/components/promo/OfferDialog.tsx), whose online option resumes the current form. Native scrolling, IntersectionObserver and CSS transitions handle the review and discount interactions with reduced-motion support.

Before promotion confirm the $500 offer, $1,899 qualifying price, tariff note, review verification, award badge and photo rights with the owner. The map routes are illustrative. Test number substitution and call attribution on the actual campaigns separately.

## Search, AI and link previews

- [llms.ts](../apps/clients/src/content/llms.ts) writes `/llms.txt` and one file per partner, such as `/top10/llms.txt`. Partner files give only the main number, so an AI assistant cannot credit a partner with calls it did not send. Keep unconfirmed offers and Vantage prices out of these files. Market prices, competitor facts and federal rules in the root file were checked on December 29, 2026; recheck their sources before changing that date.
- [robots.ts](../apps/clients/src/app/robots.ts) blocks preview deployments and allows production. [sitemap.ts](../apps/clients/src/app/sitemap.ts) lists the root and the canonical policies, not the partner copies.
- The partner landing pages are still indexable. Hiding them from search (`noindex`) is an open Owner decision, because organic visits to them are credited to the partner.
- [opengraph-image.jpg](../apps/clients/src/app/opengraph-image.jpg) is the preview for every shared page. It carries no phone number for the same reason.

## Vercel measurements

[SiteAnalytics](../apps/clients/src/components/analytics/SiteAnalytics.tsx) uses Vercel Web Analytics and Speed Insights. [Measurement filtering](../apps/clients/src/lib/analytics.ts) strips the query and fragment from measurement URLs. It leaves the browser URL intact for Invoca and lead intake. Vercel supplies visitor counts, pageviews, device type and bounce metrics. Filter to the four entry paths above when reporting acquisition.

| Event | Interpretation |
| --- | --- |
| form_started | First nonempty ZIP input per mounted form |
| form_step_viewed | First arrival at move_details or contact_info per mounted form |
| form_submit_attempted, form_submit_success, form_submit_failed | Each submission attempt and its outcome. Success requires leadCaptured. A thank-you page visit alone never counts. |
| phone_clicked | Phone link interaction by location. Separate landing and confirmation using page_type. Use call records to verify actual calls. |
| form_validation_error, zip_not_recognized | Field and error category only. No entered values. |

Each custom event has source_company and landing_path. For an internal walkthrough, append ?qa=1 to the landing URL (or &qa=1 after existing parameters). This mutes Vercel measurements in that tab until ?qa=0 or tab close. If session storage is unavailable the flag only works on the current URL. The flag does not stop real lead capture, calls or Invoca. Use intercepted submissions for browser checks.

## Offline checks

From the monorepo root, run the Clients typecheck and its Node-environment Vitest suite.

```powershell
pnpm --filter @vantage/clients typecheck
pnpm --filter @vantage/clients exec vitest run --config vitest.unit.config.mts
```

The [Vitest config](../apps/clients/vitest.unit.config.mts) selects `src/**/*.test.ts`. The [quote handler tests](../apps/clients/src/app/api/quote/route.test.ts) mock the shared client and check attribution, the intake route and Granot flag, failed captures, same-day move dates, optional reference and consent forwarding. [Reference tests](../apps/clients/src/lib/partner-reference.test.ts) cover cookie behavior, validation and cross-partner isolation.

The fixtures use Playwright with a default base URL of `http://127.0.0.1:3000`. From `apps/clients`, start the local app with a loopback API and dummy credential. The app uses bundled reviews when the API port is closed. If using a loopback mock, return an empty testimonial list for the fallback review fixture.

```powershell
$env:VERCEL_ENV = 'preview'
$env:VANTAGE_API_BASE_URL = 'http://127.0.0.1:45989'
$env:VANTAGE_API_SECRET = 'offline-fixture-dummy'
$env:VANTAGE_API_PROTECTION_BYPASS = 'offline-fixture-dummy'
node node_modules/next/dist/bin/next dev --webpack --hostname 127.0.0.1 --port 3000
```

For a release check, use a production build instead: run `next build` and then `next start --hostname 127.0.0.1 --port 3000` with the same variables.

Run Playwright in another shell from `apps/clients` with installed Chrome. The quote fixtures intercept POSTs at the browser boundary. [Archivo](../apps/clients/src/lib/fonts.ts) is bundled with the supplied V2 artwork. Another port: start the app on it, then set `$env:CLIENTS_TEST_PORT = '3100'` before the command below. The suite has 76 tests in ten files; run a few files at once in separate shells to save time. Six at once ran a 16 GB laptop out of memory and caused false failures, so rerun a failed file alone before trusting it.

```powershell
$env:PLAYWRIGHT_CHANNEL = 'chrome'
node node_modules/playwright/cli.js test e2e --workers=1 --reporter=line --output="$env:TEMP/vantage-landing-e2e"
```

- [Landing and ZIP fixture](../apps/clients/e2e/landing-quote.spec.ts) exercises the local ZIP lookup, manual continuation, disclosure, and the retry control and retained fields after a mocked failed capture. It also compares the displayed phone and dial target across example routes.
- [Offer and successful capture fixture](../apps/clients/e2e/top10-offer.spec.ts) holds a mocked successful POST pending, checks `sms_consent: true` and promo suppression, then verifies the Top10 thank-you page and its call link.
- [Campaign fixture](../apps/clients/e2e/invoca.spec.ts) serves local HTML and assets under intercepted campaign URLs. It checks the script request and tag without loading the provider.
- [Reference](../apps/clients/e2e/partner-reference.spec.ts) and [hash](../apps/clients/e2e/quote-hash.spec.ts) fixtures check that each partner keeps only its own `ref_no`, and that it survives `#quote` and `%23quote` redirects.
- [Discovery fixture](../apps/clients/e2e/discovery.spec.ts) checks the llms.txt files, sitemap, robots.txt and link previews.
- [Savings fixture](../apps/clients/e2e/savings.spec.ts) checks the discount tags' hover and tap animation. It hovers again if the page moves, and reads the tap's style when the animation ends, because polling a 480 ms animation is a race.
- [Reviews fixture](../apps/clients/e2e/testimonials.spec.ts) exercises the carousel at four widths.
