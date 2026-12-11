<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Organic Main Site

`@vantage/main-site` serves the organic Vantage site on local port 3001. The [Main Site implementation map](../../docs/main-site-implementation-map.md) traces quote submission, attribution, testimonials, carrier reads, and the optimization branch's Owner CMS. Use the [workspace guide](../../AGENTS.md) and [project rules](../../.cursor/rules/project-organization.mdc) for shared conventions.

From the workspace root, run `pnpm --filter @vantage/main-site typecheck` and `pnpm --filter @vantage/main-site exec vitest run --config vitest.unit.config.mts`. The quote tests mock the shared API client.
