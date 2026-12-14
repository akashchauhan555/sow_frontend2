# Story of Walls — Phase 1

Node 20+ recommended. Run `npm install`, copy `.env.example` to `.env`, then `npm run dev`.
Frontend: localhost:5173. Backend: localhost:5000; MongoDB must be running.
Frontend Render static site: build `npm install && npm run build`, publish `dist`, rewrite `/*` to `/index.html`. Set `VITE_API_URL` to backend origin (no /api suffix). Backend Render web service: build `npm install`, start `npm start`, set MONGODB_URI and FRONTEND_URL to deployed frontend origin. Redeploy frontend after changing environment.

Phase 1: modular architecture, preserved V5 visuals, shared API client, CORS allowlist, validation tests. Run backend `npm test`; frontend `npm run build`. Manually check all routes, 320/375/768/1024/1440px, menu, enquiry and duplicate newsletter with MongoDB, image fallback and refresh routes. Browser/build/database checks are pending until dependencies and MongoDB are available. Stock images remain illustrative external references.

Next: admin authentication, CMS CRUD, media library, lead management, SEO and deployment hardening.

## Phase 2 — Admin workspace
Open `/admin/login` after seeding the backend account. `/admin` is protected. Dashboard shows live counts; enquiries and subscribers are read-only previews for superadmins. Editors have account access and a dashboard placeholder. Password change revokes all sessions. CMS navigation is intentionally disabled until Phase 3+. For Render retain the SPA rewrite `/*` to `/index.html` and set VITE_API_URL to the backend origin. Use HTTPS. No admin credentials belong in frontend environment variables.

## Phase 3 CMS
Use the existing admin account at /admin/login. Open Content Management in the sidebar, edit fields, save draft, or publish as superadmin. Editors can save/discard drafts but cannot publish. Reload public pages to see published content. Defaults remain available when the API is unreachable. Lists support add/remove/reorder; service IDs and project names determine URLs, so changing them can break old links. Project/blog image fields take precedence over shared Images settings. Use HTTPS URLs or existing local image paths. Blog cards still link to external articles; no rich-text article editor yet. Image uploads, version history, concurrent-edit protection, SEO fields and remaining fixed UI copy are future work. Save before navigating between admin sections. No new environment variables or database seed needed for CMS. Deploy backend first, then frontend. Existing Phase 2 admin seed is only needed for a fresh database.

## Phase 4
Open /admin/media after login. Drop or select JPEG/PNG/WebP images (10 MiB each). Edit metadata, search and copy URLs. CMS image fields now have a picker; select or upload and then Save draft or Publish. Projects have optional galleries (up to 30 images each), with alt text and reorder. Old project records need no migration. Media files are not physically deleted by removing them from a gallery. Main image alt text follows existing public components; library metadata does not automatically update published alt text. No new frontend environment variables.

## Phase 5
Open /admin/enquiries as superadmin. Search, filter, manage status, category, follow-up dates and append internal notes. Export filtered leads as CSV (maximum 5,000). Follow-ups due are shown in CRM statistics. Existing subscribers remain read-only.

## Phase 6
Set VITE_SITE_URL (frontend) and SITE_URL (backend) to the real public origin, without a path. Admin > Seo edits page metadata using existing draft/publish workflow. Service/project detail metadata derives from CMS records. SPA metadata is client-rendered; social crawlers may not execute JavaScript. For full crawler coverage use SSR/prerendering in a future deployment. Frontend build generates robots.txt and sitemap.xml using published CMS when available, otherwise bundled catalog. Rebuild frontend after catalog changes, or configure a reverse proxy for the backend dynamic sitemap. Backend /sitemap.xml and /robots.txt are dynamic. Health returns 503 when DB disconnected. Request logs omit URLs, bodies and credentials. Existing environment variables remain required. Verify live integrations and browser build before launch.
