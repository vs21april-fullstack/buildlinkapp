# CrewUp — Module Breakdown

Status legend: ✅ UI complete (demo data) · 🟢 Fully functional · 🔜 Planned backend

## 1. Marketing site 🟢

| Piece | Route / file | Notes |
|---|---|---|
| Landing page | `/` — `src/components/marketing/*` | Hero, 4 feature cards, How CrewUp Works (with CSS dashboard preview), stats band, Find-Work & Find-Subs sections, 10-trade grid, 3-tier pricing, trust band, CTA, footer |
| Footer | `footer.tsx` | Robb Building Materials copyright + robbm.com link, real column links, social icons |
| Brand | `src/components/brand/logo.tsx`, `public/brand/` | Official mark; white-tile treatment on dark surfaces; favicon |

## 2. Authentication 🟢

| Piece | Route / file | Notes |
|---|---|---|
| Sign up | `/signup` | Account-type picker (GC / Subcontractor), RHF + Zod, Supabase `signUp` with metadata, email-confirmation state |
| Log in | `/login` | Supabase password auth, friendly errors, honors `?next=` redirect |
| Social buttons | both pages | Google + Facebook UI in place; provider config pending (Phase 4) |
| Session & guarding | `src/proxy.ts`, `src/lib/supabase/` | Session refresh each request; 8 app sections gated; fails soft without env vars |
| Log out | sidebar + topbar | Real `signOut`, returns to `/login` |

## 3. App shell 🟢

Sidebar (8 nav items, active states, unread badge), topbar (global search, notification bell, user dropdown showing the real logged-in user), mobile sheet navigation.

## 4. Dashboard ✅

Welcome header, 4 color-coded stat cards, Recent Projects, Messages preview with unread dots, Saved Contractors, Recommended Contractors — all deep-linking into their modules.

## 5. Marketplace — Find Contractors ✅

Search bar (keyword/trade/location) + filter sidebar (license, insurance, bonded, rating, availability) that **filters live client-side**; result cards with badges and ratings; empty state. Contractor profile pages statically generated per contractor with tabs and business-info sidebar.

## 6. Projects ✅

Project cards grid → Post-a-Project wizard (3 steps, per-step validation, trade chips, char-counted description, upload zone, review summary, publish state) → Project detail (4-step status stepper, Recharts progress donut, color-coded document list, activity feed, proposals summary).

## 7. Messages ✅

Two-pane chat: searchable conversation list (presence dots, unread counts), thread view with attachments and emoji reactions, working composer (messages append locally). Real-time transport lands in Phase 3.

## 8. Profile & reputation ✅

My Profile (completeness meter, services, portfolio, statistics) and Reviews (overall + per-criteria ratings, five filter tabs, rating breakdown bars, most-mentioned topics).

## 9. Saved ✅

Tabbed saved projects / contractors / searches with new-match badges and notification nudge.

## 10. Settings ✅

Six tabs in `src/components/settings/`: Account (profile, password, 2FA, danger zone), Notifications (email/in-app/push matrix + quiet hours), Preferences (locale, defaults), Security (sessions, login alerts, activity), Billing (plan card, payment methods, invoice table, usage meters), Team (member table with roles/statuses, permission cards).

## 11. Data layer

`src/lib/mock-data.ts` — single typed source (Contractor, Project, Conversation, Review, team, billing). Designed so Phase 2 swaps one file for Supabase queries without touching page components.
