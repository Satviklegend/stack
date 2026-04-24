# Chorna AI

Chorna AI is a full-stack scheduling and productivity assistant built with Next.js, Tailwind CSS, Prisma, PostgreSQL, JWT auth, and OpenAI. It combines calendar planning, goal tracking, habit input, AI schedule analysis, and auto-scheduling into a single private dashboard.

## Features

- JWT-based sign up, login, logout, and protected dashboard access
- Interactive calendar with month, week, and day views
- Event creation, editing, deletion, and drag-and-drop rescheduling
- Profile-linked goals, habits, and priorities
- OpenAI-powered schedule analysis with a local heuristic fallback
- AI insights dashboard with productivity score, recommendations, alerts, and charts
- Auto-scheduling for goal-based planning
- In-app reminders for upcoming events and overload warnings
- Responsive UI with a clean Apple/Notion-inspired visual style
- Optional dark mode toggle in the dashboard

## Tech Stack

- Frontend: Next.js App Router, React, Tailwind CSS
- Backend: Next.js Route Handlers
- Database: PostgreSQL via Prisma ORM
- Authentication: JWT stored in secure HTTP-only cookies
- AI: OpenAI Responses API

## Folder Structure

```text
app/
  api/
    auth/
    auto-schedule/
    events/
    insights/
    profile/
  dashboard/
  login/
  signup/
components/
  app-shell.tsx
  auth-form.tsx
  calendar-board.tsx
  dashboard-client.tsx
  event-form-modal.tsx
  insights-panel.tsx
  notification-center.tsx
  profile-intake.tsx
lib/
  auth.ts
  heuristics.ts
  openai.ts
  prisma.ts
  types.ts
  utils.ts
  validations.ts
prisma/
  schema.prisma
```

## Setup

1. Install Node.js 20+ and a package manager such as `npm`.
2. Create a PostgreSQL database named `chorna_ai`.
3. Copy `.env.example` to `.env`.
4. Fill in:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL` if you want to override the default
5. Install dependencies:

```bash
npm install
```

6. Generate the Prisma client and run the database migration:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

7. Start the development server:

```bash
npm run dev
```

8. Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/chorna_ai?schema=public"
JWT_SECRET="replace-this-with-a-long-random-secret"
OPENAI_API_KEY="sk-..."
OPENAI_MODEL="gpt-4.1-mini"
```

## OpenAI Prompt Example

```text
Analyze this user's weekly schedule and suggest improvements for productivity, balance, and efficiency. Identify wasted time, overload, and opportunities to optimize focus.
```

The app uses structured JSON output so suggestions, warnings, the productivity score, and time breakdown can be rendered directly in the dashboard.

## Notes

- If `OPENAI_API_KEY` is missing, Chorna AI falls back to deterministic local heuristics for analysis and auto-scheduling.
- Browser push notifications, Google Calendar sync, email reports, and voice input are not wired yet, but the architecture leaves room for those add-ons.
- This workspace did not include a package manager binary, so dependency installation was not executed here. The codebase and setup steps are ready for a normal Node environment.
