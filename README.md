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

Implemented in source: 90 calculators (including 16 service pricing models, tax and payroll estimators, seller fees, advertising and logistics), four document editors with client PDF/CSV/print, searchable catalog, categories, guides overview, six CSV templates, scenario comparison, local draft/favorites/history, and static SEO. No backend or account. The quote-to-invoice transfer stores a draft; explicitly restore it in the invoice editor. Ads and analytics are not active. Site verification and contact email are optional build-time values.

Known limitations: CI verifies lint, type checks, unit tests and static export; dependency lockfile is not yet committed and comprehensive browser testing remains pending. Comprehensive measured keyword audit, professional editorial review, business profile, history restoration, import validation, advanced PDF styling, advanced spreadsheet templates, individual articles, hubs, CMP integration, consent-aware ad slots and analytics remain backlog. See docs/ORGANIC-GROWTH.md and docs/ADSENSE-SETUP.md. Check docs/TESTING.md before deploying. No promised rankings or income.
