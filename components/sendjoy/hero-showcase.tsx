"use client";

import * as React from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  GiftIcon,
  LaptopIcon,
  Mail01Icon,
  Rocket01Icon,
  ShoppingBag01Icon,
  SmartPhone01Icon,
  Ticket01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  EXPERIENCE_TYPE_META,
  STARTER_EXPERIENCES,
  type ExperienceType,
} from "@/lib/experiences";
import { ExperiencePreview } from "@/components/sendjoy/experience-preview";

const MODES: { type: ExperienceType; icon: typeof Mail01Icon }[] = [
  { type: "greeting", icon: Mail01Icon },
  { type: "gift", icon: GiftIcon },
  { type: "squeeze", icon: Rocket01Icon },
  { type: "bonanza", icon: ShoppingBag01Icon },
  { type: "event", icon: Ticket01Icon },
];

export function HeroShowcase() {
  const [activeType, setActiveType] = React.useState<ExperienceType>("greeting");
  const [viewport, setViewport] = React.useState<"desktop" | "mobile">("desktop");
  const activeConfig = STARTER_EXPERIENCES[activeType];

  return (
    <section
      aria-label="Interactive experience showcase"
      className="relative isolate w-full overflow-hidden border-y border-white/10 bg-[#121319] text-white"
    >
      {/* Top 2px spectrum hairline */}
      <div
        aria-hidden="true"
        className="bg-brand-gradient pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-85"
      />

      {/* Blurred logo-spectrum ambient gradient washes */}
      <div
        aria-hidden="true"
        className="bg-dark-blur pointer-events-none absolute -top-28 left-1/2 h-[30rem] w-[78rem] -translate-x-1/2 rounded-full blur-3xl opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-80 w-[44rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgb(152_40_245/0.18),transparent_70%)] blur-3xl"
      />

      {/* Fine-grain film noise */}
      <div
        aria-hidden="true"
        className="bg-noise pointer-events-none absolute inset-0 opacity-[0.11] mix-blend-overlay"
      />

      <div className="relative z-10 mx-auto w-[94%] max-w-[92rem] py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Interactive Outcome Rail */}
          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#ff9d57] uppercase">
                  Interactive Preview
                </p>

                <div
                  role="group"
                  aria-label="Preview viewport"
                  className="inline-flex items-center gap-0.5 rounded-lg border border-white/15 bg-white/[0.04] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setViewport("desktop")}
                    aria-pressed={viewport === "desktop"}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[0.7rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                      viewport === "desktop"
                        ? "bg-white/15 text-white"
                        : "text-zinc-400 hover:text-white"
                    )}
                  >
                    <HugeiconsIcon icon={LaptopIcon} className="size-3.5" aria-hidden="true" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("mobile")}
                    aria-pressed={viewport === "mobile"}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[0.7rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                      viewport === "mobile"
                        ? "bg-white/15 text-white"
                        : "text-zinc-400 hover:text-white"
                    )}
                  >
                    <HugeiconsIcon
                      icon={SmartPhone01Icon}
                      className="size-3.5"
                      aria-hidden="true"
                    />
                    <span>Mobile</span>
                  </button>
                </div>
              </div>

              <h2 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Switch outcomes live.
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                Try the actual recipient flow directly here before opening it in
                Studio.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Preview experience types"
              className="flex flex-nowrap gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0"
            >
              {MODES.map(({ type, icon }) => {
                const active = activeType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveType(type)}
                    className={cn(
                      "group relative flex shrink-0 items-start gap-3 rounded-xl px-3.5 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-ring lg:w-full",
                      active
                        ? "border-b-2 border-brand bg-white/[0.08] text-white lg:border-b-0 lg:border-l-2"
                        : "border border-white/8 bg-white/[0.02] text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                    )}
                  >
                    <HugeiconsIcon
                      icon={icon}
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        active ? "text-[#ff5ca8]" : "text-zinc-400 group-hover:text-white"
                      )}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 space-y-0.5">
                      <span className="block text-sm font-semibold leading-tight">
                        {EXPERIENCE_TYPE_META[type].shortLabel}
                      </span>
                      <span className="hidden text-xs leading-snug text-zinc-400 lg:block">
                        {EXPERIENCE_TYPE_META[type].outcomeLabel}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/studio?type=${activeType}`}
                className={cn(
                  buttonVariants({ variant: "brand", size: "default" }),
                  "rounded-full px-5 font-semibold"
                )}
              >
                <span>Customize in Studio</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  className="size-4"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={`/e/${activeConfig.slug}`}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span>Full recipient link</span>
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  className="size-3.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Expansive Live Stage */}
          <div
            role="tabpanel"
            aria-label={`${EXPERIENCE_TYPE_META[activeType].label} interactive preview`}
            className="lg:col-span-8"
          >
            <ExperiencePreview
              key={activeType}
              config={activeConfig}
              viewport={viewport}
              interactive
              className="mx-auto shadow-[0_32px_90px_-24px_rgb(0_0_0/0.85)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
