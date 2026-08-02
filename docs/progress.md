# CrewUp — Progress Log

Newest first. Each entry reflects work verified with a clean production build (and, where noted, live on production).

## June 12, 2026

### Official branding (live)
- Integrated the official CrewUp logo: extracted a clean square mark from the supplied 2000×2000 PNG, generated the favicon, archived the original and full lockup in `public/brand/`
- Logo now appears in the navbar, dashboard sidebar, footer, and auth pages — with a white-tile treatment on dark surfaces so the black "C" keeps contrast

### Client feedback round (live)
- Footer copyright: "© 2026 CrewUp. A Robb Building Materials Co. All rights reserved." with robbm.com hyperlink
- Footer columns now link to real routes/anchors instead of placeholders
- "Sign up / Continue with Facebook" buttons added beside Google on auth pages
- Replaced wrong stock photos (a coding shot on the landing trades section, a business-meeting shot, a city-landmark shot) with verified construction imagery from Pexels; upgraded the concrete portfolio photo
- Fixed the clipped "Most Popular" badge on the Pro pricing card (shadcn Card ships `overflow-hidden`)
- Fixed the logo mark rendering navy-on-navy on dark backgrounds

### Production deployment (live)
- Diagnosed site-wide `404: NOT_FOUND` on Vercel: project framework preset was "Other," so only `public/` static files were served — fixed by pinning `"framework": "nextjs"` in `vercel.json`
- Verified live: landing 200, auth pages 200, `/dashboard` 307 → login when logged out (auth guard active in production), custom domain crewupapp.co serving

### Supabase authentication
- `.env.local` + `.env.example`; browser/server/admin Supabase clients (`@supabase/ssr`)
- `src/proxy.ts` (Next 16 middleware): session refresh, protected app routes, `?next=` return redirect, fail-soft when env vars are absent
- Signup with account-type/company metadata and email-confirmation handling; login with friendly errors; real logout; topbar shows the logged-in user

### Full application UI (26 pages)
- Find Contractors with working client-side filters; SSG contractor profiles (7 seeded)
- Projects grid, 3-step Post-a-Project wizard (per-step Zod validation), project detail with status stepper + Recharts progress donut
- Messages two-pane chat (presence, attachments, reactions, local send)
- My Profile, Reviews (criteria sub-ratings + breakdown), Saved (tabbed)
- Settings: Account, Notifications matrix, Preferences, Security, Billing, Team
- Typed mock-data layer designed for one-file swap to Supabase

### Foundation + landing + dashboard (Milestone 1 core)
- Next.js 16.2.9 / React 19.2.4 / Tailwind 4.3 / shadcn/ui scaffold; brand theme tokens
- Landing page: hero, feature cards, How CrewUp Works (CSS dashboard preview), stats, audience sections, trade grid, pricing, CTA, footer; CSS scroll-reveal animations
- App shell (dark sidebar, topbar) and dashboard per mockups
- Repo pushed to GitHub with Vercel auto-deploy from `main`

---

## Maintenance notes

- `npx shadcn add --silent` can fail without writing files — run without `--silent` and check output
- PowerShell 5.1 `Get/Set-Content` corrupts UTF-8 em dashes — edit source files with proper tooling
- Recharts inside fixed-size containers: pass explicit width/height (avoids SSR size warnings)
- Next 16: middleware is `proxy.ts`; request APIs are async; remote images need `remotePatterns`
