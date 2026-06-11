export const currentUser = {
  name: "John Contractor",
  firstName: "John",
  company: "ProBuild Solutions",
  role: "General Contractor",
  initials: "JC",
};

export const dashboardStats = [
  {
    key: "active",
    label: "Active Projects",
    value: 12,
    href: "/projects",
    linkLabel: "View all projects",
  },
  {
    key: "proposals",
    label: "Proposals Received",
    value: 8,
    href: "/projects",
    linkLabel: "View proposals",
  },
  {
    key: "ongoing",
    label: "Ongoing Jobs",
    value: 5,
    href: "/projects",
    linkLabel: "View jobs",
  },
  {
    key: "completed",
    label: "Completed Jobs",
    value: 24,
    href: "/projects",
    linkLabel: "View completed",
  },
] as const;

export const recentProjects = [
  {
    id: "p1",
    name: "Warehouse Renovation",
    location: "Dallas, TX",
    trades: ["Painting", "Drywall", "Electrical"],
    status: "Active",
    updated: "2 hrs ago",
  },
  {
    id: "p2",
    name: "Office Build-Out",
    location: "Austin, TX",
    trades: ["Carpentry", "HVAC", "Flooring"],
    status: "Proposals",
    updated: "5 hrs ago",
  },
  {
    id: "p3",
    name: "Retail Store Remodel",
    location: "Houston, TX",
    trades: ["Framing", "Electrical", "Painting"],
    status: "Active",
    updated: "1 day ago",
  },
] as const;

export const messages = [
  {
    id: "m1",
    sender: "BuildCo Solutions",
    initials: "BS",
    tint: "bg-blue-100 text-blue-700",
    preview: "New proposal submitted for Warehouse Renovation",
    time: "12 min",
    unread: true,
  },
  {
    id: "m2",
    sender: "ProFinish Carpentry",
    initials: "PC",
    tint: "bg-orange-100 text-orange-700",
    preview: "Project discussion — can we confirm the timeline?",
    time: "1 hr",
    unread: true,
  },
  {
    id: "m3",
    sender: "Lone Star Electric",
    initials: "LE",
    tint: "bg-emerald-100 text-emerald-700",
    preview: "Availability next week for the rough-in",
    time: "3 hrs",
    unread: false,
  },
  {
    id: "m4",
    sender: "BuildCore",
    initials: "BC",
    tint: "bg-violet-100 text-violet-700",
    preview: "Thanks! We'll review everything and get back to you.",
    time: "1 day",
    unread: false,
  },
] as const;

export const savedContractors = [
  {
    id: "s1",
    name: "Texas Concrete Pros",
    trade: "Concrete",
    initials: "TC",
    tint: "bg-slate-200 text-slate-700",
    rating: 4.8,
  },
  {
    id: "s2",
    name: "HighPoint Roofing",
    trade: "Roofing",
    initials: "HR",
    tint: "bg-amber-100 text-amber-700",
    rating: 4.7,
  },
  {
    id: "s3",
    name: "Metro HVAC",
    trade: "HVAC",
    initials: "MH",
    tint: "bg-sky-100 text-sky-700",
    rating: 4.9,
  },
  {
    id: "s4",
    name: "Finish Line Interiors",
    trade: "Interiors",
    initials: "FI",
    tint: "bg-rose-100 text-rose-700",
    rating: 4.6,
  },
] as const;

export const recommendedContractors = [
  {
    id: "r1",
    name: "ProBuild Solutions",
    trade: "Concrete, Framing",
    initials: "PB",
    tint: "bg-navy text-white",
    rating: 4.8,
    reviews: 22,
  },
  {
    id: "r2",
    name: "Elite Electrical Services",
    trade: "Electrical, Lighting",
    initials: "EE",
    tint: "bg-blue-100 text-blue-700",
    rating: 4.7,
    reviews: 18,
  },
  {
    id: "r3",
    name: "Precision Painting Co.",
    trade: "Painting, Drywall",
    initials: "PP",
    tint: "bg-emerald-100 text-emerald-700",
    rating: 4.9,
    reviews: 31,
  },
] as const;
