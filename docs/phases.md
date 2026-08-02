# CrewUp — Build Phases

Sequenced so something usable ships early and the expensive pieces land only when they earn their place. Phase 0–1 frontend is **complete and live**; later phases describe the path to a fully data-driven product.

## Phase 0 — Foundation ✅ Complete

> Outcome: authenticated shell with navigation, theme, and deploy pipeline.

- [x] Next.js 16 + TypeScript + Tailwind 4 + shadcn/ui scaffold
- [x] Brand theme (logo assets, blue/navy/orange tokens, Inter type)
- [x] App shell: dark sidebar, topbar (search, notifications, user menu), mobile sheets
- [x] Supabase Auth: signup (with account type + company metadata), login, logout, email-confirmation flow
- [x] Route protection via `src/proxy.ts` (session refresh, `?next=` return redirect)
- [x] GitHub → Vercel pipeline, custom domain (crewupapp.co), favicon, env configuration

## Phase 1 — UI Complete (frontend with demo data) ✅ Complete

> Outcome: every screen from the 15 design mockups, clickable end-to-end.

- [x] Marketing landing page (hero, features, how-it-works, stats, audience sections, trades grid, pricing, CTA, footer)
- [x] Dashboard (stat cards, recent projects, messages, saved & recommended contractors)
- [x] Find Contractors with working client-side filters (trade, location, license/insurance, rating, availability)
- [x] Contractor profile (tabs: overview, services, projects, reviews, licenses)
- [x] Projects list + Post-a-Project 3-step wizard (per-step Zod validation)
- [x] Project detail (status stepper, progress donut, documents, activity, proposals summary)
- [x] Messages (two-pane chat UI with presence, attachments, reactions, local send)
- [x] My Profile, Reviews (rating breakdown, criteria sub-ratings), Saved (tabbed)
- [x] Settings — all six tabs: Account, Notifications matrix, Preferences, Security, Billing, Team

## Phase 2 — Marketplace data (next)

> Outcome: GCs can really post, subs are really discoverable. Mock data retired.

- [ ] Supabase schema: organizations, users/memberships, contractor profiles, projects, proposals, saved items (see PDF brief §8 for the data model sketch)
- [ ] Row Level Security policies per organization
- [ ] Replace `mock-data.ts` reads with Supabase queries (TanStack Query)
- [ ] Post-a-Project wizard persists; project detail reads live data
- [ ] Contractor search server-side (Postgres full-text + trigram; geo radius later)
- [ ] File uploads to Supabase Storage (project documents, portfolio photos)

## Phase 3 — Connect

> Outcome: the two sides actually transact.

- [ ] Proposals flow (submit, shortlist, decline, hire)
- [ ] Real-time messaging on Supabase Realtime (persist messages in Postgres)
- [ ] In-app notifications + transactional email
- [ ] Reviews: submission, verification, aggregation

## Phase 4 — Monetize & harden

> Outcome: a chargeable, secure product.

- [ ] Stripe Billing: plans (Starter/$0, Pro/$29, Premium/$99), invoices, customer portal
- [ ] Usage metering: seats, projects, storage against plan limits
- [ ] Team management with role permissions (Owner/Admin/PM/Estimator/Viewer)
- [ ] Security hardening: 2FA, session management, login alerts
- [ ] Social auth (Google, Facebook) via Supabase providers — buttons already in the UI

## Phase 5 — Scale & polish (post-launch)

- [ ] Geo radius search (PostGIS), dedicated search engine if volume demands
- [ ] Web push notifications, quiet hours scheduling
- [ ] Recommendation surface, profile analytics
- [ ] CAD/DWG thumbnailing, i18n

### Sequencing principle

Build the marketplace loop — **post → discover → message → propose** — before billing. Users won't pay until the core loop delivers value.
