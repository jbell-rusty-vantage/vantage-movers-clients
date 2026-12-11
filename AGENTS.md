<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

Start with the [website implementation map](docs/website-implementation-map.md) for both quote flows, upstream intake and environment selection. For a single app use the [Main Site map](docs/main-site-implementation-map.md) or [partner sites map](docs/partner-sites-implementation-map.md).

This is a pnpm + Turborepo monorepo. Run `pnpm dev:main-site` on port 3001 and `pnpm dev:clients` on port 3000. Bundled Next.js docs resolve under each app's `node_modules/next/dist/docs/`. Project guidance lives in [`.cursor/rules`](.cursor/rules/).

For website variations and cloud work, read [cloud variations](docs/cloud-site-variations.md), then [preview status](docs/site-preview-status.md). The isolated website preview API uses `testvantagemovers_sitepreview`. Never reuse production API credentials or promote a preview build artifact directly to production.
