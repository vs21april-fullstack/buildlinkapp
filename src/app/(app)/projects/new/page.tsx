"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  HelpCircle,
  Loader2,
  ShieldCheck,
  Upload,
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
import { allTrades, budgetRanges } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const projectSchema = z.object({
  name: z.string().min(3, "Enter a project name"),
  type: z.enum(["Commercial", "Residential", "Industrial"]),
  location: z.string().min(2, "Enter a project location"),
  startDate: z.string().min(1, "Select a start date"),
  endDate: z.string().min(1, "Select an end date"),
  budget: z.string().min(1, "Select a budget range"),
  trades: z.array(z.string()).min(1, "Select at least one trade"),
  description: z
    .string()
    .min(30, "Describe your project in at least 30 characters")
    .max(1000, "Maximum 1000 characters"),
});

type ProjectValues = z.infer<typeof projectSchema>;

const steps = [
  { number: 1, title: "Project Details", description: "Tell us about your project" },
  { number: 2, title: "Scope & Budget", description: "Set your budget and trades" },
  { number: 3, title: "Review & Publish", description: "Review and post your project" },
];

const DESCRIPTION_LIMIT = 1000;

export default function NewProjectPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [published, setPublished] = useState(false);
  const [files, setFiles] = useState<string[]>([]);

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

  const nextStep = async () => {
    const fields: Record<number, (keyof ProjectValues)[]> = {
      1: ["name", "type", "location", "startDate", "endDate"],
      2: ["budget", "trades", "description"],
    };
    const valid = await trigger(fields[step]);
    if (valid) setStep((s) => Math.min(s + 1, 3));
  };

  const toggleTrade = (trade: string) => {
    const current = values.trades;
    setValue(
      "trades",
      current.includes(trade)
        ? current.filter((t) => t !== trade)
        : [...current, trade],
      { shouldValidate: true },
    );
  };

  const onSubmit = async () => {
    // Frontend-only for this milestone — publishing wires up with the backend.
    await new Promise((resolve) => setTimeout(resolve, 900));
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

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Projects
      </Link>

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Post a Project</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Tell us about your project and get proposals from qualified
          subcontractors.
        </p>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={s.number} className="flex flex-1 items-center gap-2">
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
                step > s.number
                  ? "bg-emerald-500 text-white"
                  : step === s.number
                    ? "bg-primary text-white"
                    : "bg-muted text-muted-foreground",
              )}
            >
              {step > s.number ? <Check className="size-4" /> : s.number}
            </span>
            <span
              className={cn(
                "hidden text-sm font-medium sm:inline",
                step >= s.number ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {s.title}
            </span>
            {i < steps.length - 1 && (
              <span
                className={cn(
                  "h-0.5 flex-1 rounded-full",
                  step > s.number ? "bg-emerald-500" : "bg-border",
                )}
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Step 1 — Project Details */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Project Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Project Name</Label>
                  <Input
                    id="name"
                    placeholder="e.g. Office Building Build-Out"
                    aria-invalid={!!errors.name}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive">{errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Project Type</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["Commercial", "Residential", "Industrial"] as const).map(
                      (type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() =>
                            setValue("type", type, { shouldValidate: true })
                          }
                          className={cn(
                            "rounded-lg border-2 px-3 py-2.5 text-sm font-medium transition-colors",
                            values.type === type
                              ? "border-primary bg-accent/60 text-primary"
                              : "border-border hover:border-primary/40",
                          )}
                        >
                          {type}
                        </button>
                      ),
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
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

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      aria-invalid={!!errors.startDate}
                      {...register("startDate")}
                    />
                    {errors.startDate && (
                      <p className="text-sm text-destructive">
                        {errors.startDate.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date</Label>
                    <Input
                      id="endDate"
                      type="date"
                      aria-invalid={!!errors.endDate}
                      {...register("endDate")}
                    />
                    {errors.endDate && (
                      <p className="text-sm text-destructive">
                        {errors.endDate.message}
                      </p>
                    )}
                  </div>
                </div>

                <Button type="button" className="w-full" size="lg" onClick={nextStep}>
                  Next: Scope & Budget
                  <ArrowRight className="size-4" />
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Step 2 — Scope & Budget */}
          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Scope & Budget</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label>Budget Range</Label>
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
                  <Label>Trades Needed</Label>
                  <div className="flex flex-wrap gap-2">
                    {allTrades.map((trade) => {
                      const selected = values.trades.includes(trade);
                      return (
                        <button
                          key={trade}
                          type="button"
                          onClick={() => toggleTrade(trade)}
                          className={cn(
                            "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                            selected
                              ? "border-primary bg-primary text-white"
                              : "border-border hover:border-primary/40",
                          )}
                        >
                          {trade}
                        </button>
                      );
                    })}
                  </div>
                  {errors.trades && (
                    <p className="text-sm text-destructive">
                      {errors.trades.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="description">Project Description</Label>
                    <span className="text-xs text-muted-foreground">
                      {values.description.length}/{DESCRIPTION_LIMIT}
                    </span>
                  </div>
                  <Textarea
                    id="description"
                    rows={6}
                    maxLength={DESCRIPTION_LIMIT}
                    placeholder="Describe the scope of work, experience required, and anything subcontractors should know…"
                    aria-invalid={!!errors.description}
                    {...register("description")}
                  />
                  {errors.description && (
                    <p className="text-sm text-destructive">
                      {errors.description.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Project Documents (Optional)</Label>
                  <button
                    type="button"
                    onClick={() =>
                      setFiles((f) =>
                        f.length === 0 ? ["Office_BuildOut_Plans.pdf"] : f,
                      )
                    }
                    className="flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed p-8 text-center transition-colors hover:border-primary/40 hover:bg-muted/40"
                  >
                    <Upload className="size-6 text-muted-foreground" />
                    <span className="text-sm font-medium">
                      Drag & drop files here or click to upload
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Plans, drawings, specifications — PDF, DWG, XLSX, DOCX
                    </span>
                  </button>
                  {files.map((file) => (
                    <div
                      key={file}
                      className="flex items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2"
                    >
                      <FileText className="size-4 text-primary" />
                      <span className="flex-1 truncate text-sm">{file}</span>
                      <button
                        type="button"
                        onClick={() => setFiles((f) => f.filter((x) => x !== file))}
                        aria-label={`Remove ${file}`}
                        className="text-muted-foreground hover:text-destructive"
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
                  <Button type="button" className="flex-1" size="lg" onClick={nextStep}>
                    Next: Review & Publish
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3 — Review & Publish */}
          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Review & Publish</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <dl className="space-y-4 rounded-xl border p-5 text-sm">
                  {(
                    [
                      ["Project Name", values.name],
                      ["Type", values.type],
                      ["Location", values.location],
                      ["Timeline", `${values.startDate} → ${values.endDate}`],
                      ["Budget", values.budget],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-6">
                      <dt className="shrink-0 text-muted-foreground">{label}</dt>
                      <dd className="text-right font-medium">{value || "—"}</dd>
                    </div>
                  ))}
                  <div className="flex justify-between gap-6">
                    <dt className="shrink-0 text-muted-foreground">Trades</dt>
                    <dd className="flex flex-wrap justify-end gap-1.5">
                      {values.trades.map((trade) => (
                        <Badge key={trade} variant="outline" className="rounded-full font-normal">
                          {trade}
                        </Badge>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Description</dt>
                    <dd className="mt-1.5 leading-relaxed">{values.description}</dd>
                  </div>
                  {files.length > 0 && (
                    <div className="flex justify-between gap-6">
                      <dt className="shrink-0 text-muted-foreground">Documents</dt>
                      <dd className="font-medium">{files.join(", ")}</dd>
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
                  <Button type="submit" className="flex-1" size="lg" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="size-4 animate-spin" />}
                    Publish Project
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </form>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Project Posting Steps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {steps.map((s) => (
                <div key={s.number} className="flex gap-3">
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                      step > s.number
                        ? "bg-emerald-500 text-white"
                        : step === s.number
                          ? "bg-primary text-white"
                          : "bg-muted text-muted-foreground",
                    )}
                  >
                    {step > s.number ? <Check className="size-3.5" /> : s.number}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{s.title}</p>
                    <p className="text-xs text-muted-foreground">{s.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex gap-3 p-5">
              <HelpCircle className="size-5 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-medium">Need Help?</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Our team is here to help you find the right contractors for
                  your project.
                </p>
                <Button variant="outline" size="sm" className="mt-3 rounded-full">
                  Contact Support
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex gap-3 p-5">
              <ShieldCheck className="size-5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-medium">Your Information is Secure</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Your project details are only shared with verified
                  contractors on CrewUp.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
