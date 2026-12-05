# Sacrament Meetings Program Manager

A full-stack Next.js 16 (App Router) web application built to digitize, publish, and manage weekly Sunday sacrament meeting programs, speakers, hymns, prayers, and ward business for congregation members and bishopric leaders.

## Team Members
- **Edward Salim Tiyari** — Full-Stack Developer (WDD 430)

## Tech Stack & Architecture
- **Framework:** Next.js 16 (App Router, Server Components, Client Components, Server Actions, Route Handlers)
- **Language & Styling:** TypeScript, Tailwind CSS v4
- **Database:** Neon Serverless PostgreSQL (`@neondatabase/serverless`)
- **Authentication:** Auth.js v5 (`next-auth@5.0.0-beta.32`) with Credentials provider
- **Deployment:** Vercel

## Key Features & Data Models
- **Public Views (`/`, `/meetings`, `/meetings/current`, `/meetings/[id]`):** Congregation members can view the current Sunday bulletin, search archived programs by speaker, leader, or meeting type, and inspect full meeting details without creating an account.
- **Protected Admin Workspace (`/meetings/new`, `/meetings/[id]/edit`, `/login`):** Authenticated bishopric leaders can create, edit, and delete sacrament meeting programs.
- **Two-Model CRUD Coverage:**
  1. **Sacrament Meetings (`meetings` table):** Full Create, Read, Update, and Delete via Server Actions (`lib/actions.ts`), database queries (`lib/meetings-db.ts`), and REST endpoints.
  2. **Program Speakers & Musical Numbers (`speakers` JSONB model):** Create, Read, Update, and Delete speaker and musical-number assignments embedded per meeting program via `CreateMeetingForm` and `EditMeetingForm`.

## Local Setup Instructions
1. Clone `https://github.com/weskeruroboros/sacrament-meetings.git` and run `npm install`.
2. Create `.env.local` with `DATABASE_URL` (Neon PostgreSQL connection string) and `AUTH_SECRET`.
3. Run `npm run dev` and open `http://localhost:3000`.

## Deployment Instructions (Vercel)
1. Import `weskeruroboros/sacrament-meetings` into Vercel.
2. Add `DATABASE_URL` and `AUTH_SECRET` under **Settings > Environment Variables**.
3. Deploy from `main` (Vercel builds automatically on push).

## API Route Documentation
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/meetings?query=<term>` | Queries Neon PostgreSQL for meetings matching speaker, presiding/conducting leader, or meeting type. Consumed live by the client-side `MeetingSearch` component. |
| `GET` | `/api/meetings/[id]` | Retrieves a single sacrament meeting program by numeric ID. |
| `PUT` / `DELETE` | `/api/meetings/[id]` | Updates or deletes an existing sacrament meeting record in PostgreSQL. |
| `GET` / `POST` | `/api/auth/[...nextauth]` | Auth.js v5 session and credential authentication endpoints. |

## Known Issues & Future Opportunities
- **Role-Based Multi-User Database:** Currently uses a demo bishopric credential (`bishopric@example.com`) for grading; migrating user accounts to a dedicated `users` table with hashed passwords and ward-level roles is planned for Phase 2.
- **PDF / Print Bulletin Export:** Adding a print-optimized stylesheet or one-click PDF export for physical foyer handouts would streamline Sunday preparation.
