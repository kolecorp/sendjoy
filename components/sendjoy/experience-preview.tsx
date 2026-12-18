"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Copy01Icon,
  GiftIcon,
  Image01Icon,
  LockIcon,
  Mail01Icon,
  QrCodeIcon,
  Rocket01Icon,
  Shield01Icon,
  ShoppingBag01Icon,
  SparklesIcon,
  Tick02Icon,
  Ticket01Icon,
  VolumeHighIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  EXPERIENCE_TYPE_META,
  STUDIO_TEMPLATES,
  type ExperienceAccent,
  type ExperienceConfig,
  type RevealAnimation,
} from "@/lib/experiences";

const ACCENT_STYLES: Record<
  ExperienceAccent,
  {
    pill: string;
    sealBg: string;
    cta: string;
    coverGlow: string;
    topBar: string;
  }
> = {
  spectrum: {
    pill: "bg-brand-soft text-brand-soft-foreground border-transparent",
    sealBg: "bg-brand-gradient text-white",
    cta: "bg-brand text-brand-foreground shadow-xs hover:bg-brand/90",
    coverGlow:
      "bg-[radial-gradient(ellipse_at_top_right,rgb(255_46_147/0.22),transparent_70%)]",
    topBar: "bg-brand-gradient",
  },
  obsidian: {
    pill: "bg-secondary text-secondary-foreground border-transparent",
    sealBg: "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950",
    cta: "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200",
    coverGlow:
      "bg-[radial-gradient(ellipse_at_top_right,oklch(0.95_0_0/0.08),transparent_70%)]",
    topBar: "bg-foreground/30",
  },
  sunset: {
    pill: "bg-brand-peach/20 text-foreground border-transparent",
    sealBg: "bg-brand-peach text-zinc-950",
    cta: "bg-brand-peach text-zinc-950 hover:bg-brand-peach/90",
    coverGlow:
      "bg-[radial-gradient(ellipse_at_top_right,rgb(255_157_87/0.24),transparent_70%)]",
    topBar: "bg-brand-peach",
  },
  orchid: {
    pill: "bg-brand-violet/15 text-brand-violet border-transparent dark:text-purple-200",
    sealBg: "bg-[#7b22ce] text-white",
    cta: "bg-[#7b22ce] text-white hover:bg-[#6d1cb9]",
    coverGlow:
      "bg-[radial-gradient(ellipse_at_top_right,rgb(152_40_245/0.22),transparent_70%)]",
    topBar: "bg-brand-violet",
  },
};

const ANIMATION_CLASS: Record<RevealAnimation, string> = {
  envelope: "sj-anim-envelope",
  confetti: "sj-anim-confetti",
  curtain: "sj-anim-curtain",
  flip: "sj-anim-flip",
  fade: "sj-anim-fade",
};

interface ExperiencePreviewProps {
  config: ExperienceConfig;
  viewport?: "mobile" | "desktop";
  interactive?: boolean;
  defaultRevealed?: boolean;
  className?: string;
}

export function ExperiencePreview({
  config,
  viewport = "mobile",
  interactive = true,
  defaultRevealed = false,
  className,
}: ExperiencePreviewProps) {
  const accent = ACCENT_STYLES[config.accent] ?? ACCENT_STYLES.spectrum;
  const isWide = viewport === "desktop";
  const templateMeta = STUDIO_TEMPLATES.find((t) => t.id === config.templateId);
  const animClass = ANIMATION_CLASS[config.animation];

  const [revealed, setRevealed] = React.useState(defaultRevealed);
  const [replySent, setReplySent] = React.useState(false);
  const [copiedCode, setCopiedCode] = React.useState(false);

  // Squeeze form state
  const [leadName, setLeadName] = React.useState("");
  const [leadEmail, setLeadEmail] = React.useState("");
  const [leadPhone, setLeadPhone] = React.useState("");
  const [leadCompany, setLeadCompany] = React.useState("");
  const [leadConsent, setLeadConsent] = React.useState(true);
  const [leadError, setLeadError] = React.useState<string | null>(null);
  const [leadSubmitted, setLeadSubmitted] = React.useState(false);

  // Bonanza checkout state
  const [selectedVariant, setSelectedVariant] = React.useState(
    config.variants?.[0] ?? "Standard"
  );
  const [couponInput, setCouponInput] = React.useState("");
  const [couponApplied, setCouponApplied] = React.useState(false);
  const [orderCompleted, setOrderCompleted] = React.useState(false);

  // Event RSVP state
  const [rsvpName, setRsvpName] = React.useState("");
  const [rsvpEmail, setRsvpEmail] = React.useState("");
  const [rsvpGuests, setRsvpGuests] = React.useState(1);
  const [rsvpError, setRsvpError] = React.useState<string | null>(null);
  const [rsvpConfirmed, setRsvpConfirmed] = React.useState(false);

  const handleCopyCode = async () => {
    if (!config.voucherCode) return;
    try {
      await navigator.clipboard.writeText(config.voucherCode);
    } catch {
      // Ignore clipboard failures
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!interactive) return;
    const trimmedName = leadName.trim();
    const trimmedEmail = leadEmail.trim();
    if (!trimmedName) {
      setLeadError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setLeadError("Please enter a valid email address.");
      return;
    }
    if (!leadConsent) {
      setLeadError("Please confirm consent so we can send your confirmation.");
      return;
    }
    setLeadError(null);
    setLeadSubmitted(true);
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!interactive) return;
    if (!rsvpName.trim()) {
      setRsvpError("Please enter your name for the guestlist.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rsvpEmail.trim())) {
      setRsvpError("Please enter a valid email address.");
      return;
    }
    setRsvpError(null);
    setRsvpConfirmed(true);
  };

  const typeIcon =
    config.type === "greeting"
      ? Mail01Icon
      : config.type === "gift"
        ? GiftIcon
        : config.type === "squeeze"
          ? Rocket01Icon
          : config.type === "bonanza"
            ? ShoppingBag01Icon
            : Ticket01Icon;

  const senderInitials = config.senderName
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <article
      aria-label={`${EXPERIENCE_TYPE_META[config.type].label} preview`}
      className={cn(
        "relative flex flex-col overflow-hidden rounded-3xl border border-border/80 bg-card text-card-foreground shadow-[0_28px_80px_-28px_rgb(0,0,0,0.12)] transition-all dark:shadow-[0_28px_80px_-28px_rgb(0,0,0,0.92)]",
        isWide ? "w-full" : "mx-auto w-full max-w-[23.5rem]",
        className
      )}
    >
      {/* Accent Top Hairline */}
      <div aria-hidden="true" className={cn("h-1 w-full", accent.topBar)} />

      {/* Clean Top URL Bar */}
      <div className="flex items-center justify-between gap-3 bg-secondary/45 px-5 py-2.5 text-xs text-muted-foreground">
        <div className="flex min-w-0 items-center gap-2">
          <HugeiconsIcon icon={LockIcon} className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate font-mono text-[0.72rem]">
            sendjoy.app/e/{config.slug || "preview"}
          </span>
        </div>
        <span className="font-mono text-[0.68rem] text-muted-foreground">
          {EXPERIENCE_TYPE_META[config.type].shortLabel}
        </span>
      </div>

      {/* Visual Template Hero Strip */}
      <div
        className={cn(
          "relative overflow-hidden px-6 pt-6 pb-5 sm:px-8",
          templateMeta ? templateMeta.gradientClass : "bg-secondary/35"
        )}
      >
        <div
          aria-hidden="true"
          className={cn("pointer-events-none absolute inset-0", accent.coverGlow)}
        />
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none absolute inset-0 opacity-[0.06]"
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-white/15 font-heading text-xs font-bold backdrop-blur-sm">
              {senderInitials || "SJ"}
            </span>
            <div className="leading-tight">
              <p className="text-xs font-semibold">{config.senderName}</p>
              <p className="text-[0.72rem] opacity-80">{config.categoryLabel}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {config.mediaType !== "none" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[0.68rem] backdrop-blur-sm">
                <HugeiconsIcon
                  icon={config.mediaType === "voice" ? VolumeHighIcon : Image01Icon}
                  className="size-3"
                  aria-hidden="true"
                />
                <span className="capitalize">{config.mediaType}</span>
              </span>
            )}
            {config.showCountdown && config.countdownLabel && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[0.7rem] backdrop-blur-sm">
                <HugeiconsIcon icon={Clock01Icon} className="size-3" aria-hidden="true" />
                <span>{config.countdownLabel}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div
        className={cn(
          "flex-1 p-6",
          isWide
            ? "grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start sm:p-8"
            : "flex flex-col gap-6"
        )}
      >
        {/* Left Editorial Column */}
        <div className={cn("space-y-4", isWide && "md:col-span-6")}>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
              accent.pill
            )}
          >
            <HugeiconsIcon icon={typeIcon} className="size-3.5" aria-hidden="true" />
            <span>{EXPERIENCE_TYPE_META[config.type].shortLabel}</span>
          </span>

          <div className="space-y-2.5">
            <h3
              className={cn(
                "font-heading font-bold tracking-tight text-foreground",
                isWide
                  ? "text-2xl leading-[1.1] sm:text-[1.8rem]"
                  : "text-2xl leading-[1.15]"
              )}
            >
              {config.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {config.subtitle}
            </p>
          </div>

          {config.type === "squeeze" &&
            config.benefits &&
            config.benefits.length > 0 && (
              <ul className="space-y-2.5 pt-2 text-sm text-foreground">
                {config.benefits.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      className="mt-0.5 size-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

          {config.type === "bonanza" && (
            <div className="space-y-3 pt-1">
              <div className="flex items-baseline justify-between gap-3 rounded-2xl bg-secondary/50 px-4 py-3.5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-heading text-2xl font-bold text-foreground">
                    {config.price || "₦38,500"}
                  </span>
                  {config.compareAtPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      {config.compareAtPrice}
                    </span>
                  )}
                </div>
                {typeof config.stockRemaining === "number" && (
                  <Badge variant="brand" className="font-mono">
                    {orderCompleted
                      ? `${Math.max(0, config.stockRemaining - 1)} left`
                      : `${config.stockRemaining} left`}
                  </Badge>
                )}
              </div>

              {config.sellerDisclosure && (
                <p className="flex items-start gap-1.5 text-[0.72rem] leading-relaxed text-muted-foreground">
                  <HugeiconsIcon
                    icon={Shield01Icon}
                    className="mt-0.5 size-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{config.sellerDisclosure}</span>
                </p>
              )}
            </div>
          )}

          {config.type === "gift" && (
            <div className="rounded-2xl bg-secondary/50 p-4 space-y-1.5">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[0.68rem] text-muted-foreground uppercase">
                  Gift Value
                </span>
                <span className="font-heading text-2xl font-bold text-foreground">
                  {config.giftValue || "₦25,000"}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Prepared for{" "}
                <span className="font-medium text-foreground">
                  {config.recipientName}
                </span>
                {config.singleUseOnly !== false ? " · One-time redemption" : " · Multi-use"}
              </p>
            </div>
          )}

          {config.type === "event" && (
            <div className="space-y-2 rounded-2xl bg-secondary/50 p-4 text-xs">
              <div className="flex items-center gap-2 font-medium text-foreground">
                <HugeiconsIcon icon={Calendar03Icon} className="size-4 text-brand" aria-hidden="true" />
                <span>{config.eventDate || "Dec 21, 2026 · 6:30 PM"}</span>
              </div>
              <p className="text-muted-foreground">
                {config.eventVenue || "Victoria Island · Lagos"}
              </p>
            </div>
          )}
        </div>

        {/* Right Interactive Column */}
        <div className={cn(isWide && "md:col-span-6")}>
          {/* GREETING */}
          {config.type === "greeting" && (
            <div>
              {!revealed ? (
                <div className="rounded-2xl bg-secondary/45 p-6 text-center space-y-4">
                  <div
                    className={cn(
                      "mx-auto flex size-12 items-center justify-center rounded-full",
                      accent.sealBg
                    )}
                  >
                    <HugeiconsIcon icon={SparklesIcon} className="size-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-[0.68rem] font-medium tracking-wider text-muted-foreground uppercase">
                      Prepared for {config.recipientName || "You"}
                    </p>
                    <p className="text-sm text-foreground">
                      Tap below to trigger the {config.animation} reveal
                    </p>
                  </div>
                  <Button
                    type="button"
                    onClick={() => interactive && setRevealed(true)}
                    className={cn("w-full rounded-full min-h-10 font-semibold", accent.cta)}
                  >
                    {config.ctaLabel}
                  </Button>
                </div>
              ) : (
                <div className={cn("space-y-4 rounded-2xl bg-secondary/45 p-6", animClass)}>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Dear {config.recipientName || "Friend"},</span>
                    <Badge variant="brand">Opened</Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground">
                    {config.message}
                  </p>
                  {config.secretNote && (
                    <div className="rounded-xl bg-brand-soft/65 px-3.5 py-2.5 text-xs text-brand-soft-foreground">
                      <span className="font-semibold">Secret Note: </span>
                      {config.secretNote}
                    </div>
                  )}
                  <p className="font-heading text-sm font-semibold text-foreground">
                    — {config.senderName}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Button
                      type="button"
                      size="sm"
                      variant={replySent ? "secondary" : "default"}
                      onClick={() => setReplySent(true)}
                      className="rounded-full"
                    >
                      <HugeiconsIcon
                        icon={replySent ? Tick02Icon : SparklesIcon}
                        className="size-3.5"
                        aria-hidden="true"
                      />
                      <span>{replySent ? "Appreciation sent" : "Send a thank-you"}</span>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setRevealed(false);
                        setReplySent(false);
                      }}
                      className="rounded-full"
                    >
                      Replay
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* DIGITAL GIFT */}
          {config.type === "gift" && (
            <div className="space-y-4 rounded-2xl bg-secondary/45 p-6">
              <p className="text-sm leading-relaxed text-foreground">
                {config.message}
              </p>

              {!revealed ? (
                <Button
                  type="button"
                  onClick={() => interactive && setRevealed(true)}
                  className={cn("w-full rounded-full min-h-10 font-semibold", accent.cta)}
                >
                  <HugeiconsIcon icon={GiftIcon} className="size-4" aria-hidden="true" />
                  <span>{config.ctaLabel}</span>
                </Button>
              ) : (
                <div className={cn("space-y-3 rounded-xl bg-background/90 p-4", animClass)}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[0.68rem] font-medium text-muted-foreground uppercase tracking-wider">
                        Redemption code
                      </p>
                      <p className="font-mono text-base font-semibold tracking-wide text-foreground">
                        {config.voucherCode || "SJ-849K-29VQ"}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="secondary"
                        onClick={handleCopyCode}
                        aria-label="Copy voucher code"
                      >
                        <HugeiconsIcon
                          icon={copiedCode ? Tick02Icon : Copy01Icon}
                          className="size-3.5"
                        />
                      </Button>
                      <span
                        className="flex size-8 items-center justify-center rounded-md bg-secondary text-foreground"
                        title="Scannable merchant QR ready"
                      >
                        <HugeiconsIcon icon={QrCodeIcon} className="size-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <p role="status" className="text-xs text-muted-foreground">
                    {copiedCode
                      ? "Voucher code copied to clipboard."
                      : "Present this code or QR at checkout to redeem."}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* SQUEEZE PAGE */}
          {config.type === "squeeze" && (
            <div className="rounded-2xl bg-secondary/45 p-6">
              {!leadSubmitted ? (
                <form onSubmit={handleLeadSubmit} noValidate className="space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor={`lead-name-${config.slug}`} className="text-xs font-medium">
                      Full name
                    </Label>
                    <Input
                      id={`lead-name-${config.slug}`}
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Adaeze Okafor"
                      value={leadName}
                      onChange={(e) => {
                        setLeadName(e.target.value);
                        if (leadError) setLeadError(null);
                      }}
                      aria-invalid={leadError?.includes("name") ? true : undefined}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor={`lead-email-${config.slug}`} className="text-xs font-medium">
                      Email address
                    </Label>
                    <Input
                      id={`lead-email-${config.slug}`}
                      name="email"
                      type="email"
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder="adaeze@company.com"
                      value={leadEmail}
                      onChange={(e) => {
                        setLeadEmail(e.target.value);
                        if (leadError) setLeadError(null);
                      }}
                      aria-invalid={leadError?.includes("email") ? true : undefined}
                    />
                  </div>
                  {config.collectCompany && (
                    <div className="space-y-1.5">
                      <Label htmlFor={`lead-company-${config.slug}`} className="text-xs font-medium">
                        Company (optional)
                      </Label>
                      <Input
                        id={`lead-company-${config.slug}`}
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        placeholder="Studio Kora"
                        value={leadCompany}
                        onChange={(e) => setLeadCompany(e.target.value)}
                      />
                    </div>
                  )}
                  {config.collectPhone && (
                    <div className="space-y-1.5">
                      <Label htmlFor={`lead-phone-${config.slug}`} className="text-xs font-medium">
                        Phone / WhatsApp
                      </Label>
                      <Input
                        id={`lead-phone-${config.slug}`}
                        name="tel"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+234 800 000 0000"
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                      />
                    </div>
                  )}
                  <label className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground cursor-pointer">
                    <input
                      type="checkbox"
                      checked={leadConsent}
                      onChange={(e) => {
                        setLeadConsent(e.target.checked);
                        if (leadError) setLeadError(null);
                      }}
                      className="mt-0.5 size-4 rounded border-input"
                    />
                    <span>
                      {config.consentText ||
                        "I agree to receive updates related to this experience."}
                    </span>
                  </label>

                  {leadError && (
                    <p role="alert" className="text-xs font-medium text-destructive">
                      {leadError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    className={cn("w-full rounded-full min-h-10 font-semibold", accent.cta)}
                  >
                    {config.ctaLabel}
                  </Button>
                </form>
              ) : (
                <div
                  role="status"
                  className={cn("rounded-xl bg-brand-soft/65 p-4 space-y-2", animClass)}
                >
                  <div className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      className="size-4 text-brand"
                      aria-hidden="true"
                    />
                    <span>Spot reserved for {leadName}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {config.submitOutcome === "gated-download"
                      ? "Gated resource unlocked & dispatched to "
                      : "Confirmation sent to "}
                    <span className="font-mono">{leadEmail}</span>.
                  </p>
                  <Button
                    type="button"
                    size="xs"
                    variant="secondary"
                    onClick={() => {
                      setLeadSubmitted(false);
                      setLeadName("");
                      setLeadEmail("");
                    }}
                  >
                    Submit another response
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* BONANZA / FLASH SALE */}
          {config.type === "bonanza" && (
            <div className="space-y-4 rounded-2xl bg-secondary/45 p-6">
              {config.variants && config.variants.length > 0 && (
                <fieldset className="space-y-2">
                  <legend className="text-xs font-medium text-muted-foreground">
                    Select edition
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {config.variants.map((variant) => {
                      const active = selectedVariant === variant;
                      return (
                        <button
                          key={variant}
                          type="button"
                          onClick={() => interactive && setSelectedVariant(variant)}
                          aria-pressed={active}
                          className={cn(
                            "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                            active
                              ? "bg-primary text-primary-foreground"
                              : "bg-background/80 text-foreground hover:bg-background"
                          )}
                        >
                          {variant}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {config.couponCode && !orderCompleted && (
                <div className="flex items-center gap-2">
                  <Input
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder={`Coupon (try ${config.couponCode})`}
                    aria-label="Coupon code"
                    className="font-mono text-xs uppercase"
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      if (
                        couponInput.trim().toUpperCase() ===
                        config.couponCode?.toUpperCase()
                      ) {
                        setCouponApplied(true);
                      }
                    }}
                  >
                    {couponApplied ? "Applied" : "Apply"}
                  </Button>
                </div>
              )}

              {!orderCompleted ? (
                <Button
                  type="button"
                  onClick={() => interactive && setOrderCompleted(true)}
                  className={cn("w-full rounded-full min-h-10 font-semibold", accent.cta)}
                >
                  <HugeiconsIcon icon={ShoppingBag01Icon} className="size-4" aria-hidden="true" />
                  <span>
                    {config.ctaLabel} · {config.price || "₦38,500"}
                    {couponApplied ? " (-10%)" : ""}
                  </span>
                </Button>
              ) : (
                <div
                  role="status"
                  className={cn("rounded-xl bg-brand-soft/65 p-4 space-y-2", animClass)}
                >
                  <div className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      className="size-4 text-brand"
                      aria-hidden="true"
                    />
                    <span>Checkout verified (Demo)</span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Order <span className="font-mono">ORD-9042</span> created idempotently for{" "}
                    <span className="font-medium text-foreground">{selectedVariant}</span>.
                  </p>
                  <Button
                    type="button"
                    size="xs"
                    variant="secondary"
                    onClick={() => setOrderCompleted(false)}
                  >
                    Reset checkout demo
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* EVENTS & RSVP */}
          {config.type === "event" && (
            <div className="rounded-2xl bg-secondary/45 p-6">
              {!rsvpConfirmed ? (
                <form onSubmit={handleRsvpSubmit} noValidate className="space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor={`rsvp-name-${config.slug}`} className="text-xs font-medium">
                      Attendee name
                    </Label>
                    <Input
                      id={`rsvp-name-${config.slug}`}
                      placeholder="Tunde Bakare"
                      value={rsvpName}
                      onChange={(e) => {
                        setRsvpName(e.target.value);
                        if (rsvpError) setRsvpError(null);
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor={`rsvp-email-${config.slug}`} className="text-xs font-medium">
                        Email for pass
                      </Label>
                      <Input
                        id={`rsvp-email-${config.slug}`}
                        type="email"
                        placeholder="tunde@studio.ng"
                        value={rsvpEmail}
                        onChange={(e) => {
                          setRsvpEmail(e.target.value);
                          if (rsvpError) setRsvpError(null);
                        }}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`rsvp-guests-${config.slug}`} className="text-xs font-medium">
                        Party size
                      </Label>
                      <Input
                        id={`rsvp-guests-${config.slug}`}
                        type="number"
                        min={1}
                        max={config.maxPartySize ?? 4}
                        value={rsvpGuests}
                        onChange={(e) =>
                          setRsvpGuests(Math.max(1, Number(e.target.value) || 1))
                        }
                      />
                    </div>
                  </div>
                  {rsvpError && (
                    <p role="alert" className="text-xs font-medium text-destructive">
                      {rsvpError}
                    </p>
                  )}
                  <Button
                    type="submit"
                    className={cn("w-full rounded-full min-h-10 font-semibold", accent.cta)}
                  >
                    {config.ctaLabel}
                  </Button>
                </form>
              ) : (
                <div
                  role="status"
                  className={cn("rounded-xl bg-brand-soft/65 p-4 space-y-2.5", animClass)}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                      <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-4 text-brand" />
                      <span>RSVP Confirmed ({rsvpGuests})</span>
                    </span>
                    <HugeiconsIcon icon={QrCodeIcon} className="size-5 text-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Pass <span className="font-mono">SJ-RSVP-402</span> issued to {rsvpName}.
                  </p>
                  <Button
                    type="button"
                    size="xs"
                    variant="secondary"
                    onClick={() => setRsvpConfirmed(false)}
                  >
                    Edit RSVP
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between bg-secondary/25 px-6 py-2.5 text-[0.7rem] text-muted-foreground">
        <span>Hosted by {config.senderName}</span>
        <span className="font-medium text-foreground/80">SendJoy</span>
      </div>
    </article>
  );
}
