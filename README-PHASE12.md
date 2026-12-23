# Story of Walls — Phase 12 frontend patch

Apply on top of the Phase 11 frontend with all earlier patches installed. Copy files using the exact relative paths. Do not replace your entire project folder.

## Workflow
1. Sign in as superadmin; open Projects & bookings or an active CRM lead.
2. Select **Execution & progress**. Phase 11 project activation (signed agreement and recorded booking) is required.
3. Edit suggested construction/interior stages, their dates and weight percentages. The total must be 100%. Initialize once; stage plan is fixed thereafter.
4. Expand a stage and create tasks with responsibility, due date, priority. Update status, percentage and blocker notes. Stage progress is the mean of its tasks, then overall progress weights each stage.
5. Draft site reports and attach JPEG/PNG/WebP images up to 4 MiB. Review client-facing descriptions and photos before publishing. Private notes and task details never appear in client response.
6. Superadmin publishes reports. Published reports cannot be edited, but can be withdrawn and replaced with new reports.
7. Superadmin generates private 1–30-day link. Copy before leaving and share directly with intended client. Rotating invalidates previous link. Revoke any time.
8. Client opens link or visits /client-project and pastes the link/code. Link fragment is removed from browser address bar; code is held in session storage. End session clears it. This is a bearer credential; protect it as a password. No customer login or OTP in this phase.
9. Superadmin completes execution after every stage has at least one task and all tasks are complete. Reopen with reason if needed. Payment ledger and contract status are independent.

## Installation
- No new packages or environment variables. Keep your working .env, logo, public assets, Vite/Rollup fix and existing global.css changes.
- Run npm install if not already installed, then npm run dev.
- Production: npm run build and deploy dist. Render static site should retain SPA rewrite (/* -> /index.html, Rewrite) so direct /client-project links work. Keep existing VITE_API_URL configured with backend origin and CORS configured on backend.
- App.jsx corrects React import-before-lazy; preserves Phase 11 routes, adds client portal, and may need a manual merge if you edited the file locally. No public page theme or global CSS changes.
- Do not add third-party tracking scripts to the private portal. Set X-Robots-Tag: noindex, nofollow; Cache-Control: no-store; Referrer-Policy: no-referrer response headers for /client-project on hosting platform if possible. API responses already set privacy headers; SEO marks the page noindex.

## Operational limits
Lightweight execution tracker, not a scheduling/ERP suite. Stage plan is fixed after initialization. Responsibility is staff text, not a new login role. No automatic WhatsApp/email delivery, login/OTP, or offline/synchronized photo delivery. Previously viewed/downloaded content cannot be recalled, but new API requests are denied after revocation.

## Patch file manifest

### Updated — replace existing files
- src/admin/crm/LeadEditor.jsx
- src/admin/projects/ProjectsPage.jsx
- src/app/App.jsx
- src/seo/SeoHead.jsx

### New — add these files
- src/admin/execution/ClientAccess.jsx
- src/admin/execution/LeadExecution.jsx
- src/admin/execution/ReportForm.jsx
- src/admin/execution/SiteReports.jsx
- src/admin/execution/StagePlan.jsx
- src/admin/execution/StageTasks.jsx
- src/admin/execution/TaskForm.jsx
- src/admin/execution/execution.css
- src/admin/execution/executionUtils.js
- src/components/execution/ProgressBar.jsx
- src/components/execution/ProtectedPhoto.jsx
- src/pages/client-project/ClientProject.jsx
- src/pages/client-project/client-project.css
- src/pages/client-project/clientApi.js
- README-PHASE12.md
