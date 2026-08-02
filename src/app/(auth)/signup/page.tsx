"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, HardHat, Loader2, MailCheck, Wrench } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { FacebookAuthIcon } from "@/components/auth/facebook-icon";
import { GoogleIcon } from "@/components/auth/google-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";


const signupSchema = z.object({
  accountType: z.enum(["contractor", "subcontractor"]),
  fullName: z.string().min(2, "Enter your full name"),
  company: z.string().min(2, "Enter your company name"),
  email: z.email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Use 8+ characters with a letter, number, and special character (@, #, $, %)")
    .regex(/[0-9]/, "Password must include at least one number"),
});

type SignupValues = z.infer<typeof signupSchema>;

const accountTypes = [
  {
    value: "contractor" as const,
    icon: HardHat,
    title: "General Contractor",
    description: "I want to post projects and hire crews",
  },
  {
    value: "subcontractor" as const,
    icon: Wrench,
    title: "Subcontractor",
    description: "I want to find work and submit proposals",
  },
];

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [confirmEmail, setConfirmEmail] = useState<string | null>(null);
const searchParams = useSearchParams();
const defaultType =
  searchParams.get("type") === "subcontractor" ? "subcontractor" : "contractor";
  const handleOAuth = async (provider: "google" | "facebook") => {
  const supabase = createClient();
  await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${window.location.origin}/auth/confirm?next=/dashboard`,
    },
  });
};

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      accountType: defaultType,  
      fullName: "",
      company: "",
      email: "",
      password: "",
    },
  });

  const accountType = watch("accountType");

  const onSubmit = async (values: SignupValues) => {
    setAuthError(null);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/confirm?next=/dashboard`,
        data: {
          full_name: values.fullName,
          company: values.company,
          account_type: values.accountType,
        },
      },
    });
    if (error) {
      setAuthError(error.message);
      return;
    }
    if (data.session) {
      router.push("/dashboard");
      router.refresh();
    } else {
      // Email confirmation is enabled in Supabase — no session until verified.
      setConfirmEmail(values.email);
    }
  };

  if (confirmEmail) {
    return (
      <div className="text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent text-primary">
          <MailCheck className="size-7" />
        </span>
        <h1 className="mt-5 text-2xl font-bold tracking-tight">
          Check your email
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We sent a confirmation link to{" "}
          <span className="font-semibold text-foreground">{confirmEmail}</span>.
          Click it to activate your BuildLink account, then log in.
        </p>
        <Button variant="outline" className="mt-6" asChild>
          <Link href="/login">Go to Log In</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Join thousands of contracting professionals on BuildLink.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
        {authError && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive"
          >
            {authError}
          </p>
        )}
        {/* Account type */}
        <div className="grid gap-3 sm:grid-cols-2">
          {accountTypes.map((type) => (
            <button
              key={type.value}
              type="button"
              onClick={() => setValue("accountType", type.value)}
              className={cn(
                "rounded-xl border-2 p-4 text-left transition-all",
                accountType === type.value
                  ? "border-primary bg-accent/60"
                  : "border-border hover:border-primary/40",
              )}
            >
              <type.icon
                className={cn(
                  "size-5",
                  accountType === type.value
                    ? "text-primary"
                    : "text-muted-foreground",
                )}
              />
              <p className="mt-2 text-sm font-semibold">{type.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {type.description}
              </p>
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full name</Label>
            <Input
              id="fullName"
              placeholder="John Contractor"
              autoComplete="name"
              aria-invalid={!!errors.fullName}
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="text-sm text-destructive">
                {errors.fullName.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">Company name</Label>
            <Input
              id="company"
              placeholder="ProBuild Solutions"
              autoComplete="organization"
              aria-invalid={!!errors.company}
              {...register("company")}
            />
            {errors.company && (
              <p className="text-sm text-destructive">
                {errors.company.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="8+ chars, letter, number & special character (@, #, $, %)"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              className="pr-10"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-sm text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="size-4 animate-spin" />}
          Create Account
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          By signing up you agree to BuildLink&apos;s{" "}
          <Link href="#" className="underline hover:text-foreground">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="#" className="underline hover:text-foreground">
            Privacy Policy
          </Link>
          .
        </p>
      </form>

      <div className="my-6 flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs uppercase tracking-wider text-muted-foreground">
          or
        </span>
        <Separator className="flex-1" />
      </div>

      <div className="space-y-2.5">
       <Button variant="outline" className="w-full" type="button" onClick={() => handleOAuth("google")}>
  <GoogleIcon className="size-4" />
  Continue with Google
</Button>
        <Button variant="outline" className="w-full" type="button">
          <FacebookAuthIcon className="size-4" />
          Sign up with Facebook
        </Button>
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
