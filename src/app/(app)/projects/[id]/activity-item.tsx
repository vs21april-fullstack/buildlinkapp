import {
  Bookmark,
  CheckCircle2,
  FileText,
  MessageSquare,
  Pencil,
  Upload,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

const tints = [
  "bg-emerald-50 text-emerald-600",
  "bg-blue-600 text-white",
  "bg-violet-50 text-violet-600",
  "bg-amber-50 text-amber-600",
];

function visual(actor: string, action: string, index: number) {
  let icon: LucideIcon = Pencil;
  if (action.includes("proposal")) icon = FileText;
  else if (action.includes("message")) icon = MessageSquare;
  else if (action.includes("file")) icon = Upload;
  else if (action.includes("saved")) icon = Bookmark;
  else if (action.includes("hired")) icon = CheckCircle2;
  else if (action.includes("shortlisted")) icon = Bookmark;
  const tint =
    actor === "You" ? "bg-slate-100 text-slate-600" : tints[index % tints.length];
  return { icon, tint };
}

export function ActivityItem({
  actor,
  action,
  time,
  index,
}: {
  actor: string;
  action: string;
  time: string;
  index: number;
}) {
  const { icon: Icon, tint } = visual(actor, action, index);
  return (
    <div className="flex gap-3">
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-full",
          tint,
        )}
      >
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-sm leading-snug">
          <span className="font-semibold">{actor}</span>{" "}
          <span className="text-muted-foreground">{action}</span>
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">{time}</p>
      </div>
    </div>
  );
}
