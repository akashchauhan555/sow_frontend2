# Story of Walls — Phase 11 frontend patch
Apply over the existing Phase 6 + construction + Phase 7 + Phase 8 + Phase 9 + Phase 10 frontend. Back up/commit existing code first. Extract into the frontend root (folder containing package.json). Merge local customizations in updated files. Do not replace the full project.

## Updated files (3)
- src/admin/AdminApp.jsx
- src/admin/layout/AdminLayout.jsx
- src/admin/crm/LeadEditor.jsx

## New files (12)
- src/admin/projects/LeadProject.jsx
- src/admin/projects/ProjectsPage.jsx
- src/admin/projects/ContractDraft.jsx
- src/admin/projects/SignatureForm.jsx
- src/admin/projects/ProjectOverview.jsx
- src/admin/projects/MilestoneLedger.jsx
- src/admin/projects/PaymentForm.jsx
- src/admin/projects/PaymentHistory.jsx
- src/admin/projects/ProjectActionForm.jsx
- src/admin/projects/projectUtils.js
- src/admin/projects/projects.css
- README-PHASE11.md

The list contains 11 new source files and one new README (12 new files total). No new npm dependencies or environment variables. Existing public routes, construction and interior pages, global.css, App.jsx and Phase 10 quote module are untouched. Keep your earlier React import-order correction in App.jsx.

## Run
1. Apply and deploy Phase 11 backend first.
2. Keep existing VITE_API_URL (backend origin without /api).
3. npm install if needed; npm run dev.
4. For production: npm run build; Render static publish directory dist.

## Workflow
- Open Admin > CRM / Enquiries > lead > Quotations & BOQ. Record actual customer acceptance of the latest quote.
- Open Project & contracts, prepare contract draft. Accepted quote total is locked. Enter project name, site address, planned dates, and agreed milestone amounts. Booking is the first milestone; no percentage is assumed. All milestones must total the accepted amount including tax/discount. Use Allocate remaining on the relevant row.
- Upload actual signed PDF via Project discovery > Documents if available. Superadmin records the externally signed agreement, signers, date and evidence/reference. Link an uploaded private PDF or keep the verified external reference. This locks contract and milestone terms.
- Superadmin records confirmed received booking payments with actual date, method, received-from and transaction/manual receipt reference. Partial booking receipts allowed; no overpayment. Receipt downloads are authenticated.
- When booking is fully received, superadmin activates project, which atomically sets the lead to converted. The existing lead status selector cannot bypass this workflow for accepted quotes/project records; legacy manual converted leads without a Phase 11 record remain unchanged.
- After activation, record milestone receipts. Balances, partial/paid/overdue, booking status and collection progress are derived, not manually entered.
- If an entry was erroneous, superadmin may void it with a reason. A void is a ledger correction, not a refund. Original receipt stays available as a VOIDED copy; record corrected actual receipt if applicable. Active projects remain active with an explicit booking-deficit warning after a correction.
- Projects & bookings sidebar page provides paginated search/status filters and project summary amounts. Assigned sales can view their own records and prepare unsigned drafts; only superadmin records agreement/payments, activates, cancels or voids.
- Cancellation is available only before activation and when no non-voided payments remain; it permanently marks the internal record cancelled, not the external signed agreement or lead. Actual termination/refunds require separate processes.
- This is internal contract/booking/payment record management. No live gateway, OTP/e-signature, invoice, actual refund, automated reconciliation, contract amendments or construction execution management yet.

Limits: one project record per lead, maximum 20 milestones and 300 payment entries including voids. Duplicate live payment references blocked within a project; verify cross-project allocation and bank settlements manually. Use existing Phase 9 private documents to store evidence. PDFs are record copies, not tax invoices or signed agreements. On conflict refresh and retry after reviewing current state. Existing public site is unchanged.
