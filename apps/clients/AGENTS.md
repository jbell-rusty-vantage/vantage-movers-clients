<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

Project guidance lives in the monorepo `.cursor/rules`.

This app is `@vantage/clients` and serves the partner landing pages on local port 3000. Start with the [partner implementation map](../../docs/partner-sites-implementation-map.md) for Top10 attribution, shared quote steps, ZIP suggestions, failed submissions, thank-you routes, and offline fixtures. See the [monorepo guide](../../AGENTS.md) for the shared API and environment boundaries. Use mocked quote capture for local checks.
