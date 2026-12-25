# ITNC Talabat–Talebaat Module
## Frontend Flow & UI Specification

**Document type:** Frontend planning document  
**Status:** Draft for review  
**Scope:** Frontend screens, navigation, role-based access, and user journeys. This document does not include application code or database implementation.

---

## 1. Project goal

Build a simple, modern, and accessible web application for managing Talabat, Talebaat, and Khidmat Guzars.

The interface should help members complete their work without needing technical knowledge. Every page should make it clear:

- Where the user is.
- What information they are viewing.
- What action they can take next.
- Whether their work has been saved or submitted.

The same login page will be used by all internal ITNC users: Super Admins, Admins, Mudaresat, Counselors, and Qasr e Aali members. After login, the application will show the pages and actions allowed for that user's role.

**There is no candidate login or candidate-facing portal in this project.** Talabat and Talebaat do not sign in, create accounts, view profiles, or use the system directly. ITNC members register and manage candidate records on their behalf.

## 2. Recommended frontend technology

### Recommended stack

| Area | Choice | Reason |
|---|---|---|
| Frontend | React with Vite | A good fit for a fast, dashboard-style application with reusable screens and components. |
| Language | JavaScript | Keeps the project familiar and avoids adding TypeScript complexity at this stage. |
| Page navigation | React Router | Handles login, dashboard, candidate pages, members, and reports. |
| Styling | CSS variables and reusable CSS classes | Keeps the design consistent without relying on a large UI framework. |
| Icons | A small, consistent icon set | Icons support scanning, but every important action will also have a text label. |
| API communication | Fetch requests to the backend API | Keeps frontend and backend responsibilities separate. |
| Frontend hosting | Cloudflare Pages | Suitable for deploying the built React/Vite frontend as a static site. |
| Backend | Existing or planned Hono API on Cloudflare Workers | Handles authentication, permissions, ITS API calls, validation, and database operations. |

### Why not Next.js for the first version?

This project is primarily an internal dashboard. It does not currently need search-engine indexing, public content pages, or server-rendered pages. React with Vite is therefore the simpler choice for the frontend.

Next.js can also run on Cloudflare, but it introduces a different deployment setup. It can be reconsidered later if the project needs server-rendered pages or other Next.js-specific features.

Useful deployment references:

- [Vite: Deploying a static site to Cloudflare Pages](https://vite.dev/guide/static-deploy)
- [Cloudflare: React deployment guide](https://developers.cloudflare.com/pages/framework-guides/deploy-a-react-site/)
- [Cloudflare: Next.js on Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)

### Frontend and backend responsibilities

The frontend should only display information and collect user input. It should not directly connect to the database or call the ITS API.

- **Frontend:** Pages, forms, tables, filters, messages, and navigation.
- **Backend API:** Login/session handling, role checks, ITS API requests, validation, candidate creation, assignments, questionnaire saving, status history, reports, and database access.
- **Database:** Stores Mumin information and the module's registration, assignment, questionnaire, and history records.

The backend must check permissions for every protected request. Hiding a button in the frontend is not a security control by itself.

## 3. Roles and access

All users enter through the same login page. The backend identifies the user's role and the frontend builds the navigation from the permissions returned by the backend.

### Role hierarchy

```text
Super Admin
└── Admin
    ├── Mudaresat
    ├── Counselors
    └── Qasr e Aali
```

For this first version, Mudaresat, Counselors, and Qasr e Aali will use the same set of frontend permissions, as described in the project brief.

### Permission summary

| Feature | Mudaresat / Counselors / Qasr e Aali | Admin | Super Admin |
|---|---:|---:|---:|
| Register a candidate using ITS ID | Yes | Yes | Yes |
| Complete and submit registration | Yes | Yes | Yes |
| View assigned candidates | Yes | Yes | Yes |
| View all candidates | No, unless separately permitted | Yes | Yes |
| Edit an assigned candidate | Yes | Yes | Yes |
| Edit any candidate | No | Yes | Yes |
| Add questionnaire entries | For assigned candidates | Yes | Yes |
| Update matchmaking status | For assigned candidates | Yes | Yes |
| Search candidates | Within permitted access | All candidates | All candidates |
| View member directory | Yes | Yes | Yes |
| Add or remove regular members | No | Yes | Yes |
| Add or remove Admins | No | No | Yes |
| View overall reports | No | No | Yes |
| Create custom reports | No | No | Yes |

**Important access rule:** The brief does not state whether counselor-role members can search every candidate or only candidates they are allowed to view. The safest initial design is to show results only from their permitted candidate pool. This access rule should be confirmed before development.

## 4. Main application layout

After login, every role should see a consistent layout.

### Desktop layout

- **Left navigation:** Main sections such as Dashboard, Candidates, Search, and Member Directory. Admin and Super Admin see additional sections based on their role.
- **Top bar:** ITNC module name, page title, signed-in user's name, role, and profile/logout menu.
- **Main area:** The current page, with a clear heading and one main action where possible.

### Mobile layout

- Replace the full left navigation with a menu button.
- Keep the page title and important actions easy to reach.
- Show tables as readable cards or allow horizontal scrolling only when necessary.
- Keep form fields full-width and buttons large enough to tap comfortably.

### Navigation by role

| Menu item | Counselor roles | Admin | Super Admin |
|---|---:|---:|---:|
| Dashboard | Yes | Yes | Yes |
| My Candidates | Yes | Yes | Yes |
| Register Candidate | Yes | Yes | Yes |
| Search Candidates | Yes, permitted results only | Yes | Yes |
| Member Directory | Yes | Yes | Yes |
| Approval Queue | No | Yes | Yes |
| All Candidates | No | Yes | Yes |
| Member Management | No | Yes | Yes |
| Reports | No | No | Yes |
| My Profile | Yes | Yes | Yes |

The menu should not show links that a user cannot access.

## 5. Login and account flow

### Screen 1: Login

**Purpose:** Give every internal ITNC member one simple way to enter the system. This login is only for staff and administrators; candidates do not log in.

Fields:

- ITS ID or registered username
- Password

Actions:

- **Log In**
- **Forgot Password?**

Helpful interface messages:

- “Enter your login details to continue.”
- “Your login details are incorrect. Please try again.”
- “Your account is inactive. Please contact an administrator.”

The authentication method has not yet been defined in the brief. The frontend should be designed so the login screen can connect either to the approved ITS One sign-in process or to accounts managed by the application. This decision must be made before implementing authentication.

### Screen 2: Forgot password

- Ask for the registered ITS ID or email address, depending on the chosen login method.
- Show a neutral confirmation message after the request.
- Provide a clear link back to Login.

### After successful login

1. The backend validates the login.
2. The backend returns the user's basic account details and allowed permissions.
3. The frontend opens the correct dashboard.
4. If the account is inactive or has no assigned role, show a helpful message and do not open the dashboard.

### Session handling

- Provide a visible Logout option.
- If the session expires, show: “Your session has expired. Please log in again.”
- Do not store passwords or sensitive session tokens in browser local storage. Prefer secure, HTTP-only session cookies managed by the backend.

## 6. Dashboard flow

The dashboard should answer: **What needs my attention today?**

Keep it simple. Use a few count cards, a short task list, and quick-action buttons. Avoid crowded charts on the main dashboard.

### Counselor-role dashboard

Show:

- **My Assigned Candidates** — candidates currently assigned to the signed-in member.
- **Needs My Attention** — assigned candidates that need the member to complete or update something.
- **Recently Updated** — candidates with recent activity.
- **Quick Actions** — Register Candidate, My Candidates, and Search Candidates.

The candidate list should show the candidate name, ITS ID, candidate type, location, current matchmaking status, and last updated date where those fields are available and permitted.

### Admin dashboard

Show:

- **Total Candidates**
- **Waiting for Approval**
- **Not Yet Assigned**
- **Assigned to Counselors**
- **Recent Activity**

Quick actions:

- Review Registrations
- View All Candidates
- Register Candidate
- Manage Members

### Super Admin dashboard

Show the Admin dashboard information, plus a simple overview of:

- Candidate outcomes by current matchmaking status.
- Candidate activity over a selected period.
- Member activity, such as candidates handled and recent updates.
- Link to Custom Reports.

Reports should be opened on a separate page so the dashboard remains easy to scan.

## 7. Candidate registration flow

Registration should use a short, step-by-step form instead of displaying every field on one long page.

### Step 1: Find candidate using ITS ID

Screen heading: **Register a Candidate**

- Enter ITS ID.
- Select **Fetch Details**.
- Show a loading message while the backend checks the ITS API.

Possible results:

- **Details found:** Continue to Step 2.
- **ITS ID not found:** Show a clear error and allow the user to try again.
- **ITS API unavailable:** Explain that details could not be fetched right now and provide a Retry action. Do not create an incomplete identity record silently.
- **Candidate already registered:** Show the existing record and guide the user to open it, rather than creating a duplicate.

### Step 2: Check fetched details

Show the basic details returned by the ITS API in a read-only section, for example:

- ITS ID
- Name
- Gender
- Date of birth or age, if provided
- Other approved basic details

The user checks that the fetched person is correct before continuing.

### Step 3: Complete registration form

- Show the additional fields required by the ITNC registration process.
- Group related fields under simple headings.
- Clearly mark required fields.
- Use short descriptions only where a field may be confusing.
- Keep the entered information if the user moves to an earlier step.

The exact registration fields will be finalised separately. Candidate Search should use the same approved field definitions wherever possible, so filters match the registration form.

### Step 4: Review and submit

Show a readable summary of the entered information.

Actions:

- **Back to Edit**
- **Save as Draft**, if drafts are allowed by the business process.
- **Submit for Approval**

After submission, show a confirmation screen:

“Candidate registration has been submitted for admin review.”

Show the candidate reference or ITS ID and a button to return to the dashboard.

### Step 5: Admin review and counselor assignment

Visible to Admin and Super Admin.

The Approval Queue should show registrations waiting for review.

For each request, the reviewer can:

1. Open the registration.
2. Check the candidate details.
3. Review missing or incorrect information.
4. Select a counselor from the member list.
5. Approve and assign the candidate.

Recommended review actions are **Approve & Assign** and **Return for Correction**. A separate **Reject** action should be added only if the ITNC process defines when and why a request can be rejected.

When returned for correction, show the reason to the person who submitted the registration. After correction, the candidate can be submitted again.

## 8. Candidate list and candidate work page

### My Candidates / All Candidates

Counselor-role members see their assigned candidates. Admin and Super Admin can open the full candidate list.

Recommended filters:

- Candidate type: Talabat / Talebaat
- Candidate name or ITS ID
- Age range
- Place / location
- Current matchmaking status
- Assigned counselor (Admin and Super Admin)
- Registration fields approved for searching

Each result should show only the most useful summary information. Selecting a row or card opens the candidate's work page.

Useful list features:

- Search button or clearly labelled search field.
- Clear Filters action.
- Result count.
- Empty state: “No candidates match these filters.”
- Loading and error states.

### Candidate work page

This is the main page used by a counselor when working on a candidate. Keep candidate identity visible at the top of the page.

Suggested page header:

- Candidate name
- ITS ID
- Talabat or Talebaat
- Current matchmaking status
- Assigned counselor
- Edit Profile action, if permitted

Use simple tabs or sections:

| Section | What it contains |
|---|---|
| Overview | Important candidate details and current status. |
| Registration Details | Full registration form information. |
| Questionnaires | All questionnaire entries for this candidate. |
| Status History | Previous and current matchmaking status changes. |
| Activity History | Important actions, such as registration, assignment, and profile updates. |

### Edit candidate profile

- Open the existing registration information in an editable form.
- Group fields in the same way as the registration form.
- Show Save Changes and Cancel actions.
- After saving, show a success message and the updated date.
- Record who made the change and when in the history.

## 9. Questionnaire flow

Questionnaires must work as a history, not as a single form that overwrites the previous response.

### Add questionnaire entry

1. Open the candidate's work page.
2. Open the Questionnaires section.
3. Select **Add Questionnaire**.
4. Complete the questionnaire.
5. Review and save.
6. Show the new entry at the top of the questionnaire history.

Every saved entry must be connected to:

- Candidate ID
- Member ID of the person who entered it
- Date and time of entry
- Questionnaire type or title, where applicable
- Answers and any permitted notes

Earlier entries must remain available. A new questionnaire entry must never silently replace an older entry.

Recommended display for each entry:

- Questionnaire title
- Submitted by
- Date and time
- Expand / View Answers action

If corrections are required, the preferred approach is to add a corrected entry or use a clearly audited correction process. The original entry should remain traceable.

## 10. Matchmaking status flow

The candidate work page should show the current status clearly, with an **Update Status** action for users who have permission.

### Update status

1. Select Update Status.
2. Choose the new status from the approved status list.
3. Add a note or reason if required by the process.
4. Review the change.
5. Save the update.

After saving, show the new status on the candidate page and add a record to Status History.

Each status-history record should contain:

- Candidate ID
- Previous status
- New status
- Member ID of the person making the change
- Date and time
- Reason or note, where entered

The actual matchmaking status options have not been provided yet. They should be supplied by ITNC and displayed consistently in filters, candidate lists, dashboards, and reports.

## 11. Candidate Search flow

Screen heading: **Search Candidates**

The purpose of this page is to help an authorised member find candidates using approved registration details.

Suggested search experience:

1. Start with a simple search field for name or ITS ID.
2. Open **More Filters** to see additional fields.
3. Set age, place, candidate type, status, and other approved filters.
4. Select **Apply Filters**.
5. Open a result to view the candidate, subject to the user's permissions.

Keep the first view simple. Do not show every possible filter until the user opens More Filters.

Search results must follow the same access rules as the candidate list. A search must not reveal candidate details that the signed-in member is not allowed to view.

## 12. Member directory and member management

These are two different screens.

### Member Directory

Available to all signed-in roles.

Show a searchable list of members with approved contact details, such as:

- Member name
- ITS ID
- Role or group
- Contact number or email, where approved for internal sharing

Provide a simple search by name or ITS ID. Do not expose passwords or private account information.

### Member Management

Available to Admin and Super Admin.

Admin can:

- View all regular members.
- Add a regular member.
- Update permitted member details.
- Deactivate or remove a regular member, according to the approved process.

Super Admin can do all of the above and can also:

- Add an Admin.
- Change an Admin's permitted details or access.
- Deactivate or remove an Admin.

For record safety, **deactivation is preferred over permanently deleting a member**. Existing candidate assignments and history should remain connected to the member record.

When adding a member, use a clear form for identity, contact details, role/group, and account setup. Only show role options that the signed-in user is allowed to assign.

## 13. Reports

Reports are available to Super Admin.

### Reports overview

Provide a few clear report types:

- Candidate count by matchmaking status.
- Talabat and Talebaat totals.
- Candidate outcomes over a selected period.
- Candidates handled by each member.
- Member activity over a selected period.

### Custom report flow

1. Select a report type or start a custom report.
2. Select the date range.
3. Select approved filters, such as candidate type, status, location, or member.
4. Select **Generate Report**.
5. Review the results.
6. Export only in the formats approved by ITNC.

Reports should have clear titles, date ranges, and totals. Personal candidate information should only be included when necessary and authorised.

## 14. Profile and account menu

Every signed-in user should have a small profile menu in the top bar:

- My Profile
- Change Password, if supported by the selected authentication method
- Help / Contact Admin
- Log Out

The My Profile page should show the user's own approved account details. Users should not be able to change their role or permissions themselves.

## 15. Important interface states

Every data-driven page should handle these states consistently:

| State | Suggested message or behaviour |
|---|---|
| Loading | “Loading information…” with a visible loading indicator. |
| No results | “No records found.” Show a useful next action where possible. |
| Saved | “Changes saved successfully.” |
| Submitted | Clearly confirm that the request was submitted. |
| Validation error | Explain which field needs attention and how to fix it. |
| API error | Explain that information could not be loaded and provide a Retry action. |
| No permission | “You do not have permission to view this page.” |
| Session expired | Ask the user to log in again. |

Do not rely on colour alone to communicate a status. Use text labels as well.

## 16. Accessibility and visual design

The design should feel modern but remain comfortable for users with different levels of computer experience.

### Visual direction

- Clean layout with plenty of spacing.
- Clear page titles and section headings.
- Readable text size and strong text/background contrast.
- Simple cards and tables; avoid unnecessary decoration.
- One consistent primary button style.
- Use warning and error colours only when needed.
- Use familiar labels such as “Add Candidate”, “Save Changes”, and “Update Status”.

### Accessibility requirements

- All actions must work with a keyboard.
- Every form field must have a visible label.
- Show clear instructions for required fields.
- Show errors beside the field that needs attention.
- Do not use colour as the only way to identify status or errors.
- Use clear focus indicators so users can see which control is selected.
- Make buttons and links comfortable to use on touch screens.
- Use readable tables with clear column headings.
- Support browser zoom and smaller screens without hiding important actions.

## 17. Suggested frontend page map

| Page | Suggested route | Who can access it |
|---|---|---|
| Login | `/login` | Internal ITNC users only: Super Admin, Admin, Mudaresat, Counselors, and Qasr e Aali |
| Forgot Password | `/forgot-password` | Internal ITNC users only, if supported by the chosen authentication method |
| Dashboard | `/dashboard` | All signed-in users |
| My Candidates | `/candidates/mine` | All signed-in users; results limited by permissions |
| All Candidates | `/candidates` | Admin and Super Admin |
| Register Candidate | `/candidates/new` | All signed-in users |
| Candidate Work Page | `/candidates/:candidateId` | Users with access to that candidate |
| Search Candidates | `/search` | All signed-in users; results limited by permissions |
| Approval Queue | `/approvals` | Admin and Super Admin |
| Member Directory | `/members/directory` | All signed-in users |
| Member Management | `/members/manage` | Admin and Super Admin |
| Reports | `/reports` | Super Admin |
| My Profile | `/profile` | All signed-in users |

These are frontend route suggestions, not final backend API endpoints.

## 18. Reusable frontend structure

To avoid repeated code, common page elements should be built once and reused.

Recommended shared interface elements:

- Application layout and navigation.
- Page heading and breadcrumb.
- Buttons and form fields.
- Search field and filter panel.
- Candidate summary card or table row.
- Status label.
- Confirmation dialog.
- Success, warning, and error message.
- Loading indicator and empty-state message.
- Permission-aware navigation and action display.

Forms should share common field components and validation patterns. Candidate registration and candidate profile editing should reuse the same field definitions wherever possible.

Keep API request functions separate from visual components. This makes it easier to change the backend connection without rewriting the screens.

## 19. End-to-end frontend journey

```text
User opens ITNC module
        |
        v
     Login
        |
        v
Backend verifies account and role
        |
        v
 Role-based dashboard
        |
        +------------------------------+
        |                              |
        v                              v
Register Candidate              Open Candidate List
        |                              |
        v                              v
Enter ITS ID                    Select Candidate
        |                              |
        v                              v
Fetch ITS Details               Candidate Work Page
        |                              |
        v                              +--------------------+
Complete Registration                 |          |         |
        |                              v          v         v
        v                         Edit Profile Questionnaire Status Update
Submit for Approval                   |          |         |
        |                              v          v         v
        v                         Save Change Add Entry Save New Status
 Admin Review                                    |         |
        |                                         v         v
        +--> Return for Correction            History   Status History
        |
        v
Approve and Assign Counselor
        |
        v
Candidate appears in assigned counselor's list
        |
        v
Counselor works on candidate and updates records
```

## 20. Decisions to confirm before development

The frontend flow can be designed now, but the following business rules should be confirmed before the screens are connected to the live API:

1. **Login method:** Will users sign in through ITS One, or will the module manage member usernames and passwords?
2. **Counselor search access:** Can counselor-role members search all candidates, or only candidates they are assigned or otherwise permitted to view?
3. **Approval actions:** Can Admin reject a registration, or should the reviewer only approve it or return it for correction?
4. **Candidate statuses:** What are the exact matchmaking status options and are any role-specific?
5. **Registration form:** What are the final fields, which are mandatory, and which can be edited after approval?
6. **Questionnaire types:** Are there fixed questionnaire forms, or can the questionnaire set change over time?
7. **Member removal:** Should members be deactivated instead of permanently deleted? Deactivation is recommended so history remains intact.
8. **Report export:** Which export formats and which candidate fields may be included in reports?
9. **Notifications:** Should the system notify the submitting member when a registration is approved or returned, and notify a counselor when a candidate is assigned?

Until these points are confirmed, the frontend should use configurable lists and permission rules rather than hard-coding assumptions.

---

## 21. Recommended build order

Build the frontend in this order so the core workflow is usable early:

1. Common layout, login, session handling, and role-based navigation.
2. Dashboards for counselor roles, Admin, and Super Admin.
3. ITS ID lookup and candidate registration form.
4. Admin approval queue and counselor assignment.
5. Candidate lists, search, and candidate work page.
6. Profile editing, questionnaire history, and status history.
7. Member directory and member management.
8. Super Admin reports.
9. Accessibility checks, mobile testing, and final visual improvements.

**Recommended starting point:** Build the shared layout and role-based navigation first, then complete one full candidate journey from ITS ID lookup through approval, assignment, and counselor work. This will validate the main workflow before adding reporting and other secondary screens.

## 18. Explicitly out of scope: candidate login

This module does not provide a login, signup, dashboard, or self-service portal for Talabat, Talebaat, or Khidmat Guzars. Candidate information is entered, reviewed, updated, and managed by authorised ITNC members. All authentication and role-based navigation described in this document apply only to internal ITNC users.
