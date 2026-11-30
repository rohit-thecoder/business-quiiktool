# QuiikTool Business
Static-export Next.js App Router application for US small businesses. This is an initial implementation, not a verified production release.

## Local setup
```bash
bun install
bun run dev
bun run typecheck
bun run lint
bun test
bun run build
bun run preview
```
Use Node 22+ and Bun. Deployment output is out/; upload its contents to the subdomain document root on Hostinger Premium. See docs/HOSTINGER-DEPLOYMENT.md.

Implemented in source: 32 calculators (eight industry pricing tools), four document editors with client PDF/CSV/print, searchable catalog, categories, guides overview, six CSV templates, scenario comparison, local draft/favorites/history, and static SEO. No backend or account. The quote-to-invoice transfer stores a draft; explicitly restore it in the invoice editor. Ads and analytics are not active. Site verification and contact email are optional build-time values.

Known limitations: dependency lockfile and build have not been generated; no browser or test execution yet. Full market/keyword audit, business profile, history restoration, import validation, advanced PDF styling, advanced spreadsheet templates, individual articles, hubs, CMP integration, ad slots and analytics remain backlog. Check docs/TESTING.md before deploying. No promised rankings or income.
