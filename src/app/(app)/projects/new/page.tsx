"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  CloudUpload,
  FileText,
  HelpCircle,
  Loader2,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { publishProject, uploadProjectFile } from "@/lib/actions";
import type { PublishProjectInput } from "@/lib/actions";
import { allTrades, budgetRanges } from "@/lib/config";
import { cn } from "@/lib/utils";

const projectSchema = z.object({
  name: z.string().min(3, "Enter a project name"),
  type: z.enum(["Commercial", "Residential", "Industrial"]),
  location: z.string().min(2, "Enter a project location"),
  startDate: z.string().min(1, "Select a start date"),
  endDate: z.string().min(1, "Select an end date"),
  budget: z.string().min(1, "Select a budget range"),
  trades: z.array(z.string()).min(1, "Add at least one trade"),
  description: z
    .string()
    .min(30, "Describe your project in at least 30 characters")
    .max(1000, "Maximum 1000 characters"),
});

type ProjectValues = z.infer<typeof projectSchema>;

const steps = [
  {
    number: 1,
    title: "Project Details",
    description: "Tell us the basics about your project.",
  },
  {
    number: 2,
    title: "Scope & Budget",
    description: "Add scope of work and budget details.",
  },
  {
    number: 3,
    title: "Review & Publish",
    description: "Review your project and publish.",
  },
];

const stepFields: Record<number, (keyof ProjectValues)[]> = {
  1: ["name", "type", "location", "startDate", "endDate"],
  2: ["budget", "trades", "description"],
};

const DESCRIPTION_LIMIT = 1000;

type UploadedFile = { name: string; size: string; file: File };

function formatBytes(bytes: number) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function formatDate(value: string) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function RequiredMark() {
  return <span className="text-destructive">*</span>;
}

export default function NewProjectPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [published, setPublished] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [dragging, setDragging] = useState(false);
  const [tradeSelectOpen, setTradeSelectOpen] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<ProjectValues>({
    resolver: zodResolver(projectSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      type: "Commercial",
      location: "",
      startDate: "",
      endDate: "",
      budget: "",
      trades: [],
      description: "",
    },
  });

  const values = watch();
  const timelineError = errors.startDate?.message ?? errors.endDate?.message;

  const nextStep = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((s) => Math.min(s + 1, 3));
  };

  const addTrade = (trade: string) => {
    if (!values.trades.includes(trade)) {
      setValue("trades", [...values.trades, trade], { shouldValidate: true });
    }
  };

  const removeTrade = (trade: string) => {
    setValue(
      "trades",
      values.trades.filter((t) => t !== trade),
      { shouldValidate: true },
    );
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list).map((file) => ({
      name: file.name,
      size: formatBytes(file.size),
      file,
    }));
    setFiles((current) => [
      ...current,
      ...incoming.filter((f) => !current.some((c) => c.name === f.name)),
    ]);
  };

  const onSubmit = async (data: ProjectValues) => {
    const timeline = `${formatDate(data.startDate)} – ${formatDate(data.endDate)}`;
    const fileMeta = files.map((f) => ({
      name: f.name,
      type: f.file.type || "application/octet-stream",
      size: f.size,
    }));

    const input: PublishProjectInput = {
      name: data.name,
      location: data.location,
      type: data.type,
      budget: data.budget,
      timeline,
      trades: data.trades,
      description: data.description,
      files: fileMeta,
    };

    const result = await publishProject(input);
    if (!result.ok) {
      console.error("Failed to publish project:", result.error);
      return;
    }

    for (const fileItem of files) {
      const fd = new FormData();
      fd.append("file", fileItem.file);
      await uploadProjectFile(result.id, fd);
    }

    setPublished(true);
    setTimeout(() => router.push("/projects"), 1600);
  };

  if (published) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-4 py-24 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="size-8" />
        </span>
        <h1 className="text-2xl font-bold">Project published!</h1>
        <p className="text-muted-foreground">
          Your project is live. Redirecting you to your projects…
        </p>
      </div>
    );
  }

  const remainingTrades = allTrades.filter((t) => !values.trades.includes(t));

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-4" />
        Back to Dashboard
      </Link>

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Post a Project</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Tell us about your project and get proposals from qualified
          subcontractors.
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-6">
          {/* Stepper */}
          <div className="flex items-start px-2 sm:px-8">
            {steps.map((s, i) => (
              <Fragment key={s.number}>
                {i > 0 && (
                  <span
                    className={cn(
                      "mt-4 h-px flex-1 -translate-y-px",
                      step > s.number - 1 ? "bg-primary" : "bg-border",
                    )}
                  />
                )}
                <div className="flex w-24 flex-col items-center gap-1.5 sm:w-36">
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
                      step > s.number || step === s.number
                        ? "bg-primary text-white"
                        : "border border-border bg-card text-muted-foreground",
                    )}
                  >
                    {step > s.number ? <Check className="size-4" /> : s.number}
                  </span>
                  <span
                    className={cn(
                      "text-center text-xs font-medium sm:text-sm",
                      step === s.number
                        ? "text-primary"
                        : step > s.number
                          ? "text-foreground"
                          : "text-muted-foreground",
                    )}
                  >
                    {s.title}
                  </span>
                </div>
              </Fragment>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Step 1 — Project Details */}
            {step === 1 && (
              <Card>
                <CardContent className="space-y-5 py-2">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        Project Title <RequiredMark />
                      </Label>
                      <Input
                        id="name"
                        placeholder="e.g. Office Building Build-Out"
                        aria-invalid={!!errors.name}
                        {...register("name")}
                      />
                      {errors.name && (
                        <p className="text-sm text-destructive">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>
                        Project Type <RequiredMark />
                      </Label>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          ["Commercial", "Residential", "Industrial"] as const
                        ).map((type) => {
                          const selected = values.type === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() =>
                                setValue("type", type, { shouldValidate: true })
                              }
                              className={cn(
                                "flex h-8 items-center justify-center gap-1.5 rounded-lg border px-2 text-xs font-medium transition-colors sm:text-sm",
                                selected
                                  ? "border-primary bg-primary/5 text-primary"
                                  : "border-input text-muted-foreground hover:border-primary/40 hover:text-foreground",
                              )}
                            >
                              <span
                                className={cn(
                                  "size-3.5 shrink-0 rounded-full border transition-colors",
                                  selected
                                    ? "border-4 border-primary"
                                    : "border-muted-foreground/40",
                                )}
                              />
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="location">
                        Location <RequiredMark />
                      </Label>
                      <Input
                        id="location"
                        placeholder="City, State or ZIP"
                        aria-invalid={!!errors.location}
                        {...register("location")}
                      />
                      {errors.location && (
                        <p className="text-sm text-destructive">
                          {errors.location.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="startDate">
                        Timeline <RequiredMark />
                      </Label>
                      <div
                        className={cn(
                          "flex h-8 w-full items-center gap-2 rounded-lg border border-input bg-transparent px-2.5 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
                          timelineError &&
                            "border-destructive ring-3 ring-destructive/20",
                        )}
                      >
                        <Calendar className="size-4 shrink-0 text-muted-foreground" />
                        <input
                          id="startDate"
                          type="date"
                          aria-label="Start date"
                          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                          {...register("startDate")}
                        />
                        <span className="text-muted-foreground">–</span>
                        <input
                          type="date"
                          aria-label="End date"
                          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                          {...register("endDate")}
                        />
                      </div>
                      {timelineError && (
                        <p className="text-sm text-destructive">
                          {timelineError}
                        </p>
                      )}
                    </div>
                  </div>

                  <Button
                    type="button"
                    className="w-full"
                    size="lg"
                    onClick={nextStep}
                  >
                    Next: Scope &amp; Budget
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Step 2 — Scope & Budget */}
            {step === 2 && (
              <Card>
                <CardContent className="space-y-5 py-2">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>
                        Budget Range <RequiredMark />
                      </Label>
                      <Select
                        value={values.budget}
                        onValueChange={(value) =>
                          setValue("budget", value, { shouldValidate: true })
                        }
                      >
                        <SelectTrigger
                          className="w-full"
                          aria-invalid={!!errors.budget}
                        >
                          <SelectValue placeholder="Select a budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          {budgetRanges.map((range) => (
                            <SelectItem key={range} value={range}>
                              {range}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.budget && (
                        <p className="text-sm text-destructive">
                          {errors.budget.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>
                        Trades Needed <RequiredMark />
                      </Label>
                      <Select
                        key={values.trades.length}
                        open={tradeSelectOpen}
                        onOpenChange={setTradeSelectOpen}
                        onValueChange={addTrade}
                        disabled={remainingTrades.length === 0}
                      >
                        <SelectTrigger
                          className="w-full"
                          aria-invalid={!!errors.trades}
                        >
                          <SelectValue placeholder="Select a trade" />
                        </SelectTrigger>
                        <SelectContent>
                          {remainingTrades.map((trade) => (
                            <SelectItem key={trade} value={trade}>
                              {trade}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.trades && (
                        <p className="text-sm text-destructive">
                          {errors.trades.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {(values.trades.length > 0 || remainingTrades.length > 0) && (
                    <div className="flex flex-wrap items-center gap-2">
                      {values.trades.map((trade) => (
                        <span
                          key={trade}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/50 py-1 pr-1.5 pl-2.5 text-xs font-medium"
                        >
                          {trade}
                          <button
                            type="button"
                            onClick={() => removeTrade(trade)}
                            aria-label={`Remove ${trade}`}
                            className="rounded-sm text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <X className="size-3" />
                          </button>
                        </span>
                      ))}
                      {remainingTrades.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setTradeSelectOpen(true)}
                          className="inline-flex items-center gap-0.5 text-xs font-medium text-primary hover:underline"
                        >
                          <Plus className="size-3" />
                          Add Trade
                        </button>
                      )}
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="description">
                      Project Description <RequiredMark />
                    </Label>
                    <Textarea
                      id="description"
                      rows={6}
                      maxLength={DESCRIPTION_LIMIT}
                      placeholder="Describe the scope of work, experience required, and anything subcontractors should know…"
                      aria-invalid={!!errors.description}
                      {...register("description")}
                    />
                    <div className="flex items-start justify-between gap-4">
                      {errors.description ? (
                        <p className="text-sm text-destructive">
                          {errors.description.message}
                        </p>
                      ) : (
                        <span />
                      )}
                      <span className="text-xs text-muted-foreground">
                        {values.description.length}/{DESCRIPTION_LIMIT}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="documents">
                      Project Documents{" "}
                      <span className="font-normal text-muted-foreground">
                        (Optional)
                      </span>
                    </Label>
                    <label
                      htmlFor="documents"
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragging(true);
                      }}
                      onDragLeave={() => setDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragging(false);
                        addFiles(e.dataTransfer.files);
                      }}
                      className={cn(
                        "flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-xl border-2 border-dashed p-8 text-center transition-colors",
                        dragging
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/40 hover:bg-muted/40",
                      )}
                    >
                      <input
                        id="documents"
                        type="file"
                        multiple
                        className="sr-only"
                        accept=".pdf,.dwg,.xlsx,.docx,.png,.jpg,.jpeg"
                        onChange={(e) => {
                          addFiles(e.target.files);
                          e.target.value = "";
                        }}
                      />
                      <CloudUpload className="size-6 text-primary" />
                      <span className="text-sm font-medium">
                        Drag &amp; drop files here or{" "}
                        <span className="text-primary">click to upload</span>
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Plans, drawings, specifications, or any other relevant
                        documents.
                      </span>
                    </label>
                    {files.map((file) => (
                      <div
                        key={file.name}
                        className="flex items-center gap-2.5 rounded-lg border bg-muted/30 px-3 py-2"
                      >
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-blue-50">
                          <FileText className="size-4 text-primary" />
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm font-medium">
                          {file.name}
                        </span>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {file.size}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setFiles((f) => f.filter((x) => x.name !== file.name))
                          }
                          aria-label={`Remove ${file.name}`}
                          className="shrink-0 text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <X className="size-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => setStep(1)}
                    >
                      <ArrowLeft className="size-4" />
                      Back
                    </Button>
                    <Button
                      type="button"
                      className="flex-1"
                      size="lg"
                      onClick={nextStep}
                    >
                      Next: Review &amp; Publish
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3 — Review & Publish */}
            {step === 3 && (
              <Card>
                <CardContent className="space-y-5 py-2">
                  <dl className="space-y-4 rounded-xl border p-5 text-sm">
                    {(
                      [
                        ["Project Title", values.name],
                        ["Project Type", values.type],
                        ["Location", values.location],
                        [
                          "Timeline",
                          values.startDate || values.endDate
                            ? `${formatDate(values.startDate)} – ${formatDate(values.endDate)}`
                            : "",
                        ],
                        ["Budget Range", values.budget],
                      ] as const
                    ).map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-6">
                        <dt className="shrink-0 text-muted-foreground">
                          {label}
                        </dt>
                        <dd className="text-right font-medium">
                          {value || "—"}
                        </dd>
                      </div>
                    ))}
                    <div className="flex justify-between gap-6">
                      <dt className="shrink-0 text-muted-foreground">Trades</dt>
                      <dd className="flex flex-wrap justify-end gap-1.5">
                        {values.trades.map((trade) => (
                          <Badge
                            key={trade}
                            variant="outline"
                            className="rounded-full font-normal"
                          >
                            {trade}
                          </Badge>
                        ))}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Description</dt>
                      <dd className="mt-1.5 leading-relaxed">
                        {values.description}
                      </dd>
                    </div>
                    {files.length > 0 && (
                      <div>
                        <dt className="text-muted-foreground">Documents</dt>
                        <dd className="mt-1.5 space-y-1.5">
                          {files.map((file) => (
                            <span
                              key={file.name}
                              className="flex items-center gap-2"
                            >
                              <FileText className="size-4 shrink-0 text-primary" />
                              <span className="truncate font-medium">
                                {file.name}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {file.size}
                              </span>
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => setStep(2)}
                    >
                      <ArrowLeft className="size-4" />
                      Back
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1"
                      size="lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting && <Loader2 className="size-4 animate-spin" />}
                      Publish Project
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </form>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Project Posting Steps</CardTitle>
            </CardHeader>
            <CardContent>
              {steps.map((s, i) => (
                <div key={s.number} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors",
                        step > s.number || step === s.number
                          ? "bg-primary text-white"
                          : "border border-border bg-card text-muted-foreground",
                      )}
                    >
                      {step > s.number ? <Check className="size-3.5" /> : s.number}
                    </span>
                    {i < steps.length - 1 && (
                      <span className="my-1 w-px flex-1 bg-border" />
                    )}
                  </div>
                  <div className={cn(i < steps.length - 1 && "pb-5")}>
                    <p
                      className={cn(
                        "text-sm font-medium",
                        step === s.number && "text-primary",
                      )}
                    >
                      {s.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-blue-50/60 ring-blue-100">
            <CardContent className="flex gap-3">
              <HelpCircle className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-semibold">Need Help?</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Our team is here to help you find the right contractors for
                  your project.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3 border-primary/30 bg-white text-primary hover:bg-blue-50 hover:text-primary"
                >
                  Contact Support
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-100">
                <ShieldCheck className="size-4.5 text-slate-700" />
              </span>
              <div>
                <p className="text-sm font-semibold">
                  Your Information is Secure
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Your project details are only shared with verified
                  contractors on BuildLink.
                </p>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
