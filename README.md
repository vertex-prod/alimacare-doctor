<div align="center">

# AlimaCare

**Adaptive patient intake, queue ticketing and live queue status for clinics.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?logo=supabase&logoColor=white)

[Features](#features) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started) · [Database](#database) · [Deployment](#deployment)

</div>

---

## Overview

AlimaCare is a [Next.js](https://nextjs.org) web application for clinic workflows. Patients are guided through an adaptive intake flow, receive a generated queue ticket, and can follow their place in the queue live. Doctors and administrators have their own areas of the app.

## Features

- **Adaptive intake router**: handles self or guardian intake, and consultation, diagnostic or emergency visits.
- **Ticket generation**: automatic OPD, LAB and ER ticket numbers.
- **Live queue status**: real-time view of the queue.
- **Role-based areas**: separate patient, doctor and admin sections.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Backend / DB | Supabase (PostgreSQL, `@supabase/ssr`) |
| AI | Gemini API |
| Utilities | `lucide-react`, `qrcode` |

## Project Structure

```text
.
├── app/          # Routes: admin, doctor, patient, api
├── components/   # Shared UI components
├── lib/          # Shared utilities and clients
├── database/     # schema.sql and database setup docs
└── public/       # Static assets
```

## Getting Started

### Prerequisites

- Node.js and npm
- A [Supabase](https://supabase.com) project

### Installation

```bash
git clone <repository-url>
cd alimacare-doctor
npm install
```

### Configuration

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GEMINI_API_KEY=
GEMINI_MODEL=
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon (public) key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key. Server-only, never expose it. |
| `GEMINI_API_KEY` | Gemini API key |
| `GEMINI_MODEL` | Gemini model name |

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database

The Supabase/PostgreSQL schema lives in [`database/schema.sql`](./database/schema.sql). It supports the adaptive intake router, generated OPD/LAB/ER ticket numbers, and live queue status.

> [!WARNING]
> The schema setup includes a destructive reset. Read [`database/README.md`](./database/README.md) before running it.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Deployment

Deploy on [Vercel](https://vercel.com/new) and add the environment variables above in the project settings. See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for other options.

## License

Distributed under the terms of the [LICENSE](./LICENSE) file.
