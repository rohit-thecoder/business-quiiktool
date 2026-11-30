# Static deployment
Install Bun on your development machine. From the repository root:
```sh
bun install
bun run typecheck
bun run lint
bun test
bun run build
bun run preview
```
The first install generates a bun.lock; review and commit it. Build and checks must pass before uploading. Upload the CONTENTS of out/ (including _next, index.html, sitemap.xml and route folders) to the document root for business.quiiktool.com, not the main domain. Back up any existing content. No Node server is needed. Check nested URLs, 404 handling, document exports and mobile layout after deploy.
