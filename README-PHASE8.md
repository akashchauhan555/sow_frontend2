# Story of Walls — Phase 8 frontend patch

Apply this patch on top of Phase 6 + construction package patch + Phase 7 frontend. Back up the repository, extract the ZIP into the frontend root containing package.json, then replace updated files and add new ones. Merge any custom changes to the same files. Keep your existing App.jsx React import-order fix, global.css mobile hero changes, .env, dependencies and all assets.

Deploy the backend Phase 8 patch first. No new npm dependencies, Vite settings or frontend environment variables.

```bash
npm install
npm run dev
npm run build
```

## Updated files
- src/admin/AdminApp.jsx — calendar/reminder routes.
- src/admin/layout/AdminLayout.jsx — calendar and reminder navigation, header badge.
- src/admin/crm/CrmPage.jsx — open a lead directly from calendar/reminders via query parameters.
- src/admin/crm/LeadEditor.jsx — appointment/follow-up tab and refresh of lead activity.

## New files
- src/admin/scheduling/AppointmentForm.jsx
- src/admin/scheduling/LeadSchedule.jsx
- src/admin/scheduling/CalendarPage.jsx
- src/admin/scheduling/ReminderPage.jsx
- src/admin/scheduling/ReminderBadge.jsx
- src/admin/scheduling/DeliveryHistory.jsx
- src/admin/scheduling/scheduleUtils.js
- src/admin/scheduling/schedule.css
- README-PHASE8.md

## Workflow

1. Sign in with superadmin or sales role. Open CRM / Enquiries, then Manage on a lead.
2. Click Appointments > Schedule event. Select follow-up, consultation, site visit or meeting; date/time (IST), duration, mode, reminder timing and meeting details. Internal notes do not appear in customer emails.
3. For an agreed appointment, opt in to the customer email confirmation/reminder. Timed follow-ups are internal tasks.
4. Use Reschedule, Complete, Cancel event, No-show or Acknowledge reminder. Completion, cancellation and no-show require outcome/reason; no-show is only available after the meeting's end. Lead stages remain independently managed in Overview.
5. Use CRM calendar (/admin/crm-calendar) to view a week. Clicking an item opens the existing lead directly.
6. Reminder centre (/admin/crm-reminders) shows due and overdue events plus previous date-only follow-ups. The navigation badge refreshes roughly every minute while logged in. Acknowledging clears the due in-app reminder; overdue events remain until outcome is recorded. Old date-only follow-ups are edited in Overview and do not generate automatic timed emails.
7. The lead's Email delivery history shows queued, sending, accepted by SMTP, failed, skipped or uncertain deliveries. Superadmin can retry eligible failed messages. Acknowledgement is transactional, not marketing. No automatic WhatsApp/SMS or read receipts; Phase 7 manual contact actions remain available.

The worker runs on the backend, not the browser. SMTP provider account, live inbox delivery and always-on server deployment must be configured by you.
