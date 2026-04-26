# InkStudy

> A whiteboard web app for university students to annotate and take notes on lecture slides.

Built with SvelteKit (Svelte 5) and a full authentication flow, uni-Drawboard gives students a canvas-based workspace where they can draw, annotate, and organise notes directly on top of their lecture material — all in the browser.

---

## Current View - (Idea)

![App Wireframe](static/assets/idea.png)

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Database Commands](#database-commands)
- [Testing](#testing)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [SvelteKit](https://kit.svelte.dev/) + [Svelte 5](https://svelte.dev/) + TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| UI Components | [Skeleton UI v4](https://www.skeleton.dev/) + [Bits UI](https://bits-ui.com/) |
| Icons | [Lucide](https://lucide.dev/) |
| ORM | [Drizzle ORM](https://orm.drizzle.team/) |
| Database | MySQL (via `mysql2`) |
| Authentication | [Better Auth v1](https://www.better-auth.com/) — Google OAuth + email/password with email verification |
| Email (dev) | [Nodemailer](https://nodemailer.com/) via [Ethereal](https://ethereal.email/) (fake SMTP) |
| Unit Tests | [Vitest](https://vitest.dev/) |
| E2E Tests | [Playwright](https://playwright.dev/) |

---

## Project Structure

```
uni-Drawboard/
├── src/
│   ├── routes/
│   │   ├── (app)/                      # Protected app pages (requires auth)
│   │   │   ├── +layout.server.ts       # Auth guard — redirects unauthenticated users
│   │   │   ├── +layout.svelte
│   │   │   └── +page.svelte            # Main whiteboard canvas page
│   │   └── auth/
│   │       ├── sign-in/                # Sign-in page
│   │       └── sign-up/                # Sign-up page
│   └── lib/
│       ├── auth/
│       │   ├── client/                 # Better Auth client-side setup
│       │   └── server/                 # Better Auth server-side setup
│       ├── components/
│       │   ├── home/
│       │   │   ├── Canvas.svelte       # Main drawing canvas component
│       │   │   ├── Header.svelte       # App header / toolbar
│       │   │   └── Footer.svelte       # App footer / toolbox
│       │   └── ui/                     # Shared UI primitives
│       ├── server/                     # DB client + mailer setup
│       └── shared/
│           └── toolState.svelte.ts     # Global Svelte state for the active drawing tool
├── auth-schema.ts                      # Drizzle schema (user, session, account, verification)
├── drizzle.config.ts                   # Drizzle Kit configuration
└── .env                                # Local environment variables (not committed)
```

---

## Prerequisites

- **Node.js** 18 or later
- A running **MySQL** database (local install, Docker, or remote host)
- A **Google Cloud** project with OAuth 2.0 credentials (for Google sign-in)
- An **Ethereal** account for email testing in dev — generate one free at [ethereal.email](https://ethereal.email/)

---

## Getting Started

1. **Clone the repository**

   ```sh
   git clone <repo-url>
   cd uni-Drawboard
   ```

2. **Install dependencies**

   ```sh
   npm install
   ```

3. **Set up environment variables**

   Copy the example env file and fill in every value (see [Environment Variables](#environment-variables) below):

   ```sh
   cp .env.example .env
   ```

4. **Push the database schema**

   ```sh
   npm run db:push
   ```

5. **Start the development server**

   ```sh
   npm run dev
   ```

   The app will be available at [http://localhost:5173](http://localhost:5173).

---

## Environment Variables

Create a `.env` file in the project root:

```sh
# App
BETTER_AUTH_URL=http://localhost:5173
BETTER_AUTH_SECRET=your_random_secret

# Database
DATABASE_URL="mysql://username:password@localhost:3306/database_name"

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Email — Ethereal (dev only)
ETHEREAL_HOST=smtp.ethereal.email
ETHEREAL_PORT=587
ETHEREAL_USER=your_ethereal_user
ETHEREAL_PWD=your_ethereal_password
ETHEREAL_FROM=your_ethereal_from_address
```

| Variable | Description |
|---|---|
| `BETTER_AUTH_URL` | Public base URL of the app. Used by Better Auth for redirect URIs and cookie scoping. |
| `BETTER_AUTH_SECRET` | Random secret used to sign sessions. Generate with `openssl rand -base64 32`. |
| `DATABASE_URL` | MySQL connection string: `mysql://user:password@host:port/dbname`. |
| `GOOGLE_CLIENT_ID` | OAuth 2.0 Client ID from [Google Cloud Console](https://console.cloud.google.com/). |
| `GOOGLE_CLIENT_SECRET` | OAuth 2.0 Client Secret from Google Cloud Console. |
| `ETHEREAL_HOST` | SMTP host for Ethereal — always `smtp.ethereal.email`. |
| `ETHEREAL_PORT` | SMTP port — use `587`. |
| `ETHEREAL_USER` | Ethereal username from [ethereal.email](https://ethereal.email/). |
| `ETHEREAL_PWD` | Ethereal password. |
| `ETHEREAL_FROM` | The "from" address shown on outgoing dev emails. |

### Google OAuth Setup

1. Go to **Google Cloud Console** → **APIs & Services** → **Credentials**.
2. Create an **OAuth 2.0 Client ID** (Web application).
3. Add this **Authorised redirect URI**:
   ```
   http://localhost:5173/api/auth/callback/google
   ```
4. Copy the **Client ID** and **Client Secret** into your `.env`.

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the Vite development server with hot-reload |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Type-check the project with `svelte-check` |
| `npm run lint` | Run Prettier (check) + ESLint |
| `npm run format` | Auto-format all files with Prettier |

---

## Database Commands

| Script | Description |
|---|---|
| `npm run db:push` | Push the current schema directly to the DB (no migration files) |
| `npm run db:generate` | Generate SQL migration files from schema changes |
| `npm run db:migrate` | Apply pending migrations to the database |
| `npm run db:studio` | Open Drizzle Studio — a visual browser for your DB |

> **Tip:** Use `db:push` during early development for speed. Switch to `db:generate` + `db:migrate` when you need a reproducible migration history.

---

## Testing

```sh
# Unit tests (Vitest)
npm run test:unit

# End-to-end tests (Playwright)
npm run test:e2e

# All tests
npm run test
```

---
