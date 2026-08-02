# CrewUp — Project Overview

> **Marketplace for general contractors to find subcontractors.**
> Build Better. Together.

| | |
|---|---|
| **Live site** | [crewupapp.co](https://crewupapp.co) · [crewupapp.vercel.app](https://crewupapp.vercel.app) |
| **Repository** | [github.com/romanerobb/crewupapp](https://github.com/romanerobb/crewupapp) |
| **Hosting** | Vercel (auto-deploys from `main`) |
| **Backend** | Supabase (auth live; database planned) |
| **Owner** | CrewUp — A Robb Building Materials Co. ([robbm.com](https://robbm.com)) |

## What CrewUp is

CrewUp is a **two-sided B2B marketplace** connecting:

- **General contractors (GCs)** — post projects, search and vet subcontractors, review proposals, hire crews, and manage project workflows.
- **Subcontractors** — build a verified company profile, find work that matches their trade and service area, submit proposals, and grow long-term relationships.

The product spans five core subsystems: marketplace search, project/proposal workflow, real-time messaging, reviews & reputation, and team/billing administration.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) + React 19 + TypeScript |
| Styling / UI | Tailwind CSS 4 + shadcn/ui (Radix primitives) |
| Forms & validation | React Hook Form + Zod (schemas shared client/server) |
| Charts | Recharts |
| Server state | TanStack Query (installed; activates with live data) |
| Auth | Supabase Auth via `@supabase/ssr` (session refresh + route guard in `src/proxy.ts`) |
| Database | Supabase Postgres (planned — UI currently runs on typed mock data) |
| Images | next/image with Unsplash + Pexels remote patterns |
| Hosting / CI | Vercel, GitHub integration, preview deploys |

## Repository layout

```
crewupapp/
├─ docs/                    # This documentation
├─ public/brand/            # Official logo assets (mark, full lockup, original)
├─ src/
│  ├─ app/
│  │  ├─ page.tsx           # Marketing landing page
│  │  ├─ (auth)/            # /login, /signup (Supabase auth)
│  │  ├─ (app)/             # Authenticated app shell (sidebar + topbar)
│  │  │  ├─ dashboard/  projects/  contractors/  messages/
│  │  │  ├─ profile/  reviews/  saved/  settings/
│  │  ├─ icon.png           # Favicon (official mark)
│  │  └─ globals.css        # Theme tokens (brand blue, navy, orange)
│  ├─ components/
│  │  ├─ brand/             # Logo components
│  │  ├─ marketing/         # Landing page sections
│  │  ├─ app/               # Sidebar, topbar, shared app widgets
│  │  ├─ settings/          # Settings tab panels
│  │  ├─ auth/              # Social auth icons
│  │  └─ ui/                # shadcn/ui primitives
│  ├─ lib/
│  │  ├─ mock-data.ts       # Single source of demo data (typed)
│  │  └─ supabase/          # client / server / admin Supabase clients
│  └─ proxy.ts              # Session refresh + protected-route redirects
└─ vercel.json              # Pins framework=nextjs for correct serving
```

## Environment

Copy `.env.example` → `.env.local`:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key (browser-safe) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only admin key — never exposed to the browser |

The same three variables are configured in Vercel project settings. If they are missing, the app **fails soft**: public pages serve normally and auth/route-protection deactivate (see `src/proxy.ts`).

## Related docs

- [phases.md](./phases.md) — build phasing & roadmap
- [module.md](./module.md) — module-by-module breakdown and status
- [milestones.md](./milestones.md) — contract milestones & deliverables
- [progress.md](./progress.md) — dated progress log
