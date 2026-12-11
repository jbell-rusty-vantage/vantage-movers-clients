# Vantage Movers Monorepo

pnpm workspace containing the public marketing Next.js apps and shared packages.

Start with the [website implementation map](docs/website-implementation-map.md) for a route-to-service trace, test commands and environment boundaries. See [agent guidance](AGENTS.md) for the workspace conventions.

## Structure

```
apps/
  clients/     Partner landing pages (Top10, TBM, etc.) → vantagemoves.com
  main-site/   Vantage organic Main Site → vantagehomemovers.com
packages/
  api-client/  Server-only vantage-main-server API client
  styles/      Brand tokens, base CSS, Tailwind preset
  utils/       Shared helpers (cn)
```

`vantage-main-server` and `vantage-admin` remain in separate repositories.

## Setup

Run `pnpm install` at the root. For local integration, configure the relevant app with its own approved server environment. Use mocked quote capture for offline checks and see the [environment map](docs/website-implementation-map.md#local-preview-and-production) before sending requests.

## Development

```bash
pnpm dev:clients      # http://localhost:3000
pnpm dev:main-site    # http://localhost:3001
pnpm dev              # both apps via Turborepo
```

## Build & check

```bash
pnpm build
pnpm typecheck
pnpm lint
```

## Vercel

Each app is a separate Vercel project linked to this repo:

| App | Root Directory | GitHub secret |
|-----|----------------|---------------|
| Clients | `apps/clients` | `VERCEL_PROJECT_ID_MOVERS_CLIENTS` |
| Main Site | `apps/main-site` | `VERCEL_PROJECT_ID_MOVERS_MAIN_SITE` |

In each Vercel project settings:

1. Set **Root Directory** to the app path above.
2. Enable **Include source files outside of the Root Directory in the Build Step**.
3. Keep **Git deployments disabled** (`vercel.json` in each app).

Deploys run via GitHub Actions (prebuilt output), same as before the monorepo migration.

Run `vercel pull`, `vercel build`, and `vercel deploy` from the **repository root**. Each Vercel project's Root Directory setting (`apps/clients` or `apps/main-site`) tells the CLI where the app lives — do not also `cd` into that folder in CI or paths will double up.

## Shared packages

Import from apps using workspace protocol:

```ts
import { getTestimonials } from "@vantage/api-client";
import { cn } from "@vantage/utils";
```

```css
@import "@vantage/styles/base.css";
```
