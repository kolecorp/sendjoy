import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  CheckmarkCircle02Icon,
  QrCodeIcon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { SiteHeader } from "@/components/sendjoy/site-header";
import { SiteFooter } from "@/components/sendjoy/site-footer";
import { HeroShowcase } from "@/components/sendjoy/hero-showcase";

const ENGINE_STEPS = [
  {
    step: "01",
    color: "text-[#ff9d57]",
    dot: "bg-[#ff9d57]",
    title: "Choose the outcome",
    description:
      "Start from what should happen next: a greeting reveal, a redeemable gift, a lead capture, a drop, or an RSVP.",
  },
  {
    step: "02",
    color: "text-[#ff5ca8]",
    dot: "bg-[#ff2e93]",
    title: "Shape it in Studio",
    description:
      "Refine typography, reveal motion, copy, media, variants, and timing in a workspace that autosaves.",
  },
  {
    step: "03",
    color: "text-[#c48aff]",
    dot: "bg-[#9828f5]",
    title: "Verify mobile & desktop",
    description:
      "Inspect the exact recipient surface before publishing — crisp on mid-range phones and slow links.",
  },
  {
    step: "04",
    color: "text-[#34d399]",
    dot: "bg-[#109e6b]",
    title: "Publish & measure",
    description:
      "Share via clean URL, scheduled email, WhatsApp, or print-ready QR and track every verified action.",
  },
];

const TRUST_SPECS = [
  {
    title: "Server-Verified Fiat Rails",
    status: "Monnify-ready",
    statusColor: "text-[#ff73b6]",
    detail:
      "Built behind a payment-provider abstraction with signed webhook verification, stock locking, and idempotent order creation.",
  },
  {
    title: "Planned Stablecoin Settlement",
    status: "Phase 2 roadmap",
    statusColor: "text-[#c996ff]",
    detail:
      "Solana-compatible payment rails are scoped for a subsequent release following custody, compliance, and reconciliation review.",
  },
  {
    title: "Consent & Graceful Degradation",
    status: "Always-on links",
    statusColor: "text-[#ffb169]",
    detail:
      "Published recipient links stay fast and available even if non-essential analytics are busy. Marketing consent is explicitly logged.",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    cadence: "Personal & testing",
    bestFor: "1-to-1 greetings & early tests",
    distribution: "Shareable URL + QR card",
    description:
      "Publish polished greetings and focused squeeze pages with zero setup friction.",
    features: [
      "Curated interactive templates",
      "Unique shareable SendJoy URL & QR",
      "Basic view & click analytics",
      "Minimal SendJoy attribution",
    ],
    cta: "Start Free",
    href: "/studio",
    featured: false,
  },
  {
    name: "Creator",
    price: "Early Access",
    cadence: "Hosts & independent sellers",
    bestFor: "Gifting, drops, waitlists & salons",
    distribution: "Scheduled drops + CSV export",
    description:
      "Schedule deliveries, issue digital gift vouchers, export leads, and run single-product offers.",
    features: [
      "Scheduled timezone-aware delivery",
      "Gift codes & QR redemption rules",
      "Lead capture with CSV export",
      "Flash-sale variants & stock limits",
    ],
    cta: "Open Studio",
    href: "/studio?type=gift",
    featured: true,
  },
  {
    name: "Business",
    price: "Team Tier",
    cadence: "Brands & organizations",
    bestFor: "Bulk campaigns & multi-seat teams",
    distribution: "Custom domains + CSV merge",
    description:
      "Run bulk personalized campaigns with your brand kit, custom domains, and team permissions.",
    features: [
      "Brand kit (logo, palette, sender ID)",
      "CSV recipient imports & merge fields",
      "Verified custom domains & slugs",
      "Campaign-level funnel analytics",
    ],
    cta: "Explore Workspace",
    href: "/signin",
    featured: false,
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* === HERO INTRO === */}
        <section className="relative overflow-hidden pt-12 pb-12 sm:pt-20 sm:pb-16">
          <div
            aria-hidden="true"
            className="bg-spectrum-glow pointer-events-none absolute -top-36 left-1/2 h-[30rem] w-[72rem] -translate-x-1/2 rounded-full blur-3xl opacity-70 dark:opacity-95"
          />
          <div
            aria-hidden="true"
            className="bg-grid-hairline pointer-events-none absolute inset-x-0 top-0 h-[32rem] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_15%,#000_25%,transparent_80%)]"
          />
          <div
            aria-hidden="true"
            className="bg-noise pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.09] dark:mix-blend-overlay"
          />

          <div className="relative z-10 mx-auto w-[92%] text-center lg:w-[75%]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-card/85 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-xs backdrop-blur-md">
              <span
                aria-hidden="true"
                className="bg-brand-gradient inline-block size-2 rounded-full"
              />
              <span>One Creation Engine · Five Interactive Outcomes</span>
            </div>

            <h1 className="mx-auto max-w-4xl font-heading text-[clamp(2.65rem,1.45rem+4.5vw,5.15rem)] leading-[1.02] font-bold tracking-[-0.036em] text-foreground">
              Make a single link{" "}
              <span className="text-brand-gradient">feel unforgettable.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Build interactive greetings, redeemable gifts, lead-capture squeeze
              pages, flash-sale drops, and event RSVPs — in one calm studio.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/studio"
                className={cn(
                  buttonVariants({ variant: "brand", size: "xl" }),
                  "px-7"
                )}
              >
                <HugeiconsIcon icon={SparklesIcon} className="size-4" aria-hidden="true" />
                <span>Open Studio</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  className="size-4"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/e/holiday-spark"
                className={cn(
                  buttonVariants({ variant: "outline", size: "xl" }),
                  "backdrop-blur-md"
                )}
              >
                <span>Open Live Experience</span>
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  className="size-4 text-muted-foreground"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-3.5 text-brand" aria-hidden="true" />
                Zero recipient sign-up
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-3.5 text-brand-peach" aria-hidden="true" />
                QR cards &amp; WhatsApp ready
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-3.5 text-brand-violet" aria-hidden="true" />
                Live conversion telemetry
              </span>
            </div>
          </div>
        </section>

        {/* === FULL-SCREEN-WIDTH INTERACTIVE SHOWCASE === */}
        <HeroShowcase />

        {/* === ARCHITECTURAL HAIRLINE OUTCOME MATRIX === */}
        <section id="experiences" className="py-16 sm:py-24">
          <div className="mx-auto w-[92%] lg:w-[75%]">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-2.5">
                <p className="font-mono text-xs font-semibold tracking-wider text-brand uppercase">
                  Capabilities by Outcome
                </p>
                <h2 className="font-heading text-[clamp(2rem,1.25rem+2.3vw,3rem)] leading-[1.08] font-bold">
                  Every link is purpose-built for the action it needs next.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                Instead of bloated page builders, each SendJoy outcome ships
                with the exact validation, motion, and verification flow required.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-12">
              {/* 01 · Greeting Studio */}
              <article className="flex flex-col justify-between bg-card p-7 sm:p-9 lg:col-span-7">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[0.72rem] font-semibold tracking-wider text-brand uppercase">
                      01 · Greeting &amp; Reveal
                    </span>
                    <span className="font-mono text-[0.7rem] text-muted-foreground">
                      1-to-1 or CSV merge
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading text-2xl font-bold tracking-tight">
                      Greeting Studio
                    </h3>
                    <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                      Seasonal notes, milestones, and client appreciation links
                      with staged reveal motion, secret notes, voice clips, and
                      scheduled timezone delivery.
                    </p>
                  </div>

                  {/* Miniature workflow strip */}
                  <div className="pt-2">
                    <div className="grid grid-cols-3 divide-x divide-border rounded-xl border border-border/80 bg-secondary/35 text-xs">
                      <div className="px-3.5 py-2.5">
                        <p className="font-mono text-[0.65rem] text-muted-foreground uppercase">
                          Step 1
                        </p>
                        <p className="mt-0.5 font-medium text-foreground">
                          Sealed Card
                        </p>
                      </div>
                      <div className="px-3.5 py-2.5">
                        <p className="font-mono text-[0.65rem] text-brand uppercase">
                          Step 2
                        </p>
                        <p className="mt-0.5 font-medium text-foreground">
                          Envelope Reveal
                        </p>
                      </div>
                      <div className="px-3.5 py-2.5">
                        <p className="font-mono text-[0.65rem] text-muted-foreground uppercase">
                          Step 3
                        </p>
                        <p className="mt-0.5 font-medium text-foreground">
                          Reply &amp; Secret Note
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <footer className="mt-8 flex items-center justify-between pt-2">
                  <Link
                    href="/studio?type=greeting"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <span>Open Greeting Studio</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/e/holiday-spark"
                    className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    /e/holiday-spark
                  </Link>
                </footer>
              </article>

              {/* 02 · Digital Gifting */}
              <article className="flex flex-col justify-between bg-card p-7 sm:p-9 lg:col-span-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[0.72rem] font-semibold tracking-wider text-brand-peach uppercase">
                      02 · Digital Gift
                    </span>
                    <span className="font-mono text-[0.7rem] text-muted-foreground">
                      Single-use QR
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading text-2xl font-bold tracking-tight">
                      Digital Gifting &amp; Vouchers
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Issue fixed-value gift entitlements with unguessable
                      codes and merchant QR validation that blocks duplicate
                      redemptions automatically.
                    </p>
                  </div>

                  {/* Miniature perforated voucher stub */}
                  <div className="pt-2">
                    <div className="flex items-center justify-between rounded-xl border border-dashed border-brand-peach/55 bg-brand-peach/10 px-4 py-3">
                      <div className="space-y-0.5">
                        <p className="font-mono text-[0.65rem] text-muted-foreground uppercase">
                          Voucher Entitlement
                        </p>
                        <p className="font-mono text-sm font-semibold tracking-wide text-foreground">
                          SJ-849K-29VQ
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-heading text-base font-bold text-foreground">
                          ₦25,000
                        </span>
                        <HugeiconsIcon
                          icon={QrCodeIcon}
                          className="size-4 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <footer className="mt-8 flex items-center justify-between pt-2">
                  <Link
                    href="/studio?type=gift"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <span>Create a Digital Gift</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/e/atelier-gift-voucher"
                    className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Demo
                  </Link>
                </footer>
              </article>

              {/* 03 · Squeeze Pages */}
              <article className="flex flex-col justify-between bg-card p-7 sm:p-8 lg:col-span-4">
                <div className="space-y-4">
                  <span className="block font-mono text-[0.72rem] font-semibold tracking-wider text-brand-violet uppercase dark:text-purple-300">
                    03 · Squeeze &amp; Lead Page
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-heading text-xl font-bold tracking-tight">
                      Waitlists &amp; Lead Capture
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Focused opt-in pages with validated email/phone fields,
                      explicit consent logging, gated downloads, and instant CSV
                      export.
                    </p>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-border/80 bg-secondary/35 px-3.5 py-2.5 font-mono text-xs">
                    <span className="text-muted-foreground">Opt-in consent</span>
                    <span className="font-semibold text-brand-violet dark:text-purple-300">
                      20.2% conv.
                    </span>
                  </div>
                </div>

                <footer className="mt-7 pt-2">
                  <Link
                    href="/studio?type=squeeze"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <span>Build Squeeze Page</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
                  </Link>
                </footer>
              </article>

              {/* 04 · Flash Sales & Drops */}
              <article className="flex flex-col justify-between bg-card p-7 sm:p-8 lg:col-span-4">
                <div className="space-y-4">
                  <span className="block font-mono text-[0.72rem] font-semibold tracking-wider text-joy-emerald uppercase">
                    04 · Instant Commerce
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-heading text-xl font-bold tracking-tight">
                      Flash Sales &amp; Bonanzas
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Single-product drops with edition selectors, coupon codes,
                      countdown windows, seller refund disclosures, and stock
                      guards.
                    </p>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-border/80 bg-secondary/35 px-3.5 py-2.5 font-mono text-xs">
                    <span className="text-foreground font-semibold">₦38,500</span>
                    <span className="text-joy-emerald font-medium">7 left · Verified</span>
                  </div>
                </div>

                <footer className="mt-7 pt-2">
                  <Link
                    href="/studio?type=bonanza"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <span>Launch a Flash Offer</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
                  </Link>
                </footer>
              </article>

              {/* 05 · Invitations & RSVP */}
              <article className="flex flex-col justify-between bg-card p-7 sm:p-8 lg:col-span-4">
                <div className="space-y-4">
                  <span className="block font-mono text-[0.72rem] font-semibold tracking-wider text-brand uppercase">
                    05 · Events &amp; Passes
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-heading text-xl font-bold tracking-tight">
                      Invitations &amp; RSVP
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Private salons, product launches, and dinners with party
                      size limits and immediate QR entry passes issued on
                      confirmation.
                    </p>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-border/80 bg-secondary/35 px-3.5 py-2.5 font-mono text-xs">
                    <span className="text-muted-foreground">Dec 21 · 6:30 PM</span>
                    <span className="font-semibold text-brand">SJ-RSVP-402</span>
                  </div>
                </div>

                <footer className="mt-7 pt-2">
                  <Link
                    href="/studio?type=event"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <span>Design Event Invite</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
                  </Link>
                </footer>
              </article>
            </div>
          </div>
        </section>

        {/* === FULL-BLEED OBSIDIAN WORKFLOW & INFRASTRUCTURE SPEC BAND === */}
        <section
          id="trust"
          className="relative isolate overflow-hidden border-y border-white/10 bg-[#121319] py-16 text-white sm:py-24"
        >
          <div
            aria-hidden="true"
            className="bg-brand-gradient pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-85"
          />
          <div
            aria-hidden="true"
            className="bg-dark-blur pointer-events-none absolute -top-28 left-1/2 h-[30rem] w-[76rem] -translate-x-1/2 rounded-full blur-3xl opacity-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-[48rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgb(255_46_147/0.14),transparent_70%)] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="bg-noise pointer-events-none absolute inset-0 opacity-[0.11] mix-blend-overlay"
          />

          <div className="relative z-10 mx-auto w-[92%] space-y-16 lg:w-[75%]">
            {/* 4-Step Editorial Pipeline */}
            <div className="space-y-10">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl space-y-2.5">
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#ff9d57] uppercase">
                    How SendJoy Works
                  </p>
                  <h2 className="font-heading text-[clamp(1.9rem,1.25rem+2.1vw,2.9rem)] leading-[1.08] font-bold text-white">
                    From draft to verified action in four quiet steps.
                  </h2>
                </div>
                <Link
                  href="/studio"
                  className={cn(
                    buttonVariants({ variant: "brand", size: "default" }),
                    "w-fit rounded-full px-5 font-semibold"
                  )}
                >
                  <span>Open Studio</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    className="size-4"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <ol className="grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
                {ENGINE_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="space-y-3 py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={cn("size-2 rounded-full", item.dot)}
                      />
                      <span className={cn("font-mono text-xs font-semibold", item.color)}>
                        Step {item.step}
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Infrastructure & Trust Specification */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="space-y-3 lg:col-span-4">
                <p className="font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  Reliability &amp; Payments
                </p>
                <h3 className="font-heading text-2xl font-bold tracking-tight text-white">
                  Built for links that convert and settle cleanly.
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Every checkout, redemption, and opt-in follows predictable
                  server-side guarantees with zero lock-in.
                </p>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
                {TRUST_SPECS.map((spec) => (
                  <div
                    key={spec.title}
                    className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <div className="space-y-1 sm:col-span-5">
                      <h4 className="font-heading text-base font-semibold text-white">
                        {spec.title}
                      </h4>
                      <p className={cn("font-mono text-xs font-medium", spec.statusColor)}>
                        {spec.status}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-300/85 sm:col-span-7">
                      {spec.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* === ARCHITECTURAL PRICING MATRIX === */}
        <section id="pricing" className="py-16 sm:py-24">
          <div className="mx-auto w-[92%] lg:w-[75%]">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-2.5">
                <p className="font-mono text-xs font-semibold tracking-wider text-brand uppercase">
                  Plans &amp; Packaging
                </p>
                <h2 className="font-heading text-[clamp(2rem,1.25rem+2.2vw,3rem)] leading-[1.08] font-bold">
                  Start free. Scale when campaigns grow.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                Test the full Studio immediately. Tier limits scale alongside
                delivery volume and payment telemetry.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-3">
              {PLANS.map((plan) => (
                <article
                  key={plan.name}
                  className={cn(
                    "relative flex flex-col justify-between p-7 sm:p-8",
                    plan.featured
                      ? "bg-card shadow-[inset_0_2px_0_0_var(--brand)]"
                      : "bg-card"
                  )}
                >
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-heading text-lg font-semibold text-foreground">
                          {plan.name}
                        </h3>
                        {plan.featured && (
                          <span className="font-mono text-[0.7rem] font-semibold text-brand uppercase">
                            Most Popular
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline gap-2.5">
                        <span className="font-heading text-3xl font-bold text-foreground">
                          {plan.price}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {plan.cadence}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {plan.description}
                      </p>
                    </div>

                    <dl className="space-y-2 border-y border-border/70 py-4 text-xs">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted-foreground">Best for</dt>
                        <dd className="text-right font-medium text-foreground">
                          {plan.bestFor}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted-foreground">Delivery</dt>
                        <dd className="text-right font-mono text-[0.72rem] text-foreground">
                          {plan.distribution}
                        </dd>
                      </div>
                    </dl>

                    <ul className="space-y-2.5 text-sm text-foreground/90">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <HugeiconsIcon
                            icon={CheckmarkCircle02Icon}
                            className={cn(
                              "mt-0.5 size-4 shrink-0",
                              plan.featured ? "text-brand" : "text-muted-foreground"
                            )}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <Link
                      href={plan.href}
                      className={cn(
                        buttonVariants({
                          variant: plan.featured ? "brand" : "outline",
                          size: "lg",
                        }),
                        "w-full rounded-full font-semibold"
                      )}
                    >
                      <span>{plan.cta}</span>
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        className="size-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* === EDITORIAL SPLIT CLOSING CTA === */}
        <section className="pb-20 sm:pb-24">
          <div className="mx-auto w-[92%] lg:w-[75%]">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 sm:p-12">
              <div
                aria-hidden="true"
                className="bg-brand-gradient pointer-events-none absolute inset-y-0 left-0 w-1"
              />

              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl space-y-2.5">
                  <p className="font-mono text-xs font-semibold tracking-wider text-brand uppercase">
                    Ready to launch
                  </p>
                  <h2 className="font-heading text-[clamp(1.75rem,1.25rem+1.8vw,2.6rem)] leading-[1.1] font-bold">
                    Create something worth opening today.
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Open the Studio, choose an outcome, and preview your mobile
                    and desktop recipient link live.
                  </p>
                </div>

                <div className="flex flex-col items-start gap-4 lg:items-end">
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href="/studio"
                      className={cn(
                        buttonVariants({ variant: "brand", size: "xl" }),
                        "px-7"
                      )}
                    >
                      <span>Open Studio</span>
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        className="size-4"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href="/signin"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "xl" })
                      )}
                    >
                      <span>Sign In</span>
                    </Link>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span>Jump straight to:</span>
                    {[
                      { label: "Greeting", href: "/studio?type=greeting" },
                      { label: "Gift", href: "/studio?type=gift" },
                      { label: "Squeeze", href: "/studio?type=squeeze" },
                      { label: "Flash Sale", href: "/studio?type=bonanza" },
                      { label: "RSVP", href: "/studio?type=event" },
                    ].map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="font-medium text-foreground underline-offset-4 hover:text-brand hover:underline"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
