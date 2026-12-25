# ITNC Talabat–Talebaat Module

A counselor-based internal ITNC application for registering and managing Talabat, Talebaat, and Khidmat Guzars.

The module supports candidate registration through the ITS API, candidate profile management, Admin review and counselor assignment, questionnaires, matchmaking status history, candidate search, member management, and reporting.

> **This is an internal ITNC application. Candidates do not log in.** Talabat, Talebaat, and Khidmat Guzars do not receive accounts, passwords, dashboards, or self-service access. Authorised ITNC members manage their records.

## Roles and permissions

There are four application roles:

```text
Super Admin
└── Admin
    ├── Counselors
    └── Mudaresat
```

Qasr e Aali is not a separate application role. Members who need that level of access are assigned the **Admin** role.

### Mudaresat: strictly limited access

A Mudaresat member can do only the following:

1. Register a candidate using the candidate's ITS ID and complete the registration form.
2. View only candidates registered by that same Mudaresat member.
3. Edit the profiles of those candidates.

Mudaresat members cannot access the general candidate search, candidates registered by other members, counselor-assigned candidate work, questionnaires, matchmaking status updates, the member directory, member management, approvals, assignments, or reports. They cannot perform any other operational action in the module.

When useful, Mudaresat may see a read-only registration review label for their own candidates (for example, Pending Review, Returned for Correction, or Approved). If Admin returns a registration for correction, its original registering Mudaresat member can edit that candidate's profile and submit it again. This does not give Mudaresat any approval or assignment rights.

### Role access matrix

| Capability | Mudaresat | Counselors | Admin | Super Admin |
|---|---:|---:|---:|---:|
| Register candidates | Yes | Yes | Yes | Yes |
| View candidates registered by the same member | Yes | Not a separate permission | Yes | Yes |
| View assigned candidates | No | Yes | Yes | Yes |
| View all candidates | No | No | Yes | Yes |
| Edit profiles of candidates registered by the same member | Yes | Only when assigned | Yes | Yes |
| Edit assigned candidate profiles | No | Yes | Yes | Yes |
| Add questionnaire entries | No | Assigned candidates | Yes | Yes |
| Update matchmaking status | No | Assigned candidates | Yes | Yes |
| General candidate search | No | Permitted candidates only | All candidates | All candidates |
| Member directory | No | Yes | Yes | Yes |
| Add or deactivate regular members | No | No | Yes | Yes |
| Add or deactivate Admins | No | No | No | Yes |
| Overall and custom reports | No | No | No | Yes |

The backend must enforce these permissions for every protected API request. Hiding a menu item or button in the frontend is not sufficient security.

## Main workflows

### Candidate registration

1. An authorised member enters the candidate's ITS ID.
2. The backend retrieves basic details from the ITS API.
3. The member checks the fetched details and completes the registration form.
4. The registration is submitted for Admin review.
5. Admin reviews the request and approves it or returns it for correction.
6. After approval, Admin assigns the candidate to a Counselor.
7. The candidate appears in the assigned Counselor's candidate list.

Mudaresat members can register candidates and manage only the candidate profiles they personally registered. Admin handles approval and assignment. Mudaresat members do not take part in counselor work after assignment.

### Counselor work

1. A Counselor opens their assigned candidate list.
2. The Counselor opens a candidate's work page.
3. The Counselor reviews or edits the profile.
4. The Counselor adds questionnaire entries. Each submission is stored as a new entry; earlier entries must not be overwritten.
5. The Counselor updates the matchmaking status when appropriate.
6. The system records the member, candidate, timestamp, and relevant before/after values in history records.

### Administration and reports

- Admin can view all candidates, review registrations, assign candidates, edit candidate records, perform counselor candidate-work actions, and manage regular members.
- Super Admin can perform all Admin actions, manage Admin accounts, and access overall and customised reports.

## Data and integrations

- **ITS API:** Source for basic candidate details during registration.
- **Mumin table:** Stores the candidate's basic details fetched from the ITS API.
- **Candidate registration data:** Stores the additional details entered through the module's registration form.
- **Assignments:** Connect candidates with the members responsible for working on them.
- **Questionnaire history:** Stores every questionnaire entry as a separate record, linked to both the candidate and the member who entered it.
- **Matchmaking status history:** Records status changes, including the previous status, new status, member ID, candidate ID, timestamp, and any permitted note.
- **Audit history:** Records important actions such as profile changes, approvals, and assignments.

The final database schema and API endpoint names should be documented when backend implementation is planned. The frontend must not connect directly to the database or call the ITS API; it communicates through the backend API.

## Recommended technology

| Layer | Recommended choice | Purpose |
|---|---|---|
| Frontend | React + Vite + JavaScript | Simple, component-based internal dashboard |
| Frontend routing | React Router | Login, dashboard, candidate, member, and report pages |
| Backend API | Hono on Cloudflare Workers | Authentication, permissions, validation, ITS API integration, and database access |
| Frontend hosting | Cloudflare Pages | Hosting the built frontend |
| Backend hosting | Cloudflare Workers | Hosting the API |
| Database | Existing ITNC database containing the Mumin table | Candidate and module records; exact database engine to be confirmed |

React with Vite is recommended because this is an internal dashboard and does not currently need server-rendered public pages. It keeps the frontend separate from the API and supports reusable components without unnecessary framework complexity.

See [`ITNC-Talabat-Talebaat-Frontend-Flow.md`](./ITNC-Talabat-Talebaat-Frontend-Flow.md) for the detailed screen-by-screen flow, role-based navigation, accessibility guidance, and suggested frontend routes.

## Frontend sections

The frontend will use one login page for all internal ITNC users. After login, the application will display only the functions allowed for the user's role.

- **Mudaresat:** Dashboard, Register Candidate, and My Registered Candidates. The candidate list is restricted to records registered by the signed-in Mudaresat member.
- **Counselors:** Dashboard, Register Candidate, My Assigned Candidates, Search Candidates, Member Directory, and assigned-candidate work pages.
- **Admin:** Dashboard, candidate registration and review, All Candidates, candidate search, assignment, Member Directory, and Member Management.
- **Super Admin:** All Admin sections plus Reports and Admin account management.

All roles can log out. Mudaresat members see only the Log Out action in their account menu; they do not receive a separate profile page or other account-management options inside the module. Password recovery, if supported, is available from the shared login screen.

## Security and access rules

- Authentication is for internal ITNC members only.
- Candidate login, candidate signup, and candidate self-service access are out of scope.
- Candidate records must be protected by server-side role checks.
- Mudaresat candidate access must be restricted by the member ID that registered the candidate.
- Counselor candidate access must be restricted by assignment.
- Admin and Super Admin may access all candidate records.
- Every questionnaire entry must retain its author/member ID and candidate ID.
- Every matchmaking status change must be recorded in history.
- Passwords and session secrets must never be exposed to frontend code or stored in browser local storage. Prefer secure, HTTP-only session cookies managed by the backend.
- Member deactivation is preferred over permanent deletion so candidate assignments and audit history remain intact.

## Current documentation status

This repository documentation describes the intended product and frontend flow. It is not an implementation guide for existing endpoints or database migrations. Before development, confirm the login method, final candidate registration fields, allowed approval actions, matchmaking status list, questionnaire types, member deactivation rules, report export formats, and notification requirements.

## Out of scope

- Candidate login or self-service portal.
- Candidate-facing dashboards or profile editing.
- Any operational permissions for Mudaresat beyond registering candidates, viewing candidates they registered, and editing those candidates' profiles.
- A separate Qasr e Aali application role.
