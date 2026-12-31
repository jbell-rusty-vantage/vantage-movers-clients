<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

Project guidance lives in the monorepo `.cursor/rules`.

This app is `@vantage/clients` and serves the partner landing pages on local port 3000. Start with the [partner implementation map](../../docs/partner-sites-implementation-map.md) for attribution, shared quote steps, ZIP suggestions, failed submissions, thank-you routes, and offline fixtures. See the [monorepo guide](../../AGENTS.md) for the shared API and environment boundaries. Use mocked quote capture for local checks.

## Current behavior to preserve (December 29, 2026)

Live at vantagemoves.com. Details: [current state](../../docs/partner-sites-implementation-map.md#current-state-december-29-2026).

- **`ref_no`:** each partner page saves the `ref_no` it arrived with in its own session cookie and sends it with the quote. A new one in the address wins. Never share it between partners, and the root page remembers nothing. Granot matching depends on it, so read [the full path](../../docs/partner-sites-implementation-map.md#ref_no-from-the-ad-to-granot) before touching the form, redirects or `#quote` links.
- **Offer pop-up:** only on `/`, `/top10`, `/tbm` and `/tbm-primes`. Never on policy or thank-you pages.
- **Links:** footer and policy links open a new tab, so visitors keep their page and quote. The logo and breadcrumb do not.
- **Partner numbers:** never put a partner's tracked phone in llms.txt or the share image. Calls from other people would be credited to that partner.
- **Partner pages in search:** still visible to search engines. Do not add `noindex` until the Owner decides.
