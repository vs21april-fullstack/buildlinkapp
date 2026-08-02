import { Logo } from "@/components/brand/logo";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-navy-deep">
      <span className="animate-pulse">
        <Logo variant="light" className="scale-125" />
      </span>
      <span
        aria-hidden="true"
        className="size-10 animate-spin rounded-full border-[3px] border-white/15 border-t-primary brightness-150 saturate-150"
      />
      <span className="sr-only">Loading BuildLink…</span>
    </div>
  );
}
