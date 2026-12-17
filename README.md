# Client Lead Management System (Mini CRM)

A full-stack CRM that captures website enquiries and tracks each lead from first contact to conversion.

**Customer link (contact form):** https://future-fs-02-ten-rose.vercel.app/#contact

**Admin link (CRM dashboard, login required):** https://future-fs-02-ten-rose.vercel.app

> The free backend server may take a while to respond to the first request.

## Problem statement
Enquiries kept in emails or spreadsheets are easy to lose and hard to follow up.

## Objectives
- Keep all enquiries in one place
- Track the status and source of every lead
- Record notes and follow-up dates
- Restrict lead data to authenticated admins

## Features
- Secure admin login and logout
- Dashboard with lead totals and source breakdown
- Add, view, edit and delete leads
- Search, status filter and pagination
- Notes and follow-up scheduling
- Public enquiry form

## Technology stack
| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express |
| Database | PostgreSQL (Neon) |
| Hosting | Vercel, Render |

## Architecture
```mermaid
flowchart LR
  V[Visitor or admin] --> F[React on Vercel]
  F --> A[Express API on Render]
  A --> D[(Neon PostgreSQL)]
```

## Database schema
```mermaid
erDiagram
  leads ||--o{ notes : has
  users { int id PK
    string email UK
    string password_hash }
  leads { int id PK
    string name
    string email
    string source
    string status }
  notes { int id PK
    int lead_id FK
    text note
    timestamp follow_up_date }
```

## Security
Passwords hashed with bcrypt, JWT in HTTP-only cookies, rate limiting,
input validation, parameterised SQL queries and Helmet headers.

## API documentation
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /api/auth/login | Public | Log in |
| POST | /api/auth/logout | Public | Log out |
| POST | /api/enquiries | Public | Submit an enquiry |
| GET, POST | /api/leads | Admin | List or add leads |
| GET | /api/leads/stats | Admin | Statistics |
| GET, PUT, DELETE | /api/leads/:id | Admin | View, edit or delete |
| GET, POST | /api/leads/:id/notes | Admin | View or add notes |

## Installation
1. Clone this repository and run `database/schema.sql` on PostgreSQL.
2. In `backend/`, copy `.env.example` to `.env`, fill in the values and run
   `npm install`, `npm run create-admin`, `npm run dev`.
3. In `frontend/`, run `npm install` and `npm run dev`, then open http://localhost:5173.

## Test cases
| Test | Expected result |
|---|---|
| Request leads without logging in | Access denied |
| Log in with a wrong password | Invalid credentials |
| Submit the contact form | Lead appears as New |
| Change a lead's status | Dashboard counts update |
| Add a note and refresh | Note remains |

## Screenshots
![Dashboard](screenshots/dashboard.png)
![Leads](screenshots/leads.png)
![Lead details](screenshots/details.png)
![Contact form](screenshots/contact.png)

## Demo access
Admin credentials for evaluation are shared privately.

## Future scope
Follow-up reminders, multiple user roles and CSV export.

## Author
Pooja Chaturvedi ([GitHub](https://github.com/pooja21-chaturvedi))

## API testing (Postman)

**1-unauthorized**

<img src="screenshots/postman/1-unauthorized.png" alt="1-unauthorized" width="700">

**2-login**

<img src="screenshots/postman/2-login.png" alt="2-login" width="700">

**3-add-lead**

<img src="screenshots/postman/3-add-lead.png" alt="3-add-lead" width="700">

**4-add-note**

<img src="screenshots/postman/4-add-note.png" alt="4-add-note" width="700">

**5-update-status**

<img src="screenshots/postman/5-update-status.png" alt="5-update-status" width="700">

**6-list-leads**

<img src="screenshots/postman/6-list-leads.png" alt="6-list-leads" width="700">

**7-delete**

<img src="screenshots/postman/7-delete.png" alt="7-delete" width="700">
