// Shared UI type definitions used across data layer and UI components.

export type ChatMessage = {
  id: string;
  from: "me" | "them";
  text: string;
  time: string;
  attachment?: { name: string; size: string };
  reactions?: string[];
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
  title: string;
  trade: string;
  location: string;
  image: string;
};

export type License = {
  name: string;
  number: string;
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
  status: "Active" | "Proposals" | "Under Review" | "Completed";
  statusStep: number;
  proposals: number;
  visibility: "Public" | "Private";
  posted: string;
  updated: string;
  description: string;
  image: string;
  files: { name: string; type: string; size: string }[];
  progress: {
    percent: number;
    completed: number;
    inProgress: number;
    pending: number;
    overdue: number;
  };
  proposalsSummary: {
    total: number;
    shortlisted: number;
    declined: number;
    pending: number;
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

export type TeamMember = {
  name: string;
  email: string;
  initials: string;
  tint: string;
  role: string;
  roleTint: string;
  status: string;
  projects: number;
  joined: string;
};
