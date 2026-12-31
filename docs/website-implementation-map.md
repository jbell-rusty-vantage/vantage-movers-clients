# Website implementation map

Two Next.js apps, each its own Vercel project. Code wins over this page when they disagree.

| App | Package and local port | Live at | Details |
| --- | --- | --- | --- |
| Main Site | `@vantage/main-site`, 3001 | www.vantagehomemovers.com | [Main Site map](main-site-implementation-map.md) |
| Partner pages: `/`, `/top10`, `/tbm`, `/tbm-primes` | `@vantage/clients`, 3000 | vantagemoves.com | [Partner sites map](partner-sites-implementation-map.md) |

Shared code: [`packages/api-client`](../packages/api-client/src/index.ts) (both apps), [`packages/ui`](../packages/ui/src/MoveDatePicker.tsx) and [`packages/utils`](../packages/utils/src/index.ts) (Main Site only).

## Find it fast

| Looking for | Partner pages, `apps/clients/` | Main Site, `apps/main-site/` |
| --- | --- | --- |
| Sales phone | `src/content/partners.ts`, one `phone` per partner; root phone in `src/content/site.ts` | `src/lib/content.ts`, `business.phoneDisplay` and `phoneHref` |
| Lead source and site label | `src/content/partners.ts`, `sourceCompany` and `sourceCompanySite` | `src/content/partners.ts`, `MAIN_SITE`; forced in `src/app/api/quote/route.ts` |
| Page copy and FAQ | In each `src/components/sections/*.tsx` | `src/lib/content.ts` |
| Quote form and its rules | `src/components/quote-form/QuoteForm.tsx`, `src/schemas/quote-form.schema.ts` | `src/components/interactive/QuoteWizard.tsx`, `src/schemas/quote-form.schema.ts` |
| Adding a field or a move size | [Main server first](../.cursor/rules/project-organization.mdc), or quotes are refused | Same |
| Where the quote is posted | `src/app/api/quote/route.ts` | `src/app/api/quote/route.ts` |
| `ref_no` | Session cookie per partner, `src/lib/partner-reference.ts`; [full path to Granot](partner-sites-implementation-map.md#ref_no-from-the-ad-to-granot) | Added to the `MS-` reference in `QuoteWizard.tsx`, no cookie |
| ZIP lookup | `src/app/api/zip-suggestions/route.ts`, bundled directory | `src/app/api/places/autocomplete/route.ts`, Google |
| Offer amount and timing | `src/content/promo.ts`; per-page seconds in `src/components/promo/PromoProvider.tsx`. The thank-you page has its own "$500 off" text in `src/components/quote-form/QuoteConfirmation.tsx` | None |
| Invoca call tracking | `src/components/analytics/Invoca.tsx`; tag IDs in `partners.ts` | None |
| Policies | `src/content/legal/` | `src/content/legal/docs.ts` |
| Federal PDFs, `/your-rights` and `/ready-to-move` | `src/app/<name>/route.ts`, 2022 editions on fmcsa.dot.gov | `src/app/<name>/route.ts`, 2013 and 2006 editions on fmcsa.dot.gov |
| Styles | `src/styles/landing.css` for landing sections and color tokens | Tailwind; tokens in `src/app/globals.css`, section colors in `src/lib/playground/` |
| Fonts | `src/lib/fonts.ts`: Archivo | `src/lib/fonts.ts`: Red Hat Display in the hero |
| Lead retries | `LEAD_RETRY_DELAYS_MS` in `packages/api-client/src/index.ts` | Same |
| Production deploy | `.github/workflows/vercel-movers-clients-production.yml` | `.github/workflows/vercel-movers-main-site-production.yml` |
| Browser tests | `e2e/`; see [offline checks](partner-sites-implementation-map.md#offline-checks) | None |

## Where a quote becomes a Form Lead

1. The browser calls its own app's `POST /api/quote`. The [Main Site handler](../apps/main-site/src/app/api/quote/route.ts) fixes the source and validates a LID. The [partner handler](../apps/clients/src/app/api/quote/route.ts) checks the source against its own list and pins every partner to `api/v1/form-leads`.
2. The [server-only API client](../packages/api-client/src/index.ts) sends JSON with `x-api-secret` and the optional Vercel protection bypass. Its route is the caller's explicit one, then `FORM_LEAD_ROUTE`, then `api/v1/form-leads`. It sends a lead up to three times, 1 and 3 seconds apart, when the main server does not answer or answers 5xx. All attempts share one `x-request-id`, the server's idempotency key, so a lost answer cannot create a second lead. A network failure comes back as status `0`.
3. The main server checks the API secret, validates the lead, then saves it and handles Granot, Sheets and messaging. That is [`v1.routes.ts`](https://github.com/jbell-rusty-vantage/vantage-movers-server/blob/main/src/routes/v1.routes.ts), [`runExistingCreateFormLead`](https://github.com/jbell-rusty-vantage/vantage-movers-server/blob/main/src/services/domainCommands/existingWrites.ts) and [the Form Lead service](https://github.com/jbell-rusty-vantage/vantage-movers-server/blob/main/src/services/leads/formLead.service.ts). It answers `201` as soon as the lead is saved. Since December 29, 2026, Granot, the text message and Sheets run after that answer, so a fast `201` says nothing about Granot.
4. If saving fails, [website recovery](https://github.com/jbell-rusty-vantage/vantage-movers-server/blob/main/src/services/leads/formIntakeRecovery.ts) can answer `202` with a `receipt_id` and `capture_status` of `queued` or `granot_only`. This covers every website form since December 28, 2026. Both websites treat any 2xx as captured and drop the receipt, so a visitor's confirmation does not prove that Mongo holds the lead or that Granot received it.

The client also reads published testimonials and active moving carriers, refreshed every 300 seconds. Failed testimonial reads give an empty list. A carrier read that fails partway keeps the pages it already has.

## Local, Preview and Production

| Environment | Code and configuration |
| --- | --- |
| Local | `pnpm dev:main-site` or `pnpm dev:clients`. **A missing or invalid `VANTAGE_API_BASE_URL` falls back to the production API**, so a localhost quote can create a real lead. Set `VERCEL_ENV=preview` to make [`resolveApiBaseUrl`](../packages/api-client/src/environment.ts) refuse that. |
| Preview | Every branch push and pull request that touches an app deploys it: [Main Site](../.github/workflows/vercel-movers-main-site-preview.yml), [partner pages](../.github/workflows/vercel-movers-clients-preview.yml). Previews use the isolated API; see [preview and promotion](cloud-site-variations.md). |
| Production | Merging to `main` deploys. Each production workflow runs when its own app, `packages/**`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `turbo.json` or the workflow itself changes, so **shared changes deploy both sites**. Native Vercel Git deploys are off in each app's `vercel.json`. Both workflows pin the production API address for the build. |

Server settings: `VANTAGE_API_SECRET` (required), `VANTAGE_API_BASE_URL`, `VANTAGE_API_PROTECTION_BYPASS` (Preview), `FORM_LEAD_ROUTE` and `GOOGLE_SERVICE_ACCOUNT_JSON` (Main Site). List a new one in [turbo.json](../turbo.json).

Check the address rules without traffic: `node --test packages/api-client/src/environment.test.mjs`.

## Other pages

- [Preview and promotion](cloud-site-variations.md): the isolated API and how a variation reaches production.
- [One real production quote](production-quote-test.md): needs permission first.
- [Archive](archive/README.md): finished work and dated evidence.
