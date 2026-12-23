# Story of Walls — Phase 9 frontend patch

Apply this patch on top of the **Phase 6 + Construction + Phase 7 + Phase 8** frontend. Back up or commit first. Extract into the frontend root (the folder containing package.json); retain all existing files not listed below. If you changed any files listed as updated, merge the changes instead of overwriting those local changes.

## Updated files (replace/merge)
- src/admin/crm/LeadEditor.jsx
- src/admin/services/adminApi.js
- src/services/api.js

## New files (add)
- src/admin/discovery/LeadDiscovery.jsx
- src/admin/discovery/RequirementsPanel.jsx
- src/admin/discovery/SiteVisitsPanel.jsx
- src/admin/discovery/PrivateDocuments.jsx
- src/admin/discovery/DiscoveryFields.jsx
- src/admin/discovery/discoveryUtils.js
- src/admin/discovery/discovery.css
- README-PHASE9.md

No changes to package.json, .env, global.css, App.jsx, public routes or the original landing design. Keep your existing React import-order fix in App.jsx. No new npm dependencies.

## Start
1. Deploy the Phase 9 backend patch first.
2. Keep existing VITE_API_URL (the backend origin, without /api).
3. Run npm install if dependencies are not already installed; then npm run dev.
4. Run npm run build for production deployment (Render static publish directory remains dist).

## Workflow
- Sign in at /admin as superadmin or sales; open CRM / Enquiries > a lead > Project discovery.
- Requirements: create a brief, save numbered draft, submit. A superadmin approves or requests changes. Save a new revision to revise a brief. Earlier versions remain visible. The review is internal, not customer approval.
- Site visits: schedule in Appointments, mark completed, then create a site visit report and choose that appointment. Standalone historical reports are also allowed. Save a draft; add observations and next actions; finalize to lock the fields.
- Documents: upload private PDF/photo with category and optional report or brief link; download as an authenticated binary file. Superadmin can archive/restore. Maximum 8 MiB per file, 40 files and 80 MiB total per lead including archived files.
- Activity timeline records changes. Stage/status is not automatically changed; existing CRM controls remain.
- Phase 9 does not send private documents to customers or create quotes. Those belong to subsequent phases.

If an operation returns conflict, use Refresh within Project discovery. Save/discard any pending Overview edits before changing discovery. Keep authenticated sessions secure. Files are validated by size, type and signature, not malware-scanned; do not open untrusted downloaded documents on production workstations without scanning.
