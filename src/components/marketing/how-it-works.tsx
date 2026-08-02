import {
  FileSearch,
  MessagesSquare,
  UserRound,
  UsersRound,
} from "lucide-react";
import Image from "next/image";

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
      className="relative isolate overflow-hidden py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-white from-white via-slate-50/70 to-blue-50/60"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.9fr] lg:gap-12 lg:px-8">
        <Image
          src="/images/dashboard-preview.png"
          alt="The BuildLink dashboard showing active projects, messages, saved contractors, and recent project activity"
          width={1536}
          height={1024}
          className="w-full rounded-2xl border border-border/60 shadow-2xl shadow-navy/15"
        />

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            How It Works
          </p>
          <h2 className="reveal-on-scroll mt-2 text-balance text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            How BuildLink Works
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
            Whether you&apos;re hiring subcontractors or looking for your next
            project, BuildLink makes connecting simple.
          </p>

          <ol className="mt-9 space-y-6">
            {steps.map((step) => (
              <li
                key={step.number}
                className="reveal-on-scroll flex gap-4 rounded-2xl border border-transparent px-1 py-1"
              >
                <span className="flex size-7 shrink-0 items-center justify-center self-center rounded-full bg-primary text-xs font-bold text-white shadow-sm shadow-primary/25">
                  {step.number}
                </span>
                <span className="flex size-12 shrink-0 items-center justify-center self-center rounded-2xl bg-white text-foreground shadow-sm ring-1 ring-border/80">
                  <step.icon className="size-5.5" />
                </span>
                <div>
                  <h3 className="font-semibold text-slate-950">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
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
