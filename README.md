# Story of Walls V4 — implementation roadmap

## Run locally
Use Node 22 LTS and a running MongoDB instance. Extract frontend and backend into the same parent directory. In backend run `npm install`, copy `.env.example` to `.env` (PowerShell: `Copy-Item .env.example .env`), configure MONGODB_URI and PORT=5000, then `npm run dev`. In frontend run `npm install` then `npm run dev`. Open http://localhost:5173. Check /api/health on port 5000. For combined production hosting run `npm run build` in frontend and `npm start` in backend.

## Phase 1 — review and stabilize
Frontend: verify all routes, mobile navigation, diagonal split, stock image fallback, form validation, keyboard access and responsive widths at 360/768/1440/1920px. Approve proposed construction scope and replace unverified content. Backend: test enquiry and newsletter persistence, invalid inputs, duplicates, rate limits and database outages. Add integration tests.

## Phase 2 — admin authentication
Backend: admin user schema, password hashing, secure session or HttpOnly cookies, CSRF protection where applicable, role permissions, login rate limits, audit logs. Frontend: protected admin layout, login/logout, dashboard and authorization error states.

## Phase 3 — CMS
Backend: collections for divisions, services, projects, blogs, FAQ, testimonials, settings, SEO and media. CRUD with validation, slugs, draft/published status, ordering and pagination. Frontend: admin editors, preview, publish workflow, public data-fetching hooks and loading/error states. Migrate static content without changing URLs or design.

## Phase 4 — media
Backend: Cloudinary or S3 uploads, MIME/size validation, access control and asset deletion safeguards. Frontend: media picker, alt text, crop/preview, responsive srcset and lazy loading. Replace stock references with approved photos.

## Phase 5 — leads and newsletter
Backend: structured project location, area, budget and timeline fields (currently stored within message), enquiry assignment, status history, search, exports, email notifications and consent/unsubscribe workflow. Frontend: lead inbox, filters, status changes, subscriber management and confirmation states.

## Phase 6 — SEO and launch
Frontend: unique metadata, canonical URLs, sitemap, robots, social previews, structured data, accessibility and performance checks; evaluate prerendering/SSR for public pages. Backend: production secrets, database backups, monitoring, HTTPS, deployment and restore tests. Approve privacy policy and company details before launch.

## Current limitations
Backend unchanged from V3. New optional enquiry fields are appended to message. Images are external stock references with local SVG fallback. Company must approve proposed scope and process claims. Dependency installation was blocked by unavailable offline npm cache; build, browser and database integration tests remain pending.
