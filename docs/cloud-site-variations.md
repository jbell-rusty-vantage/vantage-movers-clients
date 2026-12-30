# Preview and promotion

How to show a website change to the Owner safely, and how it reaches production. Past previews and test records are in the [archive](archive/site-preview-status.md).

## Rules

- A preview never uses the production API or its secret.
- Never promote a preview build to production. It can hold preview data and settings. Merge the source to `main` and let the production workflow rebuild it.
- The Owner picks a design. Passing checks do not replace that choice.
- `source_company` names the partner. Never use it for a design variation.
- A quote on the production site creates a real lead. Get permission first, then follow [the production quote test](production-quote-test.md).

## Vercel projects

| App | Vercel project | Root |
| --- | --- | --- |
| Partner pages | `vantage-movers-clients` | `apps/clients` |
| Main Site | `vantage-movers-clients-main-site` | `apps/main-site` |

GitHub Actions deploys both from the repository root; native Vercel Git deploys are off. A change to docs alone does not deploy.

## Settings

| Setting | Production | Preview |
| --- | --- | --- |
| `VANTAGE_API_BASE_URL` | `https://vantage-movers-main-server.vercel.app` | `https://vantage-sites-preview-api.vercel.app` |
| `VANTAGE_API_SECRET` | Production secret | Separate preview secret |
| `VANTAGE_API_PROTECTION_BYPASS` | Unset | The preview API's bypass, server only |
| `FORM_LEAD_ROUTE`, Main Site only | Leave as set | `api/v1/form-leads` |
| `GOOGLE_SERVICE_ACCOUNT_JSON`, Main Site only | Places credential | The same credential and quota |
| `VERCEL_ENV` | `production` | `preview`; set it yourself in local and cloud preview builds |

With `VERCEL_ENV=preview`, the [address check](../packages/api-client/src/environment.ts) refuses a missing, invalid or production API address. No secret takes a `NEXT_PUBLIC_` prefix or goes to the browser.

Main Site previews take their API settings from GitHub: secrets `VANTAGE_PREVIEW_API_SECRET` and `VANTAGE_PREVIEW_API_PROTECTION_BYPASS`, and variable `VANTAGE_PREVIEW_API_BASE_URL`. Partner previews take them from the Vercel Preview settings.

## The isolated preview API

It runs from branch `agent/site-preview-api` of the main server, not its `main`; see `docs/site-preview-api.md` there. It writes to `testvantagemovers_sitepreview`, refuses endpoints the websites do not need, has no scheduled jobs, and turns off Granot, messaging and Sheets. `TEST_MODE` alone does not turn off Granot; the separate CRM flag does. It also hosts the Owner's preview copy editor.

## Before asking for approval

1. Lint, types, tests and a production build pass from a clean checkout.
2. Check phone and desktop widths, keyboard use, policy links, and a failed quote as well as a successful one.
3. Send one synthetic quote through the preview, then read the saved lead back from the preview API. A 2xx alone proves neither a saved lead nor delivery.
4. Record the commit, the deployment address and what was not checked.

## Promote and roll back

Merge the approved source into `main` after merging the latest `main` into it and repeating the checks. Afterward, check production pages with reads only. To roll back, revert on `main` and let it rebuild, or return to the previous production deployment.

## Building on Windows

Build one app at a time: `pnpm turbo build --concurrency=1`. Parallel builds have run this laptop out of memory. CI uses Node 24 and pnpm 10.13.1.

## Design inputs

The Owner's two reference designs are only on jbell's computer, in the untracked folder `site_variations_preview_HTMLS`. They are pictures of an idea, not working pages. The live drafts are PRs 4 and 5; see the [Main Site map](main-site-implementation-map.md#design-drafts-not-live).
