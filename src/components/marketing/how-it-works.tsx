import {
  Briefcase,
  CheckCircle2,
  FileText,
  MessageSquare,
  UserRound,
} from "lucide-react";

const steps = [
  {
    number: "1",
    icon: UserRound,
    title: "Create Your Profile",
    description:
      "Showcase your trade, experience, licenses, and service area in minutes.",
  },
  {
    number: "2",
    icon: FileText,
    title: "Post or Find Projects",
    description:
      "Contractors post projects; subcontractors browse work that matches their skills.",
  },
  {
    number: "3",
    icon: MessageSquare,
    title: "Connect with the Right Pros",
    description:
      "Message directly, share documents, and submit proposals — all in one place.",
  },
  {
    number: "4",
    icon: CheckCircle2,
    title: "Build Together",
    description:
      "Hire with confidence, manage the work, and grow long-term partnerships.",
  },
];

const previewStats = [
  { label: "Active Projects", value: "12", tint: "bg-blue-50 text-blue-600" },
  { label: "Proposals", value: "8", tint: "bg-orange-50 text-orange-600" },
  { label: "Ongoing Jobs", value: "5", tint: "bg-violet-50 text-violet-600" },
  { label: "Completed", value: "24", tint: "bg-emerald-50 text-emerald-600" },
];

function DashboardPreview() {
  return (
    <div className="reveal-on-scroll relative">
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/15 via-transparent to-brand-orange/15 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border bg-white shadow-2xl shadow-navy/10">
        <div className="flex">
          {/* Mini sidebar */}
          <div className="hidden w-36 shrink-0 flex-col gap-1 bg-navy p-3 sm:flex">
            <div className="mb-3 flex items-center gap-1.5 px-1">
              <span className="size-4 rounded bg-brand-orange" />
              <span className="text-[10px] font-bold tracking-wide text-white">
                CREWUP
              </span>
            </div>
            {["Dashboard", "Projects", "Find Contractors", "Messages", "Reviews"].map(
              (item, i) => (
                <span
                  key={item}
                  className={`rounded-md px-2 py-1.5 text-[10px] font-medium ${
                    i === 0
                      ? "bg-primary text-white"
                      : "text-white/60"
                  }`}
                >
                  {item}
                </span>
              ),
            )}
          </div>
          {/* Mini content */}
          <div className="flex-1 space-y-3 bg-slate-50 p-4">
            <div>
              <p className="text-xs font-semibold text-foreground">
                Welcome back, John!
              </p>
              <p className="text-[10px] text-muted-foreground">
                Here&apos;s what&apos;s happening with your projects.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {previewStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border bg-white p-2.5 shadow-sm"
                >
                  <span
                    className={`mb-1.5 flex size-6 items-center justify-center rounded-md text-[10px] font-bold ${stat.tint}`}
                  >
                    {stat.value}
                  </span>
                  <p className="text-[9px] font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="space-y-2 rounded-lg border bg-white p-3 shadow-sm">
              <p className="text-[10px] font-semibold">Recent Projects</p>
              {[
                ["Warehouse Renovation", "Dallas, TX"],
                ["Office Build-Out", "Austin, TX"],
                ["Retail Store Remodel", "Houston, TX"],
              ].map(([name, city]) => (
                <div key={name} className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded bg-accent text-primary">
                    <Briefcase className="size-2.5" />
                  </span>
                  <div className="flex-1">
                    <p className="text-[9px] font-medium leading-tight">{name}</p>
                    <p className="text-[8px] text-muted-foreground">{city}</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[8px] font-medium text-emerald-600">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <DashboardPreview />

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            How it works
          </p>
          <h2 className="reveal-on-scroll mt-2 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            How CrewUp Works
          </h2>
          <p className="mt-3 max-w-lg text-muted-foreground">
            Whether you&apos;re hiring crews or finding your next job, getting
            started takes minutes — not weeks.
          </p>

          <ol className="mt-10 space-y-7">
            {steps.map((step) => (
              <li key={step.number} className="reveal-on-scroll flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-md shadow-primary/30">
                  {step.number}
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
