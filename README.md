# Story of Walls — Complete Frontend (Phases 1–12)

This is the consolidated React + Vite + Tailwind source with all development phases through Phase 12, the public site, assets, admin workspace, CRM, construction packages and private client project dashboard. It includes a production build in dist/ for local/same-origin preview. Its current build uses relative /api calls and a localhost canonical origin. **Rebuild after filling your production environment.**

## Quick start (Windows PowerShell)
Install Node.js (release tested with 24.24.0; use a supported Node 24 release), then:
```powershell
npm ci
Copy-Item .env.example .env
npm run dev
```
Start the separate backend first (port 5000). Open http://localhost:5173. Local .env:
```dotenv
VITE_API_URL=
VITE_SITE_URL=http://localhost:5173
```
The dev proxy forwards /api to 127.0.0.1:5000. If backend is remote or uses a different port, set VITE_API_URL to its complete origin without /api and allow the frontend origin in backend FRONTEND_URL. No admin/database/email/Cloudinary secrets should be present in frontend environment.

- Public site: http://localhost:5173/
- Admin login: http://localhost:5173/admin/login (seed first account in backend).
- Private client dashboard: http://localhost:5173/client-project (access link from execution workspace).
- Local production build: npm run build, then npm run preview (http://localhost:4173).

## Render static deployment
1. Push this frontend folder's contents to its repository. Do not commit .env, node_modules, or dist.
2. Set VITE_API_URL to HTTPS backend origin (e.g. https://sow-backend2.onrender.com), VITE_SITE_URL to HTTPS frontend/public origin (e.g. https://sow-frontend2.onrender.com or custom domain).
3. Build command: npm ci && npm run build. Publish directory: dist.
4. Add SPA rewrite: source /*, destination /index.html, action Rewrite.
5. Redeploy after environment changes; Vite variables are embedded at build time.
6. Configure backend FRONTEND_URL to include the exact public frontend origin. Site URL should match the actual public domain, not the API host.

## Notes
- Restore any local edits you made after the previously supplied packages if they are absent in this consolidated source. This release merges the available Phase 6 base, construction patch, and Phases 7–12; mobile diagonal split is included.
- Existing browser/Windows Application Control policy is not controlled by this ZIP. If Windows blocks native Rollup/esbuild executables, have an authorized administrator approve the verified binaries or use an approved development environment. Do not weaken security policy.
- Public external placeholder image URLs and social URLs remain configurable via CMS.
- Individual phase README files explain detailed workflows. Phase 12 supports read-only client access links, not OTP/customer accounts. The site does not automatically deliver these links by email or WhatsApp.
- Keep existing server data; source packaging does not copy live database/CMS/media data.
