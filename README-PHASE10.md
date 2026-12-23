# Story of Walls — Phase 10 frontend patch
Apply to the existing Phase 6 + construction + Phase 7 + Phase 8 + Phase 9 frontend. Back up or commit first. Extract into the frontend root (folder containing package.json). Merge locally changed listed files instead of blindly overwriting them. Do not delete other files.

## Updated (1)
- src/admin/crm/LeadEditor.jsx

## New (9)
- src/admin/quotations/LeadQuotations.jsx
- src/admin/quotations/QuoteForm.jsx
- src/admin/quotations/BoqEditor.jsx
- src/admin/quotations/QuoteTotals.jsx
- src/admin/quotations/QuoteRecord.jsx
- src/admin/quotations/QuoteActionForm.jsx
- src/admin/quotations/quotationUtils.js
- src/admin/quotations/quotations.css
- README-PHASE10.md

No new frontend dependencies or environment variables. Existing App.jsx, global.css, public website routes, construction pages, Phase 9 discovery and admin API helper are untouched. Retain your earlier React import fix in App.jsx. Existing VITE_API_URL remains your backend origin, without /api.

## Run
1. Install and deploy the Phase 10 backend patch first.
2. Keep your existing npm configuration; run npm install if needed, then npm run dev.
3. For Render static site deployment, npm run build and publish dist.

## Workflow
1. Login as superadmin or the assigned sales user and open Admin > CRM / Enquiries > lead > Project discovery. Get an approved requirement brief; optionally finalize a site visit report.
2. Open Quotations & BOQ. Create quotation. Verify quantities, units, current material/labour/other rates and selling rate for every item. Historical package price is a reference only; there are no assumed market rates.
3. Set a fixed discount, verified applicable tax percentage (added after discount, default 0), quotation validity, scope, exclusions, payment and commercial terms.
4. Save draft. Draft is editable. Submit for review. Superadmin approves or requests changes. Review negative estimated margin and any costs left at zero.
5. Download approved, customer-facing PDF; send it manually through your existing email/WhatsApp/meeting channel. Record sharing with evidence/reference. Phase 10 does not send messages itself.
6. Record actual acceptance, rejection or requested changes, name of customer/authorized contact, date/channel/evidence. This is a staff-entered record, not an electronic signature or customer portal. Attach any evidence separately in Phase 9 private documents and reference it.
7. For revision, select New revision and record reason. Older revision remains in history and is marked superseded; notify the customer if already shared. Accepted quote cannot be edited or superseded. Contract, change order, billing, payment and project conversion are future phases.
8. Existing Activity timeline contains key events. Existing lead stage remains manually controlled.

View latest approved requirement revision and optional finalized report on quote. New drafts use the latest approved scope reference. If the lead changed elsewhere, refresh before saving (409 conflict). 40 BOQ lines and 20 revisions per lead max. Total JSON request must stay under 18 KiB; shorten long descriptions if prompted. PDF export uses authenticated binary helper already provided by Phase 9.
