# Story of Walls — Phase 7 frontend patch

## Apply

Prerequisite: Phase 6 frontend + latest construction packages patch (the six-package version). Keep a backup or commit before applying. Extract this ZIP directly into the existing frontend repository root (the folder that contains package.json). Its src/ paths are relative to that root. Replace the listed files and add the new ones; merge any personal edits to those same files.

This patch intentionally does not replace src/styles/global.css, src/app/App.jsx, src/data/cmsDefaults.js, Vite config, .env, package.json, or existing assets. Keep the previously applied mobile diagonal hero and React import-order fix (React import must precede React.lazy initialization). Keep your original backend API base.

No npm dependency or environment variable is added. Existing VITE_API_URL should be the backend origin (without /api), e.g. https://your-backend.onrender.com. For local development use http://localhost:5000. Apply and deploy the backend Phase 7 patch first.

```bash
npm install
npm run dev
npm run build
```

For a Render static site, keep the build command npm install && npm run build, publish directory dist, and the existing SPA rewrite to /index.html.

## Changed and new files

- src/admin/AdminApp.jsx — adds /admin/crm-team and sales CMS access guard.
- src/admin/layout/AdminLayout.jsx — CRM and sales team navigation; existing content routes retained.
- src/admin/pages/Dashboard.jsx — sales workspace entry point.
- src/admin/crm/CrmPage.jsx — filterable lead list, paginated results, pipeline, export, manual lead.
- src/admin/crm/LeadEditor.jsx — lead record, project requirements, assignment, notes, communication, history, related leads.
- src/admin/crm/crm.css — scoped responsive CRM styles.
- src/admin/crm/constants.js — shared statuses, priorities, channels, outcomes and project fields (new).
- src/admin/crm/components/ — ActivityTimeline, CommunicationForm, LeadCard, ManualLead, PackageSnapshot, Pipeline and ProjectFields (new).
- src/admin/crm/team/TeamPage.jsx — superadmin sales staff management (new).
- src/services/enquiries.js — reusable enquiry API, per-payload retry key and UTM capture (new).
- src/pages/contact/Contact.jsx — original contact form plus structured project fields, consent and receipt reference.
- src/pages/division/construction/ConstructionLanding.jsx — structured selection and clear selection.
- src/pages/division/construction/ConstructionPackages.jsx — sends location and package name, never trusted price.
- src/pages/division/construction/ProjectEnquiryForm.jsx — structured enquiry and optional requirements, reference receipt.
- src/pages/division/construction/construction.css — original styles preserved; optional project fields and selection clear styles appended.

## Use

1. Visit /construction, choose an active package and submit its form. Confirm the displayed lead reference.
2. Sign in to /admin with your existing superadmin credentials.
3. Open CRM / Enquiries, search by reference and inspect the original message, captured package, project requirements and consent.
4. Open Sales team, create a sales user, then assign the lead from its Overview.
5. Sales user signs in through the same /admin/login page. They can access their assigned leads and create manual leads assigned to themselves.
6. Use Call/WhatsApp/Email links to open the appropriate app. Log actual outcomes in Communication; the activity timeline records the author and time. Selecting a contact link does not send or log anything automatically.
7. Set status, priority, follow-up date and notes. Closed, invalid and lost transitions require a reason.
8. Pipeline is a horizontally scrollable, status-grouped view with up to eight preview cards per column; View all switches to paginated filtered list. Status is edited in the lead, not dragged on the board.
9. Related leads are same-phone candidates, not automatically merged duplicates. Sales see only authorized records.

The scope is Phase 7: automatic customer acknowledgement, calendar reminders, appointment scheduling, messaging-provider APIs, quotations, payment and project conversion workflows are future phases. The Converted status is an administrative status, not creation of an ERP project.
