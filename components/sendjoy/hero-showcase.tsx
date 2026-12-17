"use client";

import * as React from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  GiftIcon,
  Mail01Icon,
  Rocket01Icon,
  ShoppingBag01Icon,
  Ticket01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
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
  const activeConfig = STARTER_EXPERIENCES[activeType];

  return (
    <div className="mx-auto w-full space-y-6">
      {/* Clean outcome switcher */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Preview experience types"
          className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full bg-secondary/75 p-1 backdrop-blur-md"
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
                  "inline-flex min-h-8 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-ring",
                  active
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <HugeiconsIcon icon={icon} className="size-3.5" aria-hidden="true" />
                <span>{EXPERIENCE_TYPE_META[type].shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Single elevated preview frame over subtle neutral spotlight glow */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-12 -top-10 bottom-10 rounded-full bg-[radial-gradient(ellipse_at_center,oklch(0.5_0_0/0.07),transparent_70%)] blur-2xl dark:bg-[radial-gradient(ellipse_at_center,oklch(1_0_0/0.07),transparent_70%)]"
        />
        <ExperiencePreview
          key={activeType}
          config={activeConfig}
          viewport="desktop"
          interactive
          className="relative z-10"
        />
      </div>

      {/* Quiet contextual actions */}
      <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-muted-foreground">
        <Link
          href={`/studio?type=${activeType}`}
          className="inline-flex items-center gap-1 font-semibold text-foreground transition-colors hover:text-brand"
        >
          <span>Customize this template</span>
          <HugeiconsIcon icon={ArrowRight01Icon} className="size-3.5" aria-hidden="true" />
        </Link>
        <span aria-hidden="true" className="text-border">
          ·
        </span>
        <Link
          href={`/e/${activeConfig.slug}`}
          className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
        >
          <span>Open full recipient view</span>
          <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
