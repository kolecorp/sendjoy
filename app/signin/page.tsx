"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, SparklesIcon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SiteHeader } from "@/components/sendjoy/site-header";
import { SiteFooter } from "@/components/sendjoy/site-footer";
import { signInDemo, useDemoSession } from "@/lib/auth";

export default function SignInPage() {
  const router = useRouter();
  const session = useDemoSession();
  const [email, setEmail] = React.useState("adaeze@studiokora.ng");
  const [name, setName] = React.useState("Adaeze Okafor");
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    signInDemo({
      email: trimmedEmail,
      name: name.trim() || "Creator",
      workspace: "Studio Kora",
    });
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16 sm:px-6">
        <div
          aria-hidden="true"
          className="bg-spectrum-glow pointer-events-none absolute -top-24 left-1/2 h-96 w-[56rem] -translate-x-1/2 rounded-full blur-3xl opacity-85"
        />
        <div
          aria-hidden="true"
          className="bg-grid-hairline pointer-events-none absolute inset-x-0 top-0 h-[32rem] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_20%,#000_25%,transparent_80%)]"
        />
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        />

        <div className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-border/85 bg-card/90 p-7 shadow-xl backdrop-blur-xl sm:p-9">
          <div
            aria-hidden="true"
            className="bg-brand-gradient pointer-events-none absolute inset-x-0 top-0 h-1"
          />
          <div className="space-y-2.5 text-center">
            <span className="bg-brand-gradient mx-auto inline-flex size-11 items-center justify-center rounded-2xl text-white shadow-sm">
              <HugeiconsIcon icon={SparklesIcon} className="size-5" aria-hidden="true" />
            </span>
            <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              {session ? "Workspace active" : "Sign in to SendJoy"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {session
                ? `Signed in as ${session.email}. Head to your creator workspace or launch the Studio.`
                : "Access your creator dashboard, published experiences, and analytics."}
            </p>
          </div>

          {session ? (
            <div className="mt-7 flex flex-col gap-3">
              <Link
                href="/dashboard"
                className={cn(
                  buttonVariants({ variant: "brand", size: "lg" }),
                  "w-full rounded-full font-semibold"
                )}
              >
                <span>Open Dashboard</span>
                <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/studio"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full rounded-full"
                )}
              >
                <span>Go to Studio</span>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="signin-name">Your name</Label>
                <Input
                  id="signin-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="signin-email">Email address</Label>
                <Input
                  id="signin-email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  aria-invalid={error ? true : undefined}
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-destructive">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                variant="brand"
                size="lg"
                className="w-full rounded-full font-semibold"
              >
                <span>Continue to Workspace</span>
                <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                Demo sign-in activates your local creator session and unlocks the
                Dashboard link in navigation.
              </p>
            </form>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
