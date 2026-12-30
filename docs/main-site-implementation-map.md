# Main Site implementation map

`apps/main-site`, package `@vantage/main-site`, local port 3001, live at www.vantagehomemovers.com. The [website map](website-implementation-map.md) covers lead intake, environments and deployment.

## Pages and copy

| What | Where |
| --- | --- |
| Phone, email, hours, license, services, FAQ, navigation | [content.ts](../apps/main-site/src/lib/content.ts). The phone is `business.phoneDisplay`, (888) 477-9232 |
| Photos | [images.ts](../apps/main-site/src/lib/images.ts) |
| Homepage section order | [HomePage.tsx](../apps/main-site/src/components/HomePage.tsx), with one file per section in [sections](../apps/main-site/src/components/sections) |
| Section colors, corners and spacing | [lib/playground](../apps/main-site/src/lib/playground). The name comes from a retired Storybook lab; the values are live |
| Fonts | [fonts.ts](../apps/main-site/src/lib/fonts.ts). Red Hat Display and Manrope in the hero and most sections, Source Sans 3 in reviews, Bricolage Grotesque and Hanken Grotesk as site defaults. The files are in [src/fonts](../apps/main-site/src/fonts), so builds never call Google Fonts |
| Policies | [legal/docs.ts](../apps/main-site/src/content/legal/docs.ts) |
| Site address, title and sitemap | [site.ts](../apps/main-site/src/lib/site.ts), [sitemap.ts](../apps/main-site/src/app/sitemap.ts). [robots.ts](../apps/main-site/src/app/robots.ts) blocks crawlers outside Production |
| `/ready-to-move`, `/your-rights` | Redirect to PDFs on fmcsa.dot.gov: [2006 brochure](../apps/main-site/src/app/ready-to-move/route.ts), [2013 rights booklet](../apps/main-site/src/app/your-rights/route.ts) |
| `/carrier-contacts` | Links to the carrier request Google Form |

**Reviews.** The [homepage](../apps/main-site/src/app/page.tsx) asks the main server for up to 100 published testimonials, refreshed every five minutes, and streams them in. With none, the [carousel](../apps/main-site/src/components/sections/TestimonialsSection.tsx) is hidden and the [contact section](../apps/main-site/src/components/sections/GetInTouchSection.tsx) shows its bundled review.

**Carrier list.** [`/consumer-information`](../apps/main-site/src/app/consumer-information/page.tsx) lists the active moving carriers from the main server, or a phone number when there are none.

## The quote form

1. The [hero](../apps/main-site/src/components/sections/HeroSection.tsx) and the contact section each show a [QuoteWizard](../apps/main-site/src/components/interactive/QuoteWizard.tsx). Step one takes both ZIPs, the date and the move size. Step two takes name, email, phone and an SMS checkbox that starts checked.
2. A five-digit ZIP is looked up through [Places autocomplete](../apps/main-site/src/app/api/places/autocomplete/route.ts), which needs `GOOGLE_SERVICE_ACCOUNT_JSON`. The typed ZIP stays when lookup finds nothing or fails. `/api/places/details` is unused on `main`; the design drafts below call it.
3. The wizard makes a reference starting `MS-`, adds up to 24 characters of an incoming `ref_no`, and makes a separate `LID` plus 13 hex digits.
4. It posts to its own [`/api/quote`](../apps/main-site/src/app/api/quote/route.ts). The handler ignores any source the browser sends and always uses `main_site` and `vantagehomemovers.com` from [`MAIN_SITE`](../apps/main-site/src/content/partners.ts). It asks for Granot posting. `sms_consent` wins over `smsConsent`.
5. The lead goes to `FORM_LEAD_ROUTE`, or `api/v1/form-leads` when that is unset.
6. Bad input returns 400. An upstream failure returns its status, or 502, with `leadCaptured: false`; the form keeps every answer and both identifiers, and shows a retry or call message. Success shows **Request Received**. The `low` and `high` numbers in the answer are [placeholders](../apps/main-site/src/lib/estimate.ts), not prices.

## Design drafts, not live

[PR 4](https://github.com/jbell-rusty-vantage/vantage-movers-clients/pull/4) (`agent/main-site-optimization`, English and Spanish) and [PR 5](https://github.com/jbell-rusty-vantage/vantage-movers-clients/pull/5) (`agent/main-site-canyon`) add Owner-edited copy, images and reviews.

- The [layouts](https://github.com/jbell-rusty-vantage/vantage-movers-clients/blob/dc61ef0/apps/main-site/src/app/%28en%29/layout.tsx) load saved content through [`getSiteContent`](https://github.com/jbell-rusty-vantage/vantage-movers-clients/blob/dc61ef0/apps/main-site/src/lib/cms/server.ts) from the preview API's `GET /api/v1/site-preview/cms`. Built-in copy covers anything missing.
- The Owner edits it in Admin's [Setup, Website editor](https://github.com/jbell-rusty-vantage/vantage-admin/tree/460a608/components/setup/website). The [preview server CMS](https://github.com/jbell-rusty-vantage/vantage-movers-server/blob/b926311e/docs/knowledge/services/site-preview-cms.md) owns the rules for edits, images and review selection.
- Content reads and quote posts are separate, so a preview can show saved copy while its quote form fails.
- On `main`, `ComplianceBar`, `CheckListItem`, `StatBadge` and `ServiceIcon` are unused. They stay because these branches use or edit them.

## Checks

From the monorepo root. No test sends a real lead.

```sh
pnpm --filter @vantage/main-site typecheck
pnpm --filter @vantage/main-site lint
pnpm --filter @vantage/main-site exec vitest run --config vitest.unit.config.mts
node --test packages/api-client/src/environment.test.mjs
```

The [quote route tests](../apps/main-site/src/app/api/quote/route.test.ts) check the forced source, the LID, the SMS and Granot flags, and failed capture.

Both deploy workflows first run [verify-build-api.mjs](../apps/main-site/scripts/verify-build-api.mjs). It needs `VANTAGE_API_SECRET` and stops the build unless the API returns at least one published testimonial and one active carrier.
