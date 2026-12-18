import type { Metadata } from "next";
import Link from "next/link";
import {Suspense} from "react";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {Label} from "@/components/ui/label";
import {
  ALL_EXPERIENCES_LIST,
  EXPERIENCE_TYPE_META,
  getExperienceBySlug,
} from "@/lib/experiences";
import { BrandMark } from "@/components/sendjoy/brand-mark";
import { ExperiencePreview } from "@/components/sendjoy/experience-preview";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const experience = getExperienceBySlug(slug);
  if (!experience) {
    return { title: "Experience Not Found" };
  }
  return {
    title: experience.title,
    description: experience.subtitle,
  };
}

export function generateStaticParams() {
  return ALL_EXPERIENCES_LIST.map((exp) => ({ slug: exp.slug }));
}

export default async function PublicExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experience = getExperienceBySlug(slug);

  if (!experience) {
    notFound();
  }

  return (
    <Suspense fallback={<Label>Loading</Label>}>
      <div className="relative flex min-h-dvh flex-col overflow-hidden bg-background">
      {/* Spectrum atmospheric glow + hairline grid + noise */}
      <div
        aria-hidden="true"
        className="bg-spectrum-glow pointer-events-none absolute -top-36 left-1/2 h-[30rem] w-[62rem] -translate-x-1/2 rounded-full blur-3xl opacity-85"
      />
      <div
        aria-hidden="true"
        className="bg-grid-hairline pointer-events-none absolute inset-x-0 top-0 h-[32rem] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_15%,#000_25%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="bg-noise pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
      />

      {/* Minimalist floating recipient header */}
      <header className="sticky top-0 z-40 w-full bg-background/72 backdrop-blur-xl">
        <div className="mx-auto flex min-h-14 w-[92%] items-center justify-between gap-4 lg:w-[75%]">
          <BrandMark />
          <div className="flex items-center gap-1.5">
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "rounded-full"
              )}
            >
              <HugeiconsIcon
                icon={ArrowLeft01Icon}
                className="size-3.5"
                aria-hidden="true"
              />
              <span>Home</span>
            </Link>
            <Link
              href={`/studio?type=${experience.type}`}
              className={cn(
                buttonVariants({ variant: "brand", size: "sm" }),
                "rounded-full font-semibold"
              )}
            >
              <span>Create your own</span>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                className="size-3.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-[92%] flex-1 flex-col items-center justify-center gap-8 py-10 sm:py-14 lg:w-[75%]">
        <ExperiencePreview
          config={experience}
          viewport="desktop"
          interactive
          className="shadow-[0_28px_80px_-28px_rgb(0,0,0,0.14)] dark:shadow-[0_28px_80px_-28px_rgb(0,0,0,0.9)]"
        />

        {/* Subtle switcher to explore the other 3 live recipient examples */}
        <nav aria-label="Other demo experiences" className="w-full space-y-2.5 text-center">
          <p className="font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
            Explore other live examples
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {ALL_EXPERIENCES_LIST.map((item) => {
              const current = item.slug === experience.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/e/${item.slug}`}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-ring",
                    current
                      ? "bg-brand border-transparent text-brand-foreground shadow-xs"
                      : "border-border bg-card/85 text-muted-foreground hover:border-brand/30 hover:text-foreground"
                  )}
                >
                  {EXPERIENCE_TYPE_META[item.type].shortLabel}
                </Link>
              );
            })}
          </div>
        </nav>
      </main>
    </div>
    </Suspense>
  );
}
