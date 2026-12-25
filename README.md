# ITNC Talabat Talebaat Module

A counselor-based matchmaking module for Talabat, Talebaat, and Khidmat Guzars.

## Overview

The module supports candidate registration, counselor assignment, profile management, matchmaking assessments, candidate search, member directories, and reporting. It uses the ITS API to retrieve basic candidate details and stores candidate records in the Mumin database table.

## Role Hierarchy

```text
Super Admin
└── Admin
    ├── Mudaresat
    ├── Counselors
    └── Qasr e Aali
```

The Super Admin and Admin roles have broader access than the counselor roles. Each role's available actions are described below.

## Core Workflow

1. A counselor or administrator registers a candidate using the ITS API.
2. Basic candidate details are fetched from the API and inserted into the Mumin database table.
3. The candidate registration form is completed and the candidate is submitted for approval.
4. An administrator reviews the request and assigns the candidate to a counselor.
5. The assigned counselor can view the candidate from their candidate list and open the candidate's work page.
6. The counselor completes questionnaires for the candidate. Each questionnaire entry is added to the database rather than replacing an earlier entry.
7. The counselor updates the candidate's matchmaking status. Status changes are recorded in the database.
8. Administrators and counselors can search candidates using filters such as age, location, and other fields from the registration form.

## Role Capabilities

### Mudaresat, Counselors, and Qasr e Aali

- Add Talabat or Talebaat candidates through the ITS API.
- Complete candidate registration after basic details are fetched and stored.
- Submit registered candidates to an administrator for approval.
- View candidates assigned to the current member.
- Open a candidate's work page and edit the candidate's profile.
- Add multiple questionnaire entries for each candidate.
- Record the member ID and candidate ID with every questionnaire entry.
- Update and log a candidate's matchmaking status.
- Search candidates using age, place, and other registration-form filters.
- Access the internal member directory for contacting other members.

### Admin

- Add candidates in the same way as counselor-role members.
- View all candidates in the system.
- Edit any candidate's profile.
- Work on candidates in the same way as counselor-role members.
- Add or remove members from the system.
- View the complete internal member directory.
- Perform all functions available to Mudaresat, Counselors, and Qasr e Aali.

### Super Admin

- Perform all actions available to administrators and counselor-role members.
- Add or remove administrators.
- Access overall reports.
- Generate customized reports based on matchmaking outcomes and member activity.

## Data and Integrations

- **ITS API:** Retrieves basic candidate details during registration.
- **Mumin database table:** Stores candidate details fetched from the ITS API.
- **Candidate records:** Store registration details, profile changes, assignments, questionnaire entries, and matchmaking status.
- **Audit/history data:** Records questionnaire entries, status updates, member IDs, and candidate IDs.

## Candidate Search

Members can filter candidates using registration-form fields, including:

- Age
- Place
- Additional fields available in the candidate registration form

## Terminology

| Term | Meaning |
| --- | --- |
| Talabat | Male candidates in the matchmaking module |
| Talebaat | Female candidates in the matchmaking module |
| Khidmat Guzars | Individuals served by the module |
| Counselor | A member who works on assigned candidates |
| Mudaresat | A counselor-role group |
| Qasr e Aali | A counselor-role group |
| ITS API | The external API used to fetch basic candidate details |
| Mumin table | The database table used to store fetched candidate details |
