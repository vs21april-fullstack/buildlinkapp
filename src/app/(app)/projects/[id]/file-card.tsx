import {
  Download,
  DraftingCompass,
  File,
  FileSpreadsheet,
  FileText,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const fileStyles: Record<string, { icon: LucideIcon; tint: string }> = {
  PDF: { icon: FileText, tint: "bg-rose-50 text-rose-600" },
  DWG: { icon: DraftingCompass, tint: "bg-blue-50 text-blue-600" },
  XLSX: { icon: FileSpreadsheet, tint: "bg-emerald-50 text-emerald-600" },
  DOCX: { icon: FileText, tint: "bg-sky-50 text-sky-600" },
};

export function FileCard({
  name,
  type,
  size,
  uploaded,
}: {
  name: string;
  type: string;
  size: string;
  uploaded: string;
}) {
  const style = fileStyles[type] ?? {
    icon: File,
    tint: "bg-muted text-muted-foreground",
  };
  return (
    <div className="group relative rounded-xl border p-4 transition-all hover:border-primary/40 hover:shadow-sm">
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "flex size-10 items-center justify-center rounded-lg",
            style.tint,
          )}
        >
          <style.icon className="size-5" />
        </span>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Download ${name}`}
          className="-mr-1.5 -mt-1.5 text-muted-foreground opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100"
        >
          <Download className="size-4" />
        </Button>
      </div>
      <p className="mt-3 truncate text-sm font-medium" title={name}>
        {name}
      </p>
      <p className="mt-0.5 text-xs text-muted-foreground">
        {size} · {type}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">Uploaded {uploaded}</p>
    </div>
  );
}
