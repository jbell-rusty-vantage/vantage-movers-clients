<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Vantage websites

pnpm and Turborepo monorepo: `apps/clients` (partner pages, vantagemoves.com, port 3000) and `apps/main-site` (www.vantagehomemovers.com, port 3001).

**To find anything, open the [website map](docs/website-implementation-map.md) first.** Its "Find it fast" table names the file for phones, lead sources, copy, forms, call tracking, styles and deploys in both apps. Then, for one app, the [partner sites map](docs/partner-sites-implementation-map.md) or the [Main Site map](docs/main-site-implementation-map.md). Shared rules: [project rules](.cursor/rules/project-organization.mdc).

- Merging to `main` deploys production. `packages/**` and the lockfile deploy both sites.
- A quote on a live site, or on localhost without `VERCEL_ENV=preview`, can create a real lead and post it to Granot. Intercept submissions in tests.
- Previews use an isolated API. Never give one production credentials, and never promote a preview build. See [preview and promotion](docs/cloud-site-variations.md).
- `ref_no` ties a partner's click to the lead and to Granot. Partner pages remember it per partner; the Main Site does not. Read [its full path](docs/partner-sites-implementation-map.md#ref_no-from-the-ad-to-granot) before changing links, redirects or a quote form.
