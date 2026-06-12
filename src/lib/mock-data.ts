export const currentUser = {
  name: "John Contractor",
  firstName: "John",
  company: "ProBuild Solutions",
  role: "General Contractor",
  initials: "JC",
  email: "john.contractor@email.com",
  phone: "(512) 555-0198",
  location: "Dallas, TX",
  memberSince: "Jan 15, 2023",
};

/* ------------------------------------------------------------------ */
/* Dashboard                                                           */
/* ------------------------------------------------------------------ */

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
    id: "texas-concrete-pros",
    name: "Texas Concrete Pros",
    trade: "Concrete",
    initials: "TC",
    tint: "bg-slate-200 text-slate-700",
    rating: 4.8,
  },
  {
    id: "highpoint-roofing",
    name: "HighPoint Roofing",
    trade: "Roofing",
    initials: "HR",
    tint: "bg-amber-100 text-amber-700",
    rating: 4.7,
  },
  {
    id: "metro-hvac",
    name: "Metro HVAC",
    trade: "HVAC",
    initials: "MH",
    tint: "bg-sky-100 text-sky-700",
    rating: 4.9,
  },
  {
    id: "finish-line-interiors",
    name: "Finish Line Interiors",
    trade: "Interiors",
    initials: "FI",
    tint: "bg-rose-100 text-rose-700",
    rating: 4.6,
  },
] as const;

export const recommendedContractors = [
  {
    id: "probuild-solutions",
    name: "ProBuild Solutions",
    trade: "Concrete, Framing",
    initials: "PB",
    tint: "bg-navy text-white",
    rating: 4.8,
    reviews: 22,
  },
  {
    id: "elite-electrical",
    name: "Elite Electrical Services",
    trade: "Electrical, Lighting",
    initials: "EE",
    tint: "bg-blue-100 text-blue-700",
    rating: 4.7,
    reviews: 18,
  },
  {
    id: "precision-painting",
    name: "Precision Painting Co.",
    trade: "Painting, Drywall",
    initials: "PP",
    tint: "bg-emerald-100 text-emerald-700",
    rating: 4.9,
    reviews: 31,
  },
] as const;

/* ------------------------------------------------------------------ */
/* Contractors (marketplace)                                           */
/* ------------------------------------------------------------------ */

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
  licenses: { name: string; number: string }[];
  portfolio: { title: string; trade: string; location: string; image: string }[];
};

export const contractors: Contractor[] = [
  {
    id: "probuild-solutions",
    name: "ProBuild Solutions",
    initials: "PB",
    tint: "bg-navy text-white",
    trades: ["Concrete", "Framing"],
    location: "Dallas, TX",
    serviceArea: "Dallas, TX (+50 miles)",
    rating: 4.8,
    reviewCount: 22,
    yearsInBusiness: 16,
    licensed: true,
    insured: true,
    bonded: true,
    verified: true,
    availableNow: true,
    description:
      "ProBuild Solutions is a full-service concrete and framing contractor with over 15 years of experience in commercial and residential construction. We specialize in concrete flatwork, foundations, structural framing, and retaining walls. Our team is committed to quality, safety, and delivering projects on time and on budget.",
    services: [
      "Concrete Flatwork",
      "Foundations",
      "Structural Framing",
      "Slabs & Footings",
      "Retaining Walls",
    ],
    founded: 2008,
    teamSize: "15–20",
    projectsCompleted: "100+",
    phone: "(214) 555-0147",
    email: "info@probuildsolutions.com",
    website: "probuildsolutions.com",
    hours: "Mon–Fri, 7:00 AM – 6:00 PM CT",
    licenses: [
      { name: "Texas Contractor License", number: "#TX754876" },
      { name: "Liability Insurance", number: "#INS2247889" },
      { name: "Concrete Certification", number: "Active Policy" },
    ],
    portfolio: [
      {
        title: "Retail Center Foundation",
        trade: "Concrete",
        location: "Frisco, TX",
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop",
      },
      {
        title: "Apartment Framing",
        trade: "Framing",
        location: "Dallas, TX",
        image:
          "https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?w=800&auto=format&fit=crop",
      },
      {
        title: "Parking Lot Concrete",
        trade: "Concrete",
        location: "Plano, TX",
        image:
          "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
      {
        title: "Custom Home Framing",
        trade: "Framing",
        location: "McKinney, TX",
        image:
          "https://images.unsplash.com/photo-1448630360428-65456885c650?w=800&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "elite-electrical",
    name: "Elite Electrical Services",
    initials: "EE",
    tint: "bg-blue-100 text-blue-700",
    trades: ["Electrical", "Lighting"],
    location: "Austin, TX",
    serviceArea: "Austin, TX (+50 miles)",
    rating: 4.7,
    reviewCount: 18,
    yearsInBusiness: 12,
    licensed: true,
    insured: true,
    bonded: false,
    verified: true,
    availableNow: true,
    description:
      "Commercial and residential electrical services with a focus on quality and safety. From rough-in to finish-out, lighting design to panel upgrades, our licensed electricians deliver dependable work on every job.",
    services: [
      "Commercial Wiring",
      "Lighting Design",
      "Panel Upgrades",
      "Low Voltage",
      "Emergency Service",
    ],
    founded: 2012,
    teamSize: "10–15",
    projectsCompleted: "85+",
    phone: "(512) 555-0163",
    email: "hello@eliteelectrical.com",
    website: "eliteelectrical.com",
    hours: "Mon–Sat, 7:00 AM – 7:00 PM CT",
    licenses: [
      { name: "Texas Electrical License", number: "#TXE221504" },
      { name: "Liability Insurance", number: "#INS3318771" },
    ],
    portfolio: [
      {
        title: "Office Lighting Retrofit",
        trade: "Lighting",
        location: "Austin, TX",
        image:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&auto=format&fit=crop",
      },
      {
        title: "Warehouse Electrical",
        trade: "Electrical",
        location: "Round Rock, TX",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "precision-painting",
    name: "Precision Painting Co.",
    initials: "PP",
    tint: "bg-emerald-100 text-emerald-700",
    trades: ["Painting", "Drywall"],
    location: "Houston, TX",
    serviceArea: "Houston, TX (+40 miles)",
    rating: 4.9,
    reviewCount: 31,
    yearsInBusiness: 9,
    licensed: true,
    insured: true,
    bonded: true,
    verified: true,
    availableNow: false,
    description:
      "Professional painting and drywall services for projects of all sizes. Interior, exterior, commercial, and industrial coatings with meticulous prep and clean finishes.",
    services: [
      "Interior Painting",
      "Exterior Painting",
      "Drywall Installation",
      "Texture & Finishes",
      "Industrial Coatings",
    ],
    founded: 2015,
    teamSize: "8–12",
    projectsCompleted: "120+",
    phone: "(713) 555-0192",
    email: "team@precisionpainting.co",
    website: "precisionpainting.co",
    hours: "Mon–Fri, 8:00 AM – 6:00 PM CT",
    licenses: [
      { name: "Business License", number: "#HOU88321" },
      { name: "Liability Insurance", number: "#INS9912034" },
    ],
    portfolio: [
      {
        title: "Hotel Repaint",
        trade: "Painting",
        location: "Houston, TX",
        image:
          "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=800&auto=format&fit=crop",
      },
      {
        title: "Office Drywall & Finish",
        trade: "Drywall",
        location: "Katy, TX",
        image:
          "https://images.unsplash.com/photo-1460574283810-2aab119d8511?w=800&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "texas-concrete-pros",
    name: "Texas Concrete Pros",
    initials: "TC",
    tint: "bg-slate-200 text-slate-700",
    trades: ["Concrete"],
    location: "Fort Worth, TX",
    serviceArea: "Fort Worth, TX (+60 miles)",
    rating: 4.8,
    reviewCount: 14,
    yearsInBusiness: 20,
    licensed: true,
    insured: true,
    bonded: false,
    verified: false,
    availableNow: true,
    description:
      "Flatwork, foundations, and decorative concrete for commercial and residential builds across DFW.",
    services: ["Flatwork", "Foundations", "Decorative Concrete", "Repair"],
    founded: 2004,
    teamSize: "5–10",
    projectsCompleted: "200+",
    phone: "(817) 555-0121",
    email: "office@texasconcretepros.com",
    website: "texasconcretepros.com",
    hours: "Mon–Fri, 7:00 AM – 5:00 PM CT",
    licenses: [{ name: "Liability Insurance", number: "#INS5520198" }],
    portfolio: [
      {
        title: "Distribution Center Slab",
        trade: "Concrete",
        location: "Fort Worth, TX",
        image:
          "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "highpoint-roofing",
    name: "HighPoint Roofing",
    initials: "HR",
    tint: "bg-amber-100 text-amber-700",
    trades: ["Roofing"],
    location: "Dallas, TX",
    serviceArea: "Dallas, TX (+45 miles)",
    rating: 4.7,
    reviewCount: 26,
    yearsInBusiness: 11,
    licensed: true,
    insured: true,
    bonded: true,
    verified: true,
    availableNow: false,
    description:
      "Commercial TPO, metal, and shingle roofing systems. Inspections, replacement, and storm restoration.",
    services: ["TPO Systems", "Metal Roofing", "Shingle Replacement", "Repairs"],
    founded: 2013,
    teamSize: "12–18",
    projectsCompleted: "150+",
    phone: "(214) 555-0177",
    email: "quotes@highpointroofing.com",
    website: "highpointroofing.com",
    hours: "Mon–Sat, 7:00 AM – 6:00 PM CT",
    licenses: [
      { name: "Roofing Contractor License", number: "#TXR40921" },
      { name: "Liability Insurance", number: "#INS7745510" },
    ],
    portfolio: [
      {
        title: "Retail Plaza Re-Roof",
        trade: "Roofing",
        location: "Garland, TX",
        image:
          "https://images.pexels.com/photos/8853502/pexels-photo-8853502.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
    ],
  },
  {
    id: "metro-hvac",
    name: "Metro HVAC",
    initials: "MH",
    tint: "bg-sky-100 text-sky-700",
    trades: ["HVAC"],
    location: "Austin, TX",
    serviceArea: "Austin, TX (+35 miles)",
    rating: 4.9,
    reviewCount: 19,
    yearsInBusiness: 8,
    licensed: true,
    insured: true,
    bonded: false,
    verified: true,
    availableNow: true,
    description:
      "Commercial HVAC installation, retrofit, and service. Design-build mechanical for offices, retail, and light industrial.",
    services: ["Installation", "Retrofit", "Service Contracts", "Controls"],
    founded: 2016,
    teamSize: "6–10",
    projectsCompleted: "90+",
    phone: "(512) 555-0140",
    email: "service@metrohvac.com",
    website: "metrohvac.com",
    hours: "Mon–Fri, 7:00 AM – 6:00 PM CT",
    licenses: [
      { name: "TACLA License", number: "#TACLA45112" },
      { name: "Liability Insurance", number: "#INS6630917" },
    ],
    portfolio: [
      {
        title: "Office RTU Replacement",
        trade: "HVAC",
        location: "Austin, TX",
        image:
          "https://images.pexels.com/photos/2760241/pexels-photo-2760241.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
    ],
  },
  {
    id: "lone-star-electric",
    name: "Lone Star Electric",
    initials: "LE",
    tint: "bg-emerald-100 text-emerald-700",
    trades: ["Electrical"],
    location: "San Antonio, TX",
    serviceArea: "San Antonio, TX (+50 miles)",
    rating: 4.6,
    reviewCount: 11,
    yearsInBusiness: 6,
    licensed: true,
    insured: false,
    bonded: false,
    verified: false,
    availableNow: true,
    description:
      "Residential and light commercial electrical work — service upgrades, remodels, and new construction rough-in.",
    services: ["Rough-In", "Service Upgrades", "Remodels", "Troubleshooting"],
    founded: 2018,
    teamSize: "3–5",
    projectsCompleted: "60+",
    phone: "(210) 555-0188",
    email: "info@lonestarelectric.com",
    website: "lonestarelectric.com",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM CT",
    licenses: [{ name: "Texas Electrical License", number: "#TXE99021" }],
    portfolio: [
      {
        title: "Townhome Rough-In",
        trade: "Electrical",
        location: "San Antonio, TX",
        image:
          "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop",
      },
    ],
  },
];

export const allTrades = [
  "Concrete",
  "Drywall",
  "Electrical",
  "Framing",
  "HVAC",
  "Lighting",
  "Painting",
  "Roofing",
] as const;

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type Project = {
  id: string;
  name: string;
  location: string;
  type: "Commercial" | "Residential" | "Industrial";
  budget: string;
  timeline: string;
  trades: string[];
  status: "Active" | "Proposals" | "Under Review" | "Completed";
  statusStep: number; // 1 Posted, 2 Proposals, 3 Under Review, 4 Hired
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

export const projects: Project[] = [
  {
    id: "office-building-build-out",
    name: "Office Building Build-Out",
    location: "Austin, TX",
    type: "Commercial",
    budget: "$250,000 – $500,000",
    timeline: "Apr 15, 2026 – Jul 30, 2026",
    trades: ["Drywall", "Electrical", "HVAC"],
    status: "Proposals",
    statusStep: 2,
    proposals: 8,
    visibility: "Public",
    posted: "Apr 10, 2026",
    updated: "2 hrs ago",
    description:
      "We are looking for experienced subcontractors for an office build-out project. The project includes framing, drywall, electrical, HVAC, and finishes. Please include your availability, relevant experience, and any questions in your proposal.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop",
    files: [
      { name: "Plans_OfficeBuildout.pdf", type: "PDF", size: "4.2 MB" },
      { name: "Floor_Plan.dwg", type: "DWG", size: "8.7 MB" },
      { name: "Scope_of_Work.xlsx", type: "XLSX", size: "240 KB" },
      { name: "Specs_Finishes.pdf", type: "PDF", size: "1.9 MB" },
      { name: "Project_Notes.docx", type: "DOCX", size: "85 KB" },
    ],
    progress: { percent: 25, completed: 1, inProgress: 3, pending: 5, overdue: 1 },
    proposalsSummary: { total: 8, shortlisted: 2, declined: 1, pending: 5 },
    activity: [
      { actor: "ProBuild Solutions", action: "submitted a proposal", time: "2 hrs ago" },
      { actor: "Elite Electrical Services", action: "submitted a proposal", time: "Yesterday" },
      { actor: "You", action: "updated the project details", time: "2 days ago" },
      { actor: "Metro HVAC", action: "saved this project", time: "3 days ago" },
    ],
  },
  {
    id: "warehouse-renovation",
    name: "Warehouse Renovation",
    location: "Dallas, TX",
    type: "Industrial",
    budget: "$100,000 – $250,000",
    timeline: "May 1, 2026 – Aug 15, 2026",
    trades: ["Painting", "Drywall", "Electrical"],
    status: "Active",
    statusStep: 4,
    proposals: 12,
    visibility: "Public",
    posted: "Mar 28, 2026",
    updated: "2 hrs ago",
    description:
      "Full interior renovation of a 40,000 sq ft warehouse including lighting upgrades, paint, and office area drywall.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&auto=format&fit=crop",
    files: [
      { name: "Warehouse_Scope.pdf", type: "PDF", size: "2.1 MB" },
      { name: "Lighting_Plan.dwg", type: "DWG", size: "6.3 MB" },
    ],
    progress: { percent: 45, completed: 4, inProgress: 3, pending: 3, overdue: 0 },
    proposalsSummary: { total: 12, shortlisted: 3, declined: 4, pending: 5 },
    activity: [
      { actor: "Precision Painting Co.", action: "uploaded a file", time: "2 hrs ago" },
      { actor: "You", action: "hired Precision Painting Co.", time: "1 week ago" },
    ],
  },
  {
    id: "retail-store-remodel",
    name: "Retail Store Remodel",
    location: "Houston, TX",
    type: "Commercial",
    budget: "$50,000 – $100,000",
    timeline: "Jun 1, 2026 – Jul 15, 2026",
    trades: ["Framing", "Electrical", "Painting"],
    status: "Active",
    statusStep: 4,
    proposals: 6,
    visibility: "Public",
    posted: "Apr 2, 2026",
    updated: "1 day ago",
    description:
      "Storefront remodel with new partition walls, updated lighting, and a full repaint ahead of a fall opening.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop",
    files: [{ name: "Remodel_Plans.pdf", type: "PDF", size: "3.4 MB" }],
    progress: { percent: 60, completed: 6, inProgress: 2, pending: 2, overdue: 0 },
    proposalsSummary: { total: 6, shortlisted: 1, declined: 2, pending: 3 },
    activity: [
      { actor: "Lone Star Electric", action: "sent you a message", time: "1 day ago" },
    ],
  },
  {
    id: "custom-home-construction",
    name: "Custom Home Construction",
    location: "Plano, TX",
    type: "Residential",
    budget: "$500,000 – $1,000,000",
    timeline: "Aug 1, 2026 – Mar 30, 2027",
    trades: ["Concrete", "Framing", "Roofing", "HVAC"],
    status: "Under Review",
    statusStep: 3,
    proposals: 9,
    visibility: "Private",
    posted: "Apr 18, 2026",
    updated: "3 days ago",
    description:
      "New 4,200 sq ft custom home. Seeking foundation, framing, roofing, and mechanical subs. Plans attached.",
    image:
      "https://images.unsplash.com/photo-1448630360428-65456885c650?w=1200&auto=format&fit=crop",
    files: [
      { name: "Home_Plans.pdf", type: "PDF", size: "9.8 MB" },
      { name: "Site_Survey.pdf", type: "PDF", size: "1.2 MB" },
    ],
    progress: { percent: 10, completed: 0, inProgress: 2, pending: 8, overdue: 0 },
    proposalsSummary: { total: 9, shortlisted: 4, declined: 2, pending: 3 },
    activity: [
      { actor: "You", action: "shortlisted ProBuild Solutions", time: "3 days ago" },
    ],
  },
];

export const recentProjects = projects.slice(0, 3).map((p) => ({
  id: p.id,
  name: p.name,
  location: p.location,
  trades: p.trades,
  status: p.status === "Proposals" ? "Proposals" : "Active",
  updated: p.updated,
}));

export const budgetRanges = [
  "Under $50,000",
  "$50,000 – $100,000",
  "$100,000 – $250,000",
  "$250,000 – $500,000",
  "$500,000 – $1,000,000",
  "Over $1,000,000",
] as const;

/* ------------------------------------------------------------------ */
/* Conversations                                                       */
/* ------------------------------------------------------------------ */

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

export const conversations: Conversation[] = [
  {
    id: "c1",
    contractorId: "probuild-solutions",
    name: "ProBuild Solutions",
    initials: "PB",
    tint: "bg-navy text-white",
    lastMessage: "Perfect. We'll review everything and get back to you by Monday.",
    time: "12:45 PM",
    unread: 2,
    online: true,
    thread: [
      {
        id: "t1",
        from: "them",
        text: "Hi John, thanks for reaching out about the Office Building Build-Out project. We're very interested.",
        time: "11:02 AM",
      },
      {
        id: "t2",
        from: "me",
        text: "Great to hear! I've attached the project documents and scope of work. Please let me know if you have questions.",
        time: "11:15 AM",
        attachment: { name: "Office_BuildOut_Scope.pdf", size: "1.8 MB" },
      },
      {
        id: "t3",
        from: "them",
        text: "Thanks for the details! We'd love to submit a proposal for this project. Can you confirm the timeline?",
        time: "11:48 AM",
      },
      {
        id: "t4",
        from: "me",
        text: "Yes, the project runs from May 15 to July 30. Please let me know if you need anything else.",
        time: "12:10 PM",
        reactions: ["👍", "🎉"],
      },
      {
        id: "t5",
        from: "them",
        text: "Perfect. We'll review everything and get back to you by Monday.",
        time: "12:45 PM",
      },
    ],
  },
  {
    id: "c2",
    contractorId: "elite-electrical",
    name: "Elite Electrical Services",
    initials: "EE",
    tint: "bg-blue-100 text-blue-700",
    lastMessage: "Do you have the architectural drawings available?",
    time: "Yesterday",
    unread: 0,
    online: false,
    thread: [
      {
        id: "t1",
        from: "them",
        text: "Hi John — we saw your Office Building Build-Out posting. Looks like a great fit for our team.",
        time: "Yesterday",
      },
      {
        id: "t2",
        from: "them",
        text: "Do you have the architectural drawings available?",
        time: "Yesterday",
      },
    ],
  },
  {
    id: "c3",
    contractorId: "precision-painting",
    name: "Precision Painting Co.",
    initials: "PP",
    tint: "bg-emerald-100 text-emerald-700",
    lastMessage: "We can start the warehouse repaint on the 12th.",
    time: "Tuesday",
    unread: 0,
    online: true,
    thread: [
      {
        id: "t1",
        from: "them",
        text: "We can start the warehouse repaint on the 12th.",
        time: "Tuesday",
      },
    ],
  },
  {
    id: "c4",
    contractorId: "lone-star-electric",
    name: "Lone Star Electric",
    initials: "LE",
    tint: "bg-emerald-100 text-emerald-700",
    lastMessage: "We're available next week for the rough-in.",
    time: "Monday",
    unread: 0,
    online: false,
    thread: [
      {
        id: "t1",
        from: "them",
        text: "We're available next week for the rough-in.",
        time: "Monday",
      },
    ],
  },
  {
    id: "c5",
    contractorId: "metro-hvac",
    name: "Metro HVAC",
    initials: "MH",
    tint: "bg-sky-100 text-sky-700",
    lastMessage: "Happy to help. Looking forward to working together!",
    time: "May 2",
    unread: 0,
    online: false,
    thread: [
      {
        id: "t1",
        from: "them",
        text: "Happy to help. Looking forward to working together!",
        time: "May 2",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Reviews                                                             */
/* ------------------------------------------------------------------ */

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

export const reviews: Review[] = [
  {
    id: "rv1",
    author: "John D.",
    initials: "JD",
    tint: "bg-blue-100 text-blue-700",
    rating: 5.0,
    date: "2 weeks ago",
    text: "Excellent work and communication. Project completed on time and within budget. The crew was professional and the site was kept clean throughout.",
    project: "Office Building Build-Out",
    hasPhotos: true,
    ratings: { quality: 5, timeliness: 5, communication: 5, value: 5 },
  },
  {
    id: "rv2",
    author: "Sarah M.",
    initials: "SM",
    tint: "bg-violet-100 text-violet-700",
    rating: 4.8,
    date: "1 month ago",
    text: "Great team to work with. Highly recommend ProBuild Solutions — responsive, detail-oriented, and flexible when the schedule shifted.",
    project: "Warehouse Renovation",
    hasPhotos: true,
    ratings: { quality: 5, timeliness: 4, communication: 5, value: 5 },
  },
  {
    id: "rv3",
    author: "Mike R.",
    initials: "MR",
    tint: "bg-emerald-100 text-emerald-700",
    rating: 4.5,
    date: "2 months ago",
    text: "Professional, reliable, and high quality work. Would hire again for our next concrete project.",
    project: "Parking Lot Concrete",
    hasPhotos: false,
    ratings: { quality: 5, timeliness: 4, communication: 4, value: 5 },
  },
  {
    id: "rv4",
    author: "Lisa T.",
    initials: "LT",
    tint: "bg-amber-100 text-amber-700",
    rating: 5.0,
    date: "3 months ago",
    text: "Outstanding foundation work on a tight timeline. Inspections passed first time. Communication was clear from estimate to final walkthrough.",
    project: "Retail Center Foundation",
    hasPhotos: true,
    ratings: { quality: 5, timeliness: 5, communication: 5, value: 4 },
  },
  {
    id: "rv5",
    author: "Carlos G.",
    initials: "CG",
    tint: "bg-rose-100 text-rose-700",
    rating: 3.0,
    date: "4 months ago",
    text: "Work quality was good but the start date slipped twice. Final result met expectations.",
    project: "Custom Home Framing",
    hasPhotos: false,
    ratings: { quality: 4, timeliness: 2, communication: 3, value: 3 },
  },
];

export const reviewStats = {
  average: 4.8,
  total: 32,
  positive: 30,
  neutral: 1,
  negative: 1,
  breakdown: [
    { stars: 5, count: 20 },
    { stars: 4, count: 10 },
    { stars: 3, count: 1 },
    { stars: 2, count: 0 },
    { stars: 1, count: 1 },
  ],
  mostMentioned: [
    { topic: "Quality", count: 18 },
    { topic: "Communication", count: 18 },
    { topic: "Timeliness", count: 16 },
    { topic: "Value", count: 12 },
  ],
};

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const myProfile = {
  company: "ProBuild Solutions",
  verified: true,
  trades: ["Concrete", "Framing"],
  location: "Dallas, TX",
  phone: "(214) 555-0147",
  website: "probuildsolutions.com",
  memberSince: "Jan 15, 2023",
  completeness: 85,
  about:
    "ProBuild Solutions is a full-service concrete and framing contractor with over 15 years of experience in commercial and residential construction. We specialize in concrete flatwork, foundations, structural framing, and retaining walls. Our team is committed to quality, safety, and delivering projects on time and on budget.",
  services: [
    "Concrete Flatwork",
    "Foundations",
    "Structural Framing",
    "Slabs & Footings",
    "Retaining Walls",
  ],
  statistics: [
    { label: "Profile Views", value: "342" },
    { label: "Project Proposals", value: "18" },
    { label: "Active Projects", value: "5" },
    { label: "Completed Projects", value: "42" },
    { label: "Average Rating", value: "4.8" },
  ],
};

/* ------------------------------------------------------------------ */
/* Saved                                                               */
/* ------------------------------------------------------------------ */

export const savedProjects = [
  {
    id: "office-building-build-out",
    name: "Office Building Build-Out",
    location: "Austin, TX",
    type: "Commercial",
    budget: "$250,000 – $500,000",
    posted: "Apr 8, 2026",
    saved: "Apr 10, 2026",
    trades: ["Drywall", "Electrical", "HVAC"],
  },
  {
    id: "retail-store-remodel",
    name: "Retail Center Renovation",
    location: "Plano, TX",
    type: "Commercial",
    budget: "$100,000 – $250,000",
    posted: "Apr 6, 2026",
    saved: "Apr 9, 2026",
    trades: ["Framing", "Painting", "Flooring"],
  },
  {
    id: "warehouse-renovation",
    name: "Warehouse Construction",
    location: "Austin, TX",
    type: "Industrial",
    budget: "$500,000 – $1,000,000",
    posted: "Apr 1, 2026",
    saved: "Apr 5, 2026",
    trades: ["Concrete", "Electrical"],
  },
];

export const savedSearches = [
  { id: "ss1", query: "Commercial projects in Austin, TX", newMatches: 12 },
  { id: "ss2", query: "Electrical contractors in Dallas, TX", newMatches: 4 },
  { id: "ss3", query: "Renovation projects under $250k", newMatches: 7 },
];

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */

export const notificationCategories = [
  {
    key: "projects",
    label: "Project updates",
    description: "New activity, status changes, and updates to projects you're following",
    email: true,
    inApp: true,
    push: true,
  },
  {
    key: "messages",
    label: "Messages",
    description: "New messages from contractors and subcontractors",
    email: true,
    inApp: true,
    push: true,
  },
  {
    key: "proposals",
    label: "Proposals & bids",
    description: "New proposals, bids, and proposal activity",
    email: true,
    inApp: true,
    push: false,
  },
  {
    key: "reviews",
    label: "Reviews & ratings",
    description: "New reviews, replies, and rating updates",
    email: false,
    inApp: true,
    push: false,
  },
  {
    key: "security",
    label: "Account & security",
    description: "Security alerts, password changes, and account notifications",
    email: true,
    inApp: true,
    push: true,
  },
  {
    key: "marketing",
    label: "Marketing & tips",
    description: "Product updates, tips, and promotional emails",
    email: false,
    inApp: false,
    push: false,
  },
];

export const activeSessions = [
  {
    device: "Windows · Chrome",
    location: "Dallas, TX · 192.168.1.24",
    lastActive: "Current session",
    current: true,
  },
  {
    device: "iPhone 14 Pro · CrewUp App",
    location: "Dallas, TX · 10.0.0.8",
    lastActive: "2 hours ago",
    current: false,
  },
  {
    device: "MacBook Pro · Safari",
    location: "Austin, TX · 172.16.4.91",
    lastActive: "Apr 10, 2026",
    current: false,
  },
];

export const paymentMethods = [
  { brand: "Visa", last4: "4242", expires: "12/26", isDefault: true },
  { brand: "Mastercard", last4: "8835", expires: "08/25", isDefault: false },
];

export const billingHistory = [
  { date: "Apr 15, 2026", description: "Pro Plan — Monthly Subscription", amount: "$49.00", status: "Paid" },
  { date: "Mar 15, 2026", description: "Pro Plan — Monthly Subscription", amount: "$49.00", status: "Paid" },
  { date: "Feb 15, 2026", description: "Pro Plan — Monthly Subscription", amount: "$49.00", status: "Paid" },
  { date: "Jan 15, 2026", description: "Pro Plan — Monthly Subscription", amount: "$49.00", status: "Paid" },
];

export const planUsage = [
  { label: "Active Projects", used: 12, limit: "Unlimited", percent: 35 },
  { label: "Team Members", used: 3, limit: "5", percent: 60 },
  { label: "Storage", used: 2.4, limit: "10 GB", percent: 24 },
];

export const teamMembers = [
  {
    name: "John Contractor",
    email: "john.contractor@email.com",
    initials: "JC",
    tint: "bg-primary text-white",
    role: "Owner",
    roleTint: "bg-navy text-white",
    status: "Active",
    projects: 18,
    joined: "Jan 15, 2023",
  },
  {
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    initials: "SJ",
    tint: "bg-violet-100 text-violet-700",
    role: "Admin",
    roleTint: "bg-violet-100 text-violet-700",
    status: "Active",
    projects: 12,
    joined: "Mar 2, 2023",
  },
  {
    name: "Mike Rodriguez",
    email: "mike.rodriguez@email.com",
    initials: "MR",
    tint: "bg-blue-100 text-blue-700",
    role: "Project Manager",
    roleTint: "bg-blue-100 text-blue-700",
    status: "Active",
    projects: 9,
    joined: "Jun 18, 2023",
  },
  {
    name: "David Chen",
    email: "david.chen@email.com",
    initials: "DC",
    tint: "bg-emerald-100 text-emerald-700",
    role: "Estimator",
    roleTint: "bg-emerald-100 text-emerald-700",
    status: "Pending",
    projects: 0,
    joined: "Apr 8, 2026",
  },
  {
    name: "Daniel Wilson",
    email: "daniel.wilson@email.com",
    initials: "DW",
    tint: "bg-slate-200 text-slate-700",
    role: "Viewer",
    roleTint: "bg-slate-100 text-slate-600",
    status: "Inactive",
    projects: 2,
    joined: "Sep 30, 2023",
  },
];
