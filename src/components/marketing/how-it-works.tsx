import Image from "next/image";
import { FileSearch, MessagesSquare, UserRound, UsersRound } from "lucide-react";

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
        <div className="reveal-on-scroll">
          <Image
            src="/images/dashboard-preview.jpg"
            alt="The CrewUp dashboard showing active projects, messages, saved contractors, and recent project activity"
            width={1536}
            height={1024}
            className="w-full rounded-2xl border border-border/60 shadow-2xl shadow-navy/15"
          />
        </div>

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
