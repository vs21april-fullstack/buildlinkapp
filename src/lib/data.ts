import "server-only";

import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/lib/supabase/database.types";
import type {
  ChatMessage,
  Contractor,
  Conversation,
  Project,
  Review,
  TeamMember,
} from "@/lib/types";

/**
 * Server data layer. Every fetcher returns the exact shapes the UI was built
 * on (the types.ts types). On error, fetchers return empty / undefined instead
 * of falling back to mock data.
 */

/* ------------------------------------------------------------------ */
/* Row → UI-shape mappers                                              */
/* ------------------------------------------------------------------ */

function mapContractor(row: Tables<"contractors">): Contractor {
  return {
    id: row.id,
    name: row.name,
    initials: row.initials,
    tint: row.tint,
    trades: row.trades,
    location: row.location,
    serviceArea: row.service_area,
    rating: Number(row.rating),
    reviewCount: row.review_count,
    yearsInBusiness: row.years_in_business,
    licensed: row.licensed,
    insured: row.insured,
    bonded: row.bonded,
    verified: row.verified,
    availableNow: row.available_now,
    description: row.description,
    services: row.services,
    founded: row.founded ?? 0,
    teamSize: row.team_size,
    projectsCompleted: row.projects_completed,
    phone: row.phone,
    email: row.email,
    website: row.website,
    hours: row.hours,
    licenses: (row.licenses ?? []) as Contractor["licenses"],
    portfolio: (row.portfolio ?? []) as Contractor["portfolio"],
  };
}

function mapProject(row: Tables<"projects">): Project {
  return {
    id: row.id,
    name: row.name,
    location: row.location,
    type: row.type as Project["type"],
    budget: row.budget,
    timeline: row.timeline,
    trades: row.trades,
    status: row.status as Project["status"],
    statusStep: row.status_step,
    proposals: row.proposals,
    visibility: row.visibility as Project["visibility"],
    posted: row.posted,
    updated: row.updated,
    description: row.description,
    image: row.image,
    files: (row.files ?? []) as Project["files"],
    progress: (row.progress ?? {}) as Project["progress"],
    proposalsSummary: (row.proposals_summary ?? {}) as Project["proposalsSummary"],
    activity: (row.activity ?? []) as Project["activity"],
  };
}

function mapConversation(row: Tables<"conversations">): Conversation {
  return {
    id: row.id,
    contractorId: row.contractor_id ?? "",
    name: row.name,
    initials: row.initials,
    tint: row.tint,
    lastMessage: row.last_message,
    time: row.time,
    unread: row.unread,
    online: row.online,
    thread: (row.thread ?? []) as ChatMessage[],
  };
}

function mapReview(row: Tables<"reviews">): Review {
  return {
    id: row.id,
    author: row.author,
    initials: row.initials,
    tint: row.tint,
    rating: Number(row.rating),
    date: row.date,
    text: row.text,
    project: row.project,
    hasPhotos: row.has_photos,
    ratings: (row.ratings ?? {}) as Review["ratings"],
  };
}

/* ------------------------------------------------------------------ */
/* Fetchers                                                            */
/* ------------------------------------------------------------------ */

export async function getContractors(): Promise<Contractor[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("contractors")
      .select("*")
      .order("name");
    if (error || !data?.length) return [];
    return data.map(mapContractor);
  } catch (err) {
    console.error("[data] fetch failed:", err);
    return [];
  }
}

export async function getContractor(
  id: string,
): Promise<Contractor | undefined> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("contractors")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error || !data) return undefined;
    return mapContractor(data);
  } catch (err) {
    console.error("[data] fetch failed:", err);
    return undefined;
  }
}

export async function getProjects(): Promise<Project[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: true });
    if (error || !data?.length) return [];
    return data.map(mapProject);
  } catch (err) {
    console.error("[data] fetch failed:", err);
    return [];
  }
}

export async function getProject(id: string): Promise<Project | undefined> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error || !data) return undefined;
    return mapProject(data);
  } catch (err) {
    console.error("[data] fetch failed:", err);
    return undefined;
  }
}

export async function getConversations(): Promise<Conversation[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("conversations")
      .select("*")
      .order("created_at", { ascending: true });
    if (error || !data?.length) return [];
    return data.map(mapConversation);
  } catch (err) {
    console.error("[data] fetch failed:", err);
    return [];
  }
}

export async function getReviews(): Promise<Review[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: true });
    if (error || !data?.length) return [];
    return data.map(mapReview);
  } catch (err) {
    console.error("[data] fetch failed:", err);
    return [];
  }
}

/* ------------------------------------------------------------------ */
/* Dashboard stats                                                     */
/* ------------------------------------------------------------------ */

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

/* ------------------------------------------------------------------ */
/* Saved items                                                         */
/* ------------------------------------------------------------------ */

export type SavedProjectItem = {
  id: string;
  name: string;
  location: string;
  type: string;
  budget: string;
  posted: string;
  saved: string;
  trades: string[];
};
export type SavedContractorItem = {
  id: string;
  name: string;
  trade: string;
  initials: string;
  tint: string;
  rating: number;
  savedOn?: string;
};
export type SavedSearchItem = {
  id: string;
  query: string;
  newMatches: number;
};

export type SavedData = {
  savedProjects: SavedProjectItem[];
  savedContractors: SavedContractorItem[];
  savedSearches: SavedSearchItem[];
};

const emptySavedData: SavedData = {
  savedProjects: [],
  savedContractors: [],
  savedSearches: [],
};

export async function getSavedData(): Promise<SavedData> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("saved_items")
      .select("*, contractors(*)")
      .order("created_at", { ascending: true });
    if (error || !data?.length) return emptySavedData;

    const savedProjects: SavedProjectItem[] = [];
    const savedContractors: SavedContractorItem[] = [];
    const savedSearches: SavedSearchItem[] = [];

    for (const row of data) {
      if (row.kind === "project" && row.project_id) {
        const payload = (row.payload ?? {}) as {
          name?: string;
          location?: string;
          type?: string;
          budget?: string;
          posted?: string;
          trades?: string[];
        };
        savedProjects.push({
          id: row.project_id,
          name: payload.name ?? "",
          location: payload.location ?? "",
          type: payload.type ?? "",
          budget: payload.budget ?? "",
          posted: payload.posted ?? "",
          saved: row.saved_on,
          trades: payload.trades ?? [],
        });
      } else if (row.kind === "contractor" && row.contractors) {
        const c = row.contractors as Tables<"contractors">;
        savedContractors.push({
          id: c.id,
          name: c.name,
          trade: c.trades.join(", "),
          initials: c.initials,
          tint: c.tint,
          rating: Number(c.rating),
          savedOn: row.saved_on,
        });
      } else if (row.kind === "search") {
        const payload = (row.payload ?? {}) as {
          query?: string;
          newMatches?: number;
        };
        savedSearches.push({
          id: `ss-${row.id}`,
          query: payload.query ?? "",
          newMatches: payload.newMatches ?? 0,
        });
      }
    }

    if (!savedProjects.length && !savedContractors.length && !savedSearches.length) {
      return emptySavedData;
    }
    return { savedProjects, savedContractors, savedSearches };
  } catch (err) {
    console.error("[data] fetch failed:", err);
    return emptySavedData;
  }
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("team_members")
      .select("*")
      .order("id");
    if (error || !data?.length) return [];
    return data.map((row) => ({
      name: row.name,
      email: row.email,
      initials: row.initials,
      tint: row.tint,
      role: row.role,
      roleTint: row.role_tint,
      status: row.status,
      projects: row.projects,
      joined: row.joined,
    }));
  } catch (err) {
    console.error("[data] fetch failed:", err);
    return [];
  }
}

/* ------------------------------------------------------------------ */
/* Current user profile                                                */
/* ------------------------------------------------------------------ */

export type CurrentProfile = {
  id: string | null;
  fullName: string;
  company: string;
  accountType: string;
  email: string;
  createdAt: string | null;
  avatarUrl: string | null;
};

export async function getCurrentProfile(): Promise<CurrentProfile | null> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();
    return {
      id: user.id,
      fullName: profile?.full_name || user.email || "",
      company: profile?.company || "",
      accountType: profile?.account_type || "contractor",
      email: user.email ?? "",
      createdAt: profile?.created_at ?? null,
      avatarUrl: profile?.avatar_url ?? null,
    };
  } catch (err) {
    console.error("[data] fetch failed:", err);
    return null;
  }
}
