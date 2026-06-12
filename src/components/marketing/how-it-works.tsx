import Image from "next/image";
import {
  Bell,
  Bookmark,
  ChevronsLeft,
  ClipboardList,
  FileSearch,
  LayoutDashboard,
  MessageSquare,
  MessagesSquare,
  Settings,
  UserRound,
  Users,
  UsersRound,
} from "lucide-react";

const steps = [
  {
    number: "1",
    icon: UserRound,
    title: "Create Your Profile",
    description:
      "Sign up as a contractor or subcontractor and showcase your trade, experience, licenses, insurance, and past work.",
  },
  {
    number: "2",
    icon: FileSearch,
    title: "Post or Search Projects",
    description:
      "Post upcoming jobs or browse opportunities that match your skills and service area.",
  },
  {
    number: "3",
    icon: MessagesSquare,
    title: "Connect With the Right Pros",
    description:
      "Message, compare, and build trusted working relationships with qualified professionals.",
  },
  {
    number: "4",
    icon: UsersRound,
    title: "Build Better Together",
    description:
      "Stay connected, fill labor gaps, win more work, and grow stronger project networks.",
  },
];

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: ClipboardList, label: "Projects" },
  { icon: MessageSquare, label: "Messages" },
  { icon: Users, label: "Contractors" },
  { icon: Bookmark, label: "Saved" },
  { icon: UserRound, label: "Profile" },
  { icon: Settings, label: "Settings" },
];

const dashboardStats = [
  { value: "12", label: "Active Projects" },
  { value: "28", label: "Messages" },
  { value: "15", label: "Saved Contractors" },
  { value: "4", label: "Project Invites" },
];

const recentProjects = [
  {
    name: "Downtown Office Build",
    trades: "Plumbing, HVAC, Electrical",
    location: "Denver, CO",
    bids: "5",
    due: "May 24, 2024",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=120&auto=format&fit=crop",
  },
  {
    name: "Warehouse Renovation",
    trades: "Concrete, Framing",
    location: "Phoenix, AZ",
    bids: "7",
    due: "May 30, 2024",
    image:
      "https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?w=120&auto=format&fit=crop",
  },
  {
    name: "Retail Buildout",
    trades: "Drywall, Painting, Flooring",
    location: "Austin, TX",
    bids: "4",
    due: "Jun 03, 2024",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=120&auto=format&fit=crop",
  },
];

function DashboardPreview() {
  return (
    <div className="reveal-on-scroll relative">
      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-white shadow-2xl shadow-navy/10">
        <div className="flex">
          {/* Sidebar */}
          <div className="hidden w-40 shrink-0 flex-col border-r border-border/60 p-3 sm:flex">
            <ChevronsLeft className="mb-4 ml-2 size-4 text-muted-foreground" />
            <div className="flex flex-col gap-1">
              {sidebarItems.map((item) => (
                <span
                  key={item.label}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[11px] font-medium ${
                    item.active
                      ? "bg-primary text-white shadow-sm shadow-primary/30"
                      : "text-slate-600"
                  }`}
                >
                  <item.icon className="size-3.5" />
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1 p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-border/60 pb-4">
              <p className="text-sm font-bold text-foreground sm:text-base">
                Welcome back, <span className="font-normal">John!</span>
              </p>
              <div className="flex items-center gap-3">
                <Bell className="size-4 text-muted-foreground" />
                <Image
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&auto=format&fit=crop"
                  alt="John's profile avatar"
                  width={32}
                  height={32}
                  className="size-8 rounded-full object-cover"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {dashboardStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-border/60 bg-white p-3 shadow-sm"
                >
                  <p className="text-xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-border/60 shadow-sm">
              <div className="flex items-center justify-between border-b border-border/60 px-3.5 py-2.5">
                <p className="text-xs font-semibold">Recent Projects</p>
                <span className="text-[10px] font-medium text-primary">
                  View all
                </span>
              </div>
              <div className="divide-y divide-border/60">
                {recentProjects.map((project) => (
                  <div
                    key={project.name}
                    className="flex items-center gap-3 px-3.5 py-3"
                  >
                    <Image
                      src={project.image}
                      alt={project.name}
                      width={40}
                      height={40}
                      className="size-10 shrink-0 rounded-md object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold leading-tight">
                        {project.name}
                      </p>
                      <p className="truncate text-[9px] text-muted-foreground">
                        {project.trades}
                      </p>
                    </div>
                    <div className="hidden w-16 shrink-0 md:block">
                      <p className="text-[8px] text-muted-foreground">
                        Location
                      </p>
                      <p className="text-[9px] font-medium">
                        {project.location}
                      </p>
                    </div>
                    <div className="hidden w-8 shrink-0 sm:block">
                      <p className="text-[8px] text-muted-foreground">Bids</p>
                      <p className="text-[9px] font-medium">{project.bids}</p>
                    </div>
                    <div className="w-16 shrink-0">
                      <p className="text-[8px] text-muted-foreground">
                        Due Date
                      </p>
                      <p className="text-[9px] font-medium">{project.due}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-blue-50/60"
      />
      {/* Faint blueprint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-blue-100) 1px, transparent 1px), linear-gradient(to bottom, var(--color-blue-100) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black, transparent)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <DashboardPreview />

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-primary">
            How It Works
          </p>
          <h2 className="reveal-on-scroll mt-2 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            How CrewUp Works
          </h2>
          <p className="mt-3 max-w-lg text-muted-foreground">
            Whether you&apos;re hiring subcontractors or looking for your next
            project, CrewUp makes connecting simple.
          </p>

          <ol className="mt-10 space-y-8">
            {steps.map((step) => (
              <li key={step.number} className="reveal-on-scroll flex gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center self-center rounded-full bg-primary text-xs font-bold text-white">
                  {step.number}
                </span>
                <span className="flex size-12 shrink-0 items-center justify-center self-center rounded-full bg-muted text-foreground">
                  <step.icon className="size-5.5" />
                </span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
