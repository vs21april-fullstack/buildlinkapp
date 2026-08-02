# Mock Data Elimination, Storage & Branded Email Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Eliminate all mock data fallbacks, wire every remaining page to live Supabase data, add a project-files Storage bucket for uploads, and ship branded CrewUp auth emails via Resend SMTP.

**Architecture:** Three independent phases — (1) migrate types/config out of mock-data.ts and wire remaining pages to the data layer, (2) add Supabase Storage bucket with upload server action wired into the project wizard, (3) write branded HTML email templates and provide SQL + config for Resend SMTP. Every phase produces independently deployable, testable changes.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind 4, shadcn/ui, Supabase Postgres + Auth + Storage, `@supabase/ssr`, Resend (SMTP for auth emails), React Hook Form + Zod

---

## File Map

### Create
- `src/lib/types.ts` — shared UI types (Contractor, Project, Conversation, Review, ChatMessage, etc.)
- `src/lib/config.ts` — static UI config (allTrades, budgetRanges)
- `supabase/migrations/003_storage.sql` — storage bucket + RLS policies
- `src/lib/email/confirm.html` — branded email confirmation template
- `src/lib/email/reset.html` — branded password reset template

### Modify
- `src/lib/data.ts` — remove mock imports/fallbacks; add `getDashboardStats()`
- `src/lib/actions.ts` — remove ChatMessage mock import; add `uploadProjectFile()`
- `src/app/(app)/dashboard/page.tsx` — replace `dashboardStats` with `getDashboardStats()`
- `src/app/(app)/contractors/[id]/page.tsx` — wire to `getContractor(id)` + `getReviews()`, remove `generateStaticParams`
- `src/app/(app)/profile/page.tsx` — wire to `getCurrentProfile()`, `getContractors()`, `getReviews()`
- `src/app/(app)/reviews/page.tsx` — remove `myProfile` mock import, use inline profile display config
- `src/app/(app)/projects/new/page.tsx` — import `allTrades`/`budgetRanges` from config; wire file upload to Storage
- `src/app/(app)/projects/[id]/page.tsx` — remove `currentUser` mock import
- `src/components/app/topbar.tsx` — remove `currentUser` mock default; default to empty string then auth
- `src/components/settings/account-tab.tsx` — accept `profile: CurrentProfile` prop; remove mock import
- `src/components/settings/settings-sidebar.tsx` — remove `currentUser.memberSince`; accept `memberSince?: string`
- `src/app/(app)/settings/page.tsx` — pass `profile` to `AccountTab`, `memberSince` to sidebar
- `src/lib/mock-data.ts` — delete file

### Delete
- `src/lib/mock-data.ts`

---

## Phase 1 — Mock Data Elimination

---

### Task 1: Create `src/lib/types.ts`

Extract all shared UI types from `mock-data.ts` so other files can import types without importing any data.

**Files:**
- Create: `src/lib/types.ts`

- [ ] **Step 1: Write `src/lib/types.ts`**

```typescript
// src/lib/types.ts
// Shared UI type definitions used across data layer and UI components.

export type ChatMessage = {
  id: string;
  from: "me" | "them";
  text: string;
  time: string;
  reactions?: { emoji: string; count: number }[];
  read?: boolean;
  attachments?: { name: string; size: string; type: string }[];
};

export type Conversation = {
  id: string;
  contractorId: string;
  name: string;
  initials: string;
  tint: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  thread: ChatMessage[];
};

export type PortfolioItem = {
  image: string;
  title: string;
  trade: string;
  location: string;
  year: number;
};

export type License = {
  type: string;
  number: string;
  state: string;
  expires: string;
};

export type Contractor = {
  id: string;
  name: string;
  initials: string;
  tint: string;
  trades: string[];
  location: string;
  serviceArea: string;
  rating: number;
  reviewCount: number;
  yearsInBusiness: number;
  licensed: boolean;
  insured: boolean;
  bonded: boolean;
  verified: boolean;
  availableNow: boolean;
  description: string;
  services: string[];
  founded: number;
  teamSize: string;
  projectsCompleted: string;
  phone: string;
  email: string;
  website: string;
  hours: string;
  licenses: License[];
  portfolio: PortfolioItem[];
};

export type Project = {
  id: string;
  name: string;
  location: string;
  type: "Commercial" | "Residential" | "Industrial";
  budget: string;
  timeline: string;
  trades: string[];
  status: "Proposals" | "Active" | "Under Review" | "Completed";
  statusStep: number;
  proposals: number;
  visibility: "Public" | "Private";
  posted: string;
  updated: string;
  description: string;
  image: string;
  files: { name: string; size: string; type: string; url?: string }[];
  progress: {
    overall?: number;
    phases?: { name: string; pct: number }[];
  };
  proposalsSummary: {
    total?: number;
    shortlisted?: number;
    avgBid?: string;
    lowestBid?: string;
  };
  activity: { actor: string; action: string; time: string }[];
};

export type Review = {
  id: string;
  author: string;
  initials: string;
  tint: string;
  rating: number;
  date: string;
  text: string;
  project: string;
  hasPhotos: boolean;
  ratings: {
    quality: number;
    timeliness: number;
    communication: number;
    value: number;
  };
};
```

- [ ] **Step 2: Verify the file compiles**

```bash
cd D:\test\project\crewupapp && npx tsc --noEmit 2>&1 | head -20
```
Expected: no errors (file has no imports yet so it's standalone).

---

### Task 2: Create `src/lib/config.ts`

Extract static UI config constants from mock-data so wizard/filter dropdowns work without importing any data arrays.

**Files:**
- Create: `src/lib/config.ts`

- [ ] **Step 1: Write `src/lib/config.ts`**

```typescript
// src/lib/config.ts
// Static configuration constants for UI dropdowns and filters.
// Not data — these are product-level enumerations that don't change per user.

export const allTrades = [
  "Concrete",
  "Framing",
  "Electrical",
  "Plumbing",
  "HVAC",
  "Roofing",
  "Drywall",
  "Painting",
  "Flooring",
  "Landscaping",
  "Masonry",
  "Excavation",
  "Steel / Ironwork",
  "Glazing / Windows",
  "Insulation",
  "Fire Protection",
  "Elevators",
  "Interiors",
  "General Labor",
] as const;

export type Trade = (typeof allTrades)[number];

export const budgetRanges = [
  "Under $25,000",
  "$25,000 – $50,000",
  "$50,000 – $100,000",
  "$100,000 – $250,000",
  "$250,000 – $500,000",
  "$500,000 – $1M",
  "Over $1M",
] as const;
```

- [ ] **Step 2: Verify the file compiles**

```bash
npx tsc --noEmit 2>&1 | head -5
```
Expected: 0 errors.

---

### Task 3: Rewrite `src/lib/data.ts` — remove mock fallbacks, add `getDashboardStats()`

Strip all mock-data imports, remove the `hasSupabaseEnv` fail-soft pattern (replace with real throws), and add a `getDashboardStats()` function that counts projects from the database.

**Files:**
- Modify: `src/lib/data.ts`

- [ ] **Step 1: Replace the import block at the top of `src/lib/data.ts`**

Remove lines 1–31 (the `import "server-only"` through `const hasSupabaseEnv = ...` block) and replace with:

```typescript
import "server-only";

import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/lib/supabase/database.types";
import type {
  ChatMessage,
  Contractor,
  Conversation,
  Project,
  Review,
} from "@/lib/types";
```

- [ ] **Step 2: Remove the `hasSupabaseEnv` guard from every fetcher**

Each fetcher currently starts with `if (!hasSupabaseEnv) return mockX;`. Remove these guards. Also remove all `catch { return mockX; }` blocks — replace each `catch` with:

```typescript
catch (err) {
  console.error("[data] fetch failed:", err);
  return [];   // or undefined for single-item fetchers
}
```

For `getContractor` and `getProject` (single-item fetchers that return `T | undefined`), the catch becomes `return undefined;`.

- [ ] **Step 3: Add `getDashboardStats()` at the end of the fetchers section**

```typescript
export type DashboardStats = {
  activeProjects: number;
  proposalsReceived: number;
  ongoingJobs: number;
  completedJobs: number;
};

export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("projects")
      .select("status");
    if (error || !data) {
      return { activeProjects: 0, proposalsReceived: 0, ongoingJobs: 0, completedJobs: 0 };
    }
    return {
      activeProjects: data.filter((p) => p.status === "Active").length,
      proposalsReceived: data.filter((p) => p.status === "Proposals").length,
      ongoingJobs: data.filter((p) => p.status === "Under Review").length,
      completedJobs: data.filter((p) => p.status === "Completed").length,
    };
  } catch {
    return { activeProjects: 0, proposalsReceived: 0, ongoingJobs: 0, completedJobs: 0 };
  }
}
```

- [ ] **Step 4: Update `mockSavedData` fallback references**

The `SavedData` section still uses `mockSavedContractors`, `mockSavedProjects`, `mockSavedSearches`. Replace the `const mockSavedData` block and the `getSavedData()` fallback to return empty arrays:

```typescript
const emptySavedData: SavedData = {
  savedProjects: [],
  savedContractors: [],
  savedSearches: [],
};
```

And each `if (error || !data?.length) return emptySavedData;` / `catch { return emptySavedData; }`.

- [ ] **Step 5: Update `getTeamMembers()` fallback**

Replace `return mockTeamMembers.map(...)` fallback with `return [];`.

- [ ] **Step 6: Run TypeScript check**

```bash
npx tsc --noEmit 2>&1 | head -30
```
Expected: errors only about files that still import from mock-data (those get fixed in later tasks).

---

### Task 4: Update `src/lib/actions.ts` — remove mock-data import

**Files:**
- Modify: `src/lib/actions.ts`

- [ ] **Step 1: Replace the mock-data type import**

Change:
```typescript
import type { ChatMessage } from "@/lib/mock-data";
```
To:
```typescript
import type { ChatMessage } from "@/lib/types";
```

- [ ] **Step 2: Add `uploadProjectFile()` server action**

Append to `src/lib/actions.ts`:

```typescript
export type UploadFileResult =
  | { ok: true; url: string; path: string }
  | { ok: false; error: string };

export async function uploadProjectFile(
  formData: FormData,
): Promise<UploadFileResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not authenticated." };

  const file = formData.get("file") as File | null;
  if (!file) return { ok: false, error: "No file provided." };

  const ext = file.name.split(".").pop() ?? "bin";
  const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await supabase.storage
    .from("project-files")
    .upload(path, file, { upsert: false });

  if (error) return { ok: false, error: error.message };

  const { data: urlData } = supabase.storage
    .from("project-files")
    .getPublicUrl(path);

  return { ok: true, url: urlData.publicUrl, path };
}
```

- [ ] **Step 3: TypeScript check**

```bash
npx tsc --noEmit 2>&1 | head -20
```

---

### Task 5: Wire `dashboard/page.tsx` — replace `dashboardStats` with `getDashboardStats()`

**Files:**
- Modify: `src/app/(app)/dashboard/page.tsx`

- [ ] **Step 1: Update imports**

Remove `import { currentUser, dashboardStats } from "@/lib/mock-data";`.
Add `import { getDashboardStats } from "@/lib/data";` (keep `getCurrentProfile` import that's already there).

- [ ] **Step 2: Call `getDashboardStats()` in parallel with the other fetchers**

In `DashboardPage`, change the `Promise.all` to include `getDashboardStats()`:

```typescript
const [allProjects, allConversations, savedData, allContractors, profile, stats] =
  await Promise.all([
    getProjects(),
    getConversations(),
    getSavedData(),
    getContractors(),
    getCurrentProfile(),
    getDashboardStats(),
  ]);
```

- [ ] **Step 3: Replace the stat cards section**

Replace the `{dashboardStats.map(...)}` block with:

```tsx
const statCards = [
  {
    key: "active",
    label: "Active Projects",
    value: stats.activeProjects,
    href: "/projects",
    linkLabel: "View all projects",
  },
  {
    key: "proposals",
    label: "Proposals Received",
    value: stats.proposalsReceived,
    href: "/projects",
    linkLabel: "View proposals",
  },
  {
    key: "ongoing",
    label: "Ongoing Jobs",
    value: stats.ongoingJobs,
    href: "/projects",
    linkLabel: "View jobs",
  },
  {
    key: "completed",
    label: "Completed Jobs",
    value: stats.completedJobs,
    href: "/projects",
    linkLabel: "View completed",
  },
] as const;
```

Then replace `{dashboardStats.map((stat) => {` with `{statCards.map((stat) => {`.

- [ ] **Step 4: Remove `currentUser` references**

Replace `currentUser.firstName` with `profile?.fullName.split(" ")[0] ?? "there"`.

- [ ] **Step 5: TypeScript check**

```bash
npx tsc --noEmit 2>&1 | head -20
```

---

### Task 6: Wire `contractors/[id]/page.tsx` — remove `generateStaticParams`, use data layer

**Files:**
- Modify: `src/app/(app)/contractors/[id]/page.tsx`

- [ ] **Step 1: Read the full file**

```bash
cat src/app/\(app\)/contractors/\[id\]/page.tsx
```

- [ ] **Step 2: Update imports**

Remove:
```typescript
import { contractors, reviews, reviewStats, type Contractor } from "@/lib/mock-data";
```

Add:
```typescript
import { getContractor, getReviews } from "@/lib/data";
import type { Contractor } from "@/lib/types";
```

- [ ] **Step 3: Remove `generateStaticParams`**

Delete the entire `export function generateStaticParams()` block (it used mock contractor IDs — the page is now fully dynamic).

- [ ] **Step 4: Update `generateMetadata`**

```typescript
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const contractor = await getContractor(id);
  return { title: contractor?.name ?? "Contractor" };
}
```

- [ ] **Step 5: Fetch data in the page component**

The page body currently reads `const contractor = contractors.find(c => c.id === id)`. Replace with:

```typescript
export default async function ContractorProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [contractor, allReviews] = await Promise.all([
    getContractor(id),
    getReviews(),
  ]);
  if (!contractor) notFound();

  // Filter reviews to this contractor
  const reviews = allReviews.filter(
    (r) => r.project.toLowerCase().includes(contractor.name.split(" ")[0].toLowerCase())
  );
  const avgRating =
    reviews.length > 0
      ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10
      : contractor.rating;
  const total = reviews.length || contractor.reviewCount;
  // ... rest of JSX using contractor, reviews, avgRating, total
```

- [ ] **Step 6: Remove `reviewStats` references**

Replace any `reviewStats.average` / `reviewStats.total` / `reviewStats.breakdown` with computed values from the `reviews` array (same pattern as `reviews/page.tsx`).

- [ ] **Step 7: TypeScript + build check**

```bash
npx tsc --noEmit 2>&1 | head -20
```

---

### Task 7: Wire `profile/page.tsx` — remove all mock imports

**Files:**
- Modify: `src/app/(app)/profile/page.tsx`

- [ ] **Step 1: Update imports**

Remove:
```typescript
import { contractors, myProfile, reviews, reviewStats } from "@/lib/mock-data";
```
Add:
```typescript
import { getContractors, getCurrentProfile, getReviews } from "@/lib/data";
```

- [ ] **Step 2: Make the page async and fetch data**

```typescript
export default async function ProfilePage() {
  const [allContractors, profile, allReviews] = await Promise.all([
    getContractors(),
    getCurrentProfile(),
    getReviews(),
  ]);

  const proBuild = allContractors[0]; // featured contractor for portfolio display
  const reviews = allReviews.slice(0, 5);
  const total = allReviews.length;
  const average =
    total > 0
      ? Math.round((allReviews.reduce((s, r) => s + r.rating, 0) / total) * 10) / 10
      : 0;
  const displayName = profile?.fullName ?? "Your Company";
  // ... rest of JSX
```

- [ ] **Step 3: Replace `myProfile.*` and `reviewStats.*` throughout JSX**

| Old reference | New value |
|---|---|
| `myProfile.company` | `displayName` |
| `myProfile.trades.join(", ")` | `proBuild?.trades.join(", ") ?? ""` |
| `myProfile.location` | `profile?.company ?? ""` |
| `myProfile.verified` | `proBuild?.verified ?? false` |
| `reviewStats.average` | `average` |
| `reviewStats.total` | `total` |

- [ ] **Step 4: Fix `recentProjects` images**

Change `proBuild.portfolio[0].image` to `proBuild?.portfolio[0]?.image ?? ""` etc.

- [ ] **Step 5: TypeScript check**

```bash
npx tsc --noEmit 2>&1 | head -30
```

---

### Task 8: Remove `currentUser` from topbar, account-tab, settings-sidebar, projects/[id]

**Files:**
- Modify: `src/components/app/topbar.tsx`
- Modify: `src/components/settings/account-tab.tsx`
- Modify: `src/components/settings/settings-sidebar.tsx`
- Modify: `src/app/(app)/projects/[id]/page.tsx`
- Modify: `src/app/(app)/settings/page.tsx`

- [ ] **Step 1: `topbar.tsx` — remove currentUser import**

Change:
```typescript
import { currentUser } from "@/lib/mock-data";
// ...
const [displayName, setDisplayName] = useState(currentUser.name);
const [displayRole, setDisplayRole] = useState(currentUser.role);
```
To:
```typescript
const [displayName, setDisplayName] = useState("");
const [displayRole, setDisplayRole] = useState("General Contractor");
```
Remove the `import { currentUser }` line entirely.

- [ ] **Step 2: `account-tab.tsx` — accept `profile: CurrentProfile | null` prop**

Change `AccountTab` signature:
```typescript
import type { CurrentProfile } from "@/lib/data";

export function AccountTab({ profile }: { profile: CurrentProfile | null }) {
```

Replace the `profileFields` constant from hardcoded to derived:
```typescript
const profileFields = [
  { label: "Full Name", value: profile?.fullName ?? "" },
  { label: "Email Address", value: profile?.email ?? "" },
  { label: "Phone Number", value: "" },
  { label: "Company Name", value: profile?.company ?? "" },
  { label: "Location", value: "" },
  { label: "Business Type", value: profile?.accountType ?? "contractor" },
];
```

Remove `import { currentUser } from "@/lib/mock-data"`.

Also update the avatar initials:
```typescript
const initials = (profile?.fullName ?? "")
  .split(" ")
  .map((w) => w[0])
  .slice(0, 2)
  .join("")
  .toUpperCase() || "?";
```

Replace `{currentUser.initials}` with `{initials}` in the Avatar.

- [ ] **Step 3: `settings-sidebar.tsx` — remove currentUser.memberSince**

Change `AccountOverviewCard` to accept `memberSince?: string` prop:
```typescript
export function AccountOverviewCard({ memberSince }: { memberSince?: string }) {
  const overviewRows = [
    { icon: Calendar, label: "Member Since", value: memberSince ?? "—" },
    { icon: FolderKanban, label: "Projects Created", value: "18" },
    { icon: Star, label: "Reviews Written", value: "12" },
    { icon: Bookmark, label: "Items Saved", value: "24" },
  ] as const;
```

Update `SettingsSidebar` to accept and forward `memberSince`:
```typescript
export function SettingsSidebar({
  children,
  helpLinks,
  memberSince,
}: {
  children?: ReactNode;
  helpLinks?: HelpLink[];
  memberSince?: string;
}) {
  return (
    <div className="space-y-6">
      <AccountOverviewCard memberSince={memberSince} />
      {children}
      <HelpSupportCard links={helpLinks} />
    </div>
  );
}
```

Remove `import { currentUser } from "@/lib/mock-data"`.

- [ ] **Step 4: `settings/page.tsx` — fetch profile and pass down**

```typescript
import { getCurrentProfile, getTeamMembers } from "@/lib/data";

export default async function SettingsPage() {
  const [teamMembers, profile] = await Promise.all([
    getTeamMembers(),
    getCurrentProfile(),
  ]);
  // ...
  // Pass to AccountTab:
  <AccountTab profile={profile} />
  // Pass memberSince to SettingsSidebar (inside AccountTab's SettingsSidebar usage):
  // Note: memberSince comes from profile?.id's auth.users.created_at
  // For now pass undefined — extend getCurrentProfile() in data.ts to include createdAt
```

Update `getCurrentProfile()` in `src/lib/data.ts` to include `createdAt`:

```typescript
export type CurrentProfile = {
  id: string | null;
  fullName: string;
  company: string;
  accountType: string;
  email: string;
  createdAt: string | null;
};

// In getCurrentProfile():
return {
  id: user.id,
  fullName: profile?.full_name || user.email || "",
  company: profile?.company || "",
  accountType: profile?.account_type || "contractor",
  email: user.email ?? "",
  createdAt: profile?.created_at ?? null,
};
```

In settings/page.tsx, format the date and pass to AccountTab:
```typescript
const memberSince = profile?.createdAt
  ? new Date(profile.createdAt).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  : undefined;
// Pass to <AccountTab profile={profile} memberSince={memberSince} />
```

Update `AccountTab` to also forward `memberSince` to `SettingsSidebar`:
```typescript
export function AccountTab({ profile, memberSince }: { profile: CurrentProfile | null; memberSince?: string }) {
```

- [ ] **Step 5: `projects/[id]/page.tsx` — remove currentUser**

Remove `import { currentUser } from "@/lib/mock-data"`. Replace `currentUser.name` references in the activity feed with `"You"` (a literal string).

- [ ] **Step 6: TypeScript check**

```bash
npx tsc --noEmit 2>&1 | head -40
```

---

### Task 9: Update remaining files that import `allTrades`/`budgetRanges`/`Contractor` from mock-data

**Files:**
- Modify: `src/app/(app)/projects/new/page.tsx`
- Modify: `src/app/(app)/contractors/contractors-search.tsx`
- Modify: `src/app/(app)/saved/saved-view.tsx`
- Modify: `src/app/(app)/reviews/page.tsx`
- Modify: `src/app/(app)/reviews/reviews-explorer.tsx`
- Modify: `src/app/(app)/messages/chat-thread.tsx`
- Modify: `src/app/(app)/messages/conversation-list.tsx`
- Modify: `src/app/(app)/messages/messages-view.tsx`
- Modify: `src/components/settings/notifications-tab.tsx`
- Modify: `src/components/settings/billing-tab.tsx`
- Modify: `src/components/settings/security-tab.tsx`

- [ ] **Step 1: `projects/new/page.tsx`**

Change:
```typescript
import { allTrades, budgetRanges } from "@/lib/mock-data";
```
To:
```typescript
import { allTrades, budgetRanges } from "@/lib/config";
```

- [ ] **Step 2: `contractors-search.tsx`**

Change:
```typescript
import { allTrades, type Contractor } from "@/lib/mock-data";
```
To:
```typescript
import { allTrades } from "@/lib/config";
import type { Contractor } from "@/lib/types";
```

- [ ] **Step 3: `saved-view.tsx`**

Change:
```typescript
import type { Contractor } from "@/lib/mock-data";
```
To:
```typescript
import type { Contractor } from "@/lib/types";
```

- [ ] **Step 4: `reviews/page.tsx`**

Remove `import { myProfile } from "@/lib/mock-data"`. Replace `myProfile.*` references with hardcoded display values (these are the logged-in user's profile values shown in the header card — use `getCurrentProfile()` instead or inline display data since the reviews page already calls it via the page's data fetch in Task 7):

Actually `reviews/page.tsx` is a server component — fetch profile:
```typescript
import { getCurrentProfile, getReviews } from "@/lib/data";

export default async function ReviewsPage() {
  const [reviews, profile] = await Promise.all([getReviews(), getCurrentProfile()]);
  // Use profile?.fullName, profile?.company instead of myProfile.*
```

Replace `myProfile.company` → `profile?.company ?? "Your Company"`, `myProfile.verified` → `false` (until profile has this field), `myProfile.trades.join(", ")` → `""`, `myProfile.location` → `""`, `myProfile.phone` → `""`.

- [ ] **Step 5: `reviews/reviews-explorer.tsx`, `messages/chat-thread.tsx`, `messages/conversation-list.tsx`, `messages/messages-view.tsx`**

Change all `import type { X } from "@/lib/mock-data"` to `import type { X } from "@/lib/types"`.

These are type-only imports — no data used, just type definitions.

- [ ] **Step 6: `notifications-tab.tsx`, `billing-tab.tsx`, `security-tab.tsx`**

These use static demo data (`notificationCategories`, `billingHistory`, etc.) that represents UI-only settings panels. They are not mock data in the database sense — they are static product copy. **Keep the data inline in each file** (move the constant inside the file rather than importing from mock-data).

For each file:
1. Remove the `import { X } from "@/lib/mock-data"` line
2. Copy the relevant constant definition from `mock-data.ts` and paste it directly into the file above where it's used

Read each file first, identify what constant is needed, and paste it in.

- [ ] **Step 7: TypeScript check — should be clean**

```bash
npx tsc --noEmit 2>&1 | head -20
```
Expected: 0 errors.

---

### Task 10: Delete `src/lib/mock-data.ts`

**Files:**
- Delete: `src/lib/mock-data.ts`

- [ ] **Step 1: Verify no remaining imports**

```bash
grep -r "mock-data" src/ --include="*.ts" --include="*.tsx"
```
Expected: no output (all cleared in Tasks 1–9).

- [ ] **Step 2: Delete the file**

```bash
rm src/lib/mock-data.ts
```

- [ ] **Step 3: Full build to confirm nothing breaks**

```bash
npm run build 2>&1 | tail -30
```
Expected: successful build, all routes show `ƒ` (dynamic).

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: eliminate mock data — all pages now use live Supabase data"
```

---

## Phase 2 — Supabase Storage

---

### Task 11: Create storage bucket and RLS policies

**Files:**
- Create: `supabase/migrations/003_storage.sql`

- [ ] **Step 1: Write the SQL migration**

```sql
-- supabase/migrations/003_storage.sql
-- Storage: project-files bucket + avatars bucket

-- Project files bucket (public so images render without signed URLs)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'project-files',
  'project-files',
  true,
  10485760,   -- 10 MB
  array['image/jpeg','image/png','image/webp','application/pdf','application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
on conflict (id) do nothing;

-- Avatars bucket (public)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'avatars',
  'avatars',
  true,
  5242880,    -- 5 MB
  array['image/jpeg','image/png','image/webp']
)
on conflict (id) do nothing;

-- RLS: authenticated users can upload to their own folder in project-files
create policy "Users upload to own folder" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'project-files'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users delete own files" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'project-files'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Public read project-files" on storage.objects
  for select to public
  using (bucket_id = 'project-files');

-- RLS: avatars bucket
create policy "Users upload own avatar" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users update own avatar" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Public read avatars" on storage.objects
  for select to public
  using (bucket_id = 'avatars');
```

- [ ] **Step 2: Run the migration in Supabase**

Paste the SQL above into **Supabase Dashboard → SQL Editor → New query → Run**.

Or if Supabase CLI is available:
```bash
supabase db push
```

---

### Task 12: Wire file upload into `projects/new/page.tsx`

The wizard step 3 already has a drag-and-drop UI with `UploadedFile` state. Wire it to call `uploadProjectFile()` server action when a file is dropped, and store the returned `url` alongside the file name/size.

**Files:**
- Modify: `src/app/(app)/projects/new/page.tsx`

- [ ] **Step 1: Read the current upload section in the file**

Look for the `onDrop`, `onDragOver`, `onChange` handlers and the `files` state — they currently only record `{ name, size }` without uploading.

- [ ] **Step 2: Update `UploadedFile` type to include `url`**

```typescript
type UploadedFile = { name: string; size: string; url: string };
```

- [ ] **Step 3: Import `uploadProjectFile`**

```typescript
import { publishProject, uploadProjectFile } from "@/lib/actions";
```

- [ ] **Step 4: Replace the file-add handler with an upload call**

Find where files are added (the `onDrop` / `<input onChange>` handler). Replace the push-to-state with:

```typescript
const handleFiles = async (incoming: FileList | File[]) => {
  const arr = Array.from(incoming);
  for (const file of arr) {
    const fd = new FormData();
    fd.append("file", file);
    const result = await uploadProjectFile(fd);
    if (result.ok) {
      setFiles((prev) => [
        ...prev,
        { name: file.name, size: formatBytes(file.size), url: result.url },
      ]);
    }
    // silently skip on error — user can retry
  }
};
```

Call `handleFiles(e.dataTransfer.files)` in `onDrop` and `handleFiles(e.target.files ?? [])` in the `<input onChange>`.

- [ ] **Step 5: Pass `url` when publishing**

In `onSubmit`, change the files array passed to `publishProject`:
```typescript
files: files.map((f) => ({ name: f.name, size: f.size, type: "document", url: f.url })),
```

Update `PublishProjectInput.files` type in `actions.ts` to include `url?: string`.

- [ ] **Step 6: TypeScript check**

```bash
npx tsc --noEmit 2>&1 | head -20
```

---

### Task 13: Wire avatar upload in `account-tab.tsx`

The camera button in `AccountTab` is currently a dead button. Wire it to upload to the `avatars` bucket and update the profile.

**Files:**
- Modify: `src/components/settings/account-tab.tsx`
- Modify: `src/lib/actions.ts`

- [ ] **Step 1: Add `uploadAvatar()` server action to `actions.ts`**

```typescript
export type UploadAvatarResult =
  | { ok: true; url: string }
  | { ok: false; error: string };

export async function uploadAvatar(formData: FormData): Promise<UploadAvatarResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not authenticated." };

  const file = formData.get("avatar") as File | null;
  if (!file) return { ok: false, error: "No file provided." };

  const ext = file.name.split(".").pop() ?? "jpg";
  const path = `${user.id}/avatar.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("avatars")
    .upload(path, file, { upsert: true });

  if (uploadError) return { ok: false, error: uploadError.message };

  const { data: urlData } = supabase.storage.from("avatars").getPublicUrl(path);
  const avatarUrl = `${urlData.publicUrl}?t=${Date.now()}`;

  // Save to profiles table
  await supabase
    .from("profiles")
    .update({ avatar_url: avatarUrl })
    .eq("id", user.id);

  return { ok: true, url: avatarUrl };
}
```

- [ ] **Step 2: Make `AccountTab` a client component to handle avatar upload**

Add `"use client"` at the top of `account-tab.tsx`. Add state and handler:

```typescript
"use client";

import { useRef, useState } from "react";
import { uploadAvatar } from "@/lib/actions";
import type { CurrentProfile } from "@/lib/data";
import Image from "next/image";

export function AccountTab({ profile, memberSince }: { profile: CurrentProfile | null; memberSince?: string }) {
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatarUrl ?? null);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("avatar", file);
    const result = await uploadAvatar(fd);
    if (result.ok) setAvatarUrl(result.url);
    setUploading(false);
  };
```

Update the Avatar JSX to show the uploaded image:
```tsx
<Avatar className="size-20">
  {avatarUrl ? (
    <Image src={avatarUrl} alt="Avatar" width={80} height={80} className="rounded-full object-cover" />
  ) : (
    <AvatarFallback className="bg-navy text-lg font-bold text-white">
      {initials}
    </AvatarFallback>
  )}
</Avatar>
<input
  ref={inputRef}
  type="file"
  accept="image/jpeg,image/png,image/webp"
  className="sr-only"
  onChange={handleAvatarChange}
/>
<button
  type="button"
  aria-label="Change profile photo"
  disabled={uploading}
  onClick={() => inputRef.current?.click()}
  className="absolute -right-0.5 -bottom-0.5 flex size-7 ..."
>
  {uploading ? <Loader2 className="size-3.5 animate-spin" /> : <Camera className="size-3.5" />}
</button>
```

- [ ] **Step 3: Add `avatarUrl` to `CurrentProfile` type in `data.ts`**

```typescript
export type CurrentProfile = {
  id: string | null;
  fullName: string;
  company: string;
  accountType: string;
  email: string;
  createdAt: string | null;
  avatarUrl: string | null;   // ADD
};

// In getCurrentProfile():
avatarUrl: profile?.avatar_url ?? null,
```

- [ ] **Step 4: TypeScript check + build**

```bash
npx tsc --noEmit 2>&1 | head -20
npm run build 2>&1 | tail -20
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: Supabase Storage — project file uploads and avatar upload wired"
```

---

## Phase 3 — Branded Auth Emails

---

### Task 14: Write branded HTML email templates

Supabase Auth uses Liquid-templated HTML. These templates are pasted into **Supabase Dashboard → Authentication → Email Templates**.

**Files:**
- Create: `src/lib/email/confirm.html`
- Create: `src/lib/email/reset.html`

- [ ] **Step 1: Write `src/lib/email/confirm.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Confirm your CrewUp account</title>
</head>
<body style="margin:0;padding:0;background:#f4f7fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fa;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.08);">
          <!-- Header -->
          <tr>
            <td style="background:#0a1628;padding:32px 40px;text-align:center;">
              <div style="display:inline-block;background:#1e3a5f;border-radius:12px;padding:12px 16px;">
                <span style="color:#ffffff;font-size:22px;font-weight:900;letter-spacing:-0.5px;">CREW</span><span style="color:#f97316;font-size:22px;font-weight:900;letter-spacing:-0.5px;">UP</span>
              </div>
              <p style="color:#94a3b8;font-size:13px;margin:10px 0 0;">The Construction Network</p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <h1 style="margin:0 0 8px;font-size:24px;font-weight:800;color:#0f172a;">Confirm your email</h1>
              <p style="margin:0 0 24px;color:#475569;font-size:15px;line-height:1.6;">
                You're almost ready to start connecting with top contractors and subcontractors on CrewUp.
                Click the button below to confirm your email address and activate your account.
              </p>
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="border-radius:8px;background:#0a1628;">
                    <a href="{{ .ConfirmationURL }}"
                       style="display:inline-block;padding:14px 32px;color:#ffffff;font-size:15px;font-weight:700;text-decoration:none;border-radius:8px;">
                      Confirm Account
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:24px 0 0;color:#94a3b8;font-size:13px;">
                If you didn't create a CrewUp account, you can safely ignore this email.
                This link expires in 24 hours.
              </p>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#f8fafc;padding:24px 40px;border-top:1px solid #e2e8f0;">
              <p style="margin:0;color:#94a3b8;font-size:12px;text-align:center;">
                © 2026 CrewUp · The Construction Network ·
                <a href="https://crewupapp.co" style="color:#0a1628;text-decoration:none;">crewupapp.co</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
```

- [ ] **Step 2: Write `src/lib/email/reset.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Reset your CrewUp password</title>
</head>
<body style="margin:0;padding:0;background:#f4f7fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fa;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.08);">
          <tr>
            <td style="background:#0a1628;padding:32px 40px;text-align:center;">
              <div style="display:inline-block;background:#1e3a5f;border-radius:12px;padding:12px 16px;">
                <span style="color:#ffffff;font-size:22px;font-weight:900;letter-spacing:-0.5px;">CREW</span><span style="color:#f97316;font-size:22px;font-weight:900;letter-spacing:-0.5px;">UP</span>
              </div>
              <p style="color:#94a3b8;font-size:13px;margin:10px 0 0;">The Construction Network</p>
            </td>
          </tr>
          <tr>
            <td style="padding:40px;">
              <h1 style="margin:0 0 8px;font-size:24px;font-weight:800;color:#0f172a;">Reset your password</h1>
              <p style="margin:0 0 24px;color:#475569;font-size:15px;line-height:1.6;">
                We received a request to reset the password for your CrewUp account.
                Click the button below to choose a new password.
              </p>
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="border-radius:8px;background:#0a1628;">
                    <a href="{{ .ConfirmationURL }}"
                       style="display:inline-block;padding:14px 32px;color:#ffffff;font-size:15px;font-weight:700;text-decoration:none;border-radius:8px;">
                      Reset Password
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:24px 0 0;color:#94a3b8;font-size:13px;">
                If you didn't request a password reset, you can safely ignore this email.
                This link expires in 1 hour.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background:#f8fafc;padding:24px 40px;border-top:1px solid #e2e8f0;">
              <p style="margin:0;color:#94a3b8;font-size:12px;text-align:center;">
                © 2026 CrewUp · The Construction Network ·
                <a href="https://crewupapp.co" style="color:#0a1628;text-decoration:none;">crewupapp.co</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
```

---

### Task 15: Configure Resend SMTP in Supabase

This task is performed in the Supabase Dashboard. No code is required — document the steps here.

- [ ] **Step 1: Create a Resend account and domain**

1. Go to [resend.com](https://resend.com) and sign up
2. Add your domain (e.g. `crewupapp.co`) in Resend → Domains
3. Add the DNS records Resend provides (MX, SPF, DKIM) to your domain registrar
4. Wait for domain verification (usually 5–15 minutes)
5. Create an API key in Resend → API Keys → Add API Key
6. Note the SMTP credentials:
   - **Host:** `smtp.resend.com`
   - **Port:** `465` (TLS) or `587` (STARTTLS)
   - **Username:** `resend`
   - **Password:** your API key

- [ ] **Step 2: Configure SMTP in Supabase**

1. Open **Supabase Dashboard → Project Settings → Authentication**
2. Scroll to **SMTP Settings** and enable **Custom SMTP**
3. Enter:
   - **Host:** `smtp.resend.com`
   - **Port:** `465`
   - **Username:** `resend`
   - **Password:** `re_xxxx...` (your Resend API key)
   - **Sender name:** `CrewUp`
   - **Sender email:** `noreply@crewupapp.co`
4. Click **Save**

- [ ] **Step 3: Set email templates in Supabase**

1. Open **Supabase Dashboard → Authentication → Email Templates**
2. Select **Confirm signup** → paste contents of `src/lib/email/confirm.html` → Save
3. Select **Reset password** → paste contents of `src/lib/email/reset.html` → Save
4. Set subject lines:
   - Confirm signup: `Confirm your CrewUp account`
   - Reset password: `Reset your CrewUp password`

- [ ] **Step 4: Test the full flow**

1. Start dev server: `npm run dev`
2. Go to `/signup` → create a test account
3. Check the test email inbox — should receive a branded CrewUp confirmation email
4. Click the link → lands on `/auth/confirm?next=/dashboard` → redirects to dashboard
5. Test password reset at `/forgot-password`

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "feat: branded email templates + Resend SMTP setup docs"
```

---

## Final Verification

- [ ] `npx tsc --noEmit` — 0 errors
- [ ] `npm run build` — successful, all routes `ƒ` dynamic
- [ ] `grep -r "mock-data" src/` — 0 matches
- [ ] Signup email arrives branded as CrewUp
- [ ] Project wizard uploads file to Supabase Storage, URL saved to project record
- [ ] Profile avatar upload works and persists across page loads
- [ ] Dashboard stat cards show live counts from the database
