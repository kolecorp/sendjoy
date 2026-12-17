import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AnalyticsUpIcon,
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  CheckmarkCircle02Icon,
  GiftIcon,
  Layers01Icon,
  Mail01Icon,
  QrCodeIcon,
  Rocket01Icon,
  Shield01Icon,
  ShoppingBag01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { SiteHeader } from "@/components/sendjoy/site-header";
import { SiteFooter } from "@/components/sendjoy/site-footer";
import { HeroShowcase } from "@/components/sendjoy/hero-showcase";

const ENGINE_STEPS = [
  {
    step: "01",
    title: "Choose the outcome",
    description:
      "Start from what should happen next: a greeting reveal, a redeemable gift, a lead capture, or a checkout.",
  },
  {
    step: "02",
    title: "Shape it in Studio",
    description:
      "Refine typography, animations, copy, media, variants, and timing in a calm workspace that autosaves.",
  },
  {
    step: "03",
    title: "Verify mobile & desktop",
    description:
      "Preview the exact recipient surface before publishing — crisp on mid-range mobile devices and slow links.",
  },
  {
    step: "04",
    title: "Publish & measure",
    description:
      "Distribute via clean URL, scheduled email, WhatsApp share sheet, or print-ready QR and track conversions.",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    cadence: "personal & testing",
    description:
      "Publish polished one-to-one greetings and simple squeeze pages with zero setup friction.",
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
    cadence: "hosts & independent sellers",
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
    cadence: "brands & organizations",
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
        {/* === HERO: ARCHITECTURAL EDITORIAL + SUBTLE SPOTLIGHT + FILM NOISE === */}
        <section className="relative overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[68rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,oklch(0.5_0_0/0.06),transparent_68%)] blur-2xl dark:bg-[radial-gradient(ellipse_at_center,oklch(1_0_0/0.07),transparent_68%)]"
          />
          <div
            aria-hidden="true"
            className="bg-grid-hairline pointer-events-none absolute inset-x-0 top-0 h-[36rem] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_15%,#000_25%,transparent_80%)]"
          />
          <div
            aria-hidden="true"
            className="bg-noise pointer-events-none absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
          />

          <div className="relative z-10 mx-auto w-[92%] text-center lg:w-[75%]">
            <h1 className="mx-auto max-w-4xl font-heading text-[clamp(2.9rem,1.45rem+4.8vw,5.25rem)] leading-[1.01] font-bold tracking-[-0.036em] text-foreground">
              Make a single link{" "}
              <span className="text-muted-foreground">feel unforgettable.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Build interactive greetings, redeemable gifts, lead-capture squeeze
              pages, and instant-commerce offers — in one calm studio.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/studio"
                className={cn(
                  buttonVariants({ variant: "default", size: "xl" }),
                  "shadow-xs"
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
                href="/e/holiday-spark"
                className={cn(
                  buttonVariants({ variant: "outline", size: "xl" }),
                  "backdrop-blur-md"
                )}
              >
                <span>Open Live Experience</span>
              </Link>
            </div>
          </div>

          <div className="relative z-10 mx-auto mt-14 w-[92%] sm:mt-18 lg:w-[75%]">
            <HeroShowcase />
          </div>
        </section>

        {/* === ASYMMETRIC ARCHITECTURAL BENTO === */}
        <section id="experiences" className="py-16 sm:py-24">
          <div className="mx-auto w-[92%] lg:w-[75%]">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-3">
                <p className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  One Engine · Five Outcomes
                </p>
                <h2 className="font-heading text-[clamp(2rem,1.25rem+2.3vw,3.1rem)] leading-[1.08] font-bold">
                  Designed around what you want the link to achieve.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                No maze of disconnected tools. Pick the outcome and SendJoy
                reveals only the controls that matter.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-7 sm:p-9 lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-foreground/[0.03] blur-3xl dark:bg-white/[0.05]"
                />
                <div
                  aria-hidden="true"
                  className="bg-noise pointer-events-none absolute inset-0 opacity-[0.02] dark:opacity-[0.035]"
                />

                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-secondary text-foreground">
                      <HugeiconsIcon icon={Mail01Icon} className="size-5" aria-hidden="true" />
                    </span>
                    <Badge variant="outline">Personal &amp; Corporate</Badge>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                      Greeting Studio
                    </h3>
                    <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Craft seasonal greetings, milestones, and company-wide
                      appreciation links with animated reveals, voice notes,
                      photos, countdowns, and merge fields.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                    {["Animation library", "Voice & video clips", "Personalization tokens"].map(
                      (pill) => (
                        <div
                          key={pill}
                          className="rounded-xl bg-secondary/60 px-3 py-2 text-xs font-medium text-foreground"
                        >
                          {pill}
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div className="relative z-10 mt-8 flex items-center justify-between border-t border-border/70 pt-5">
                  <Link
                    href="/studio?type=greeting"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-opacity hover:opacity-75"
                  >
                    <span>Open Greeting Studio</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
                  </Link>
                  <span className="font-mono text-xs text-muted-foreground">
                    1-to-1 or CSV bulk
                  </span>
                </div>
              </div>

              <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-7 sm:p-9 lg:col-span-5">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-secondary text-foreground">
                      <HugeiconsIcon icon={GiftIcon} className="size-5" aria-hidden="true" />
                    </span>
                    <Badge variant="outline">Vouchers &amp; QR</Badge>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading text-2xl font-bold tracking-tight">
                      Digital Gifting
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Send fixed-value gift cards with unguessable redemption
                      codes, QR validation, scheduled drops, and single-use
                      protection.
                    </p>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl bg-secondary/50 px-4 py-3">
                    <div>
                      <p className="font-mono text-[0.65rem] text-muted-foreground uppercase">
                        Sample Voucher
                      </p>
                      <p className="font-mono text-sm font-semibold text-foreground">
                        SJ-849K-29VQ
                      </p>
                    </div>
                    <Badge variant="secondary">₦25,000</Badge>
                  </div>
                </div>

                <div className="mt-8 border-t border-border/70 pt-5">
                  <Link
                    href="/studio?type=gift"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-opacity hover:opacity-75"
                  >
                    <span>Create a Digital Gift</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-7 sm:p-9 lg:col-span-5">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-secondary text-foreground">
                      <HugeiconsIcon icon={Rocket01Icon} className="size-5" aria-hidden="true" />
                    </span>
                    <Badge variant="outline">Lead Capture</Badge>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading text-2xl font-bold tracking-tight">
                      Squeeze Pages
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Publish focused waitlist, registration, and newsletter
                      pages with validated fields, consent capture, UTM
                      attribution, and CSV export.
                    </p>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl bg-secondary/50 px-4 py-3 font-mono text-xs">
                    <span className="text-muted-foreground">Avg. form conversion</span>
                    <span className="font-semibold text-foreground">20.2%</span>
                  </div>
                </div>

                <div className="mt-8 border-t border-border/70 pt-5">
                  <Link
                    href="/studio?type=squeeze"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-opacity hover:opacity-75"
                  >
                    <span>Build Squeeze Page</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-7 sm:p-9 lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -bottom-24 size-72 rounded-full bg-foreground/[0.03] blur-3xl dark:bg-white/[0.05]"
                />

                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-secondary text-foreground">
                      <HugeiconsIcon
                        icon={ShoppingBag01Icon}
                        className="size-5"
                        aria-hidden="true"
                      />
                    </span>
                    <Badge variant="outline">Instant Commerce</Badge>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                      Flash Sales &amp; Bonanza Offers
                    </h3>
                    <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Turn a shareable link into a focused product drop with
                      variants, countdown timers, server-side stock checks,
                      transparent seller disclosures, and verified checkout.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                    {["Idempotent orders", "Server stock guard", "Clear refund terms"].map(
                      (pill) => (
                        <div
                          key={pill}
                          className="rounded-xl bg-secondary/60 px-3 py-2 text-xs font-medium text-foreground"
                        >
                          {pill}
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div className="relative z-10 mt-8 flex items-center justify-between border-t border-border/70 pt-5">
                  <Link
                    href="/studio?type=bonanza"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-opacity hover:opacity-75"
                  >
                    <span>Launch a Flash Offer</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
                  </Link>
                  <span className="font-mono text-xs text-muted-foreground">
                    Monnify-ready abstraction
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* === ARCHITECTURAL MONOCHROME DARK ENGINE BAND === */}
        <section id="trust" className="py-8">
          <div className="relative mx-auto w-[92%] overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#0d0d0f] px-6 py-16 text-white sm:px-12 sm:py-24 lg:w-[75%]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,oklch(1_0_0/0.07),transparent_65%)] blur-3xl"
            />
            <div
              aria-hidden="true"
              className="bg-grid-hairline pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000_20%,transparent_85%)]"
            />
            <div
              aria-hidden="true"
              className="bg-noise pointer-events-none absolute inset-0 opacity-[0.045]"
            />

            <div className="relative z-10 space-y-16">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl space-y-3">
                  <p className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase">
                    Architecture &amp; Workflow
                  </p>
                  <h2 className="font-heading text-[clamp(2rem,1.25rem+2.3vw,3.15rem)] leading-[1.08] font-bold text-white">
                    From idea to verified action in four quiet steps.
                  </h2>
                </div>
                <Link
                  href="/studio"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "w-fit rounded-full border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                  )}
                >
                  <HugeiconsIcon
                    icon={AnalyticsUpIcon}
                    className="size-4 text-zinc-300"
                    aria-hidden="true"
                  />
                  <span>Try the Studio</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    className="size-4"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-8 border-y border-white/10 py-10 sm:grid-cols-2 lg:grid-cols-4">
                {ENGINE_STEPS.map((item) => (
                  <div key={item.step} className="space-y-3">
                    <span className="inline-block font-mono text-xs font-semibold text-zinc-400">
                      {item.step}
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-2.5">
                  <HugeiconsIcon
                    icon={Shield01Icon}
                    className="size-5 text-zinc-200"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-base font-semibold text-white">
                    Server-Verified Fiat Rails
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    Built behind a payment-provider abstraction (Monnify
                    candidate) with signed webhooks and idempotent order creation.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-2.5">
                  <HugeiconsIcon
                    icon={Layers01Icon}
                    className="size-5 text-zinc-200"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-base font-semibold text-white">
                    Planned Stablecoin Support
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    Solana-compatible payment rails are scoped for a later
                    phase following legal, custody, and reconciliation review.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-2.5">
                  <HugeiconsIcon
                    icon={QrCodeIcon}
                    className="size-5 text-zinc-200"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-base font-semibold text-white">
                    Consent &amp; Graceful Degradation
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    Published links stay fast and available even if non-essential
                    analytics are busy. Marketing consent is explicitly logged.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* === PRICING === */}
        <section id="pricing" className="py-20 sm:py-28">
          <div className="mx-auto w-[92%] lg:w-[75%]">
            <div className="mx-auto max-w-2xl text-center space-y-3">
              <p className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Packaging Preview
              </p>
              <h2 className="font-heading text-[clamp(2rem,1.25rem+2.2vw,3rem)] leading-[1.08] font-bold">
                Start free. Scale when campaigns grow.
              </h2>
              <p className="text-base text-muted-foreground">
                Every creator can test the core engine immediately. Final tier
                limits adjust alongside payment and delivery telemetry.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={cn(
                    "relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-card p-7 sm:p-8",
                    plan.featured
                      ? "border-foreground/30 shadow-sm"
                      : "border-border"
                  )}
                >
                  <div className="relative z-10 space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-lg font-semibold text-foreground">
                        {plan.name}
                      </span>
                      {plan.featured && <Badge variant="default">Recommended</Badge>}
                    </div>

                    <div className="flex items-baseline gap-2">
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

                    <ul className="space-y-3 border-t border-border/70 pt-5 text-sm text-foreground/90">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <HugeiconsIcon
                            icon={CheckmarkCircle02Icon}
                            className="mt-0.5 size-4 shrink-0 text-foreground"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-8">
                    <Link
                      href={plan.href}
                      className={cn(
                        buttonVariants({
                          variant: plan.featured ? "default" : "outline",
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
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === CLOSING HORIZON CTA === */}
        <section className="relative overflow-hidden border-t border-border/70 py-20 sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/2 h-80 w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,oklch(0.5_0_0/0.05),transparent_68%)] blur-2xl dark:bg-[radial-gradient(ellipse_at_center,oklch(1_0_0/0.06),transparent_68%)]"
          />
          <div
            aria-hidden="true"
            className="bg-noise pointer-events-none absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
          />

          <div className="relative z-10 mx-auto w-[92%] max-w-3xl text-center lg:w-[75%]">
            <h2 className="font-heading text-[clamp(2rem,1.3rem+2.2vw,3.1rem)] leading-[1.08] font-bold">
              Ready to create something worth opening?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
              Jump into the interactive Studio, customize your first experience,
              and preview both mobile and desktop layouts live.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/studio"
                className={cn(
                  buttonVariants({ variant: "default", size: "xl" })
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
                <span>Sign In to Workspace</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
