"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  BulbIcon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  CreditCardIcon,
  Download01Icon,
  GiftIcon,
  Globe02Icon,
  LaptopIcon,
  MagicWand01Icon,
  Mail01Icon,
  Maximize01Icon,
  PaintBrush01Icon,
  PauseIcon,
  PlayIcon,
  RefreshIcon,
  Rocket01Icon,
  SentIcon,
  Share08Icon,
  ShoppingBag01Icon,
  SlidersHorizontalIcon,
  SmartPhone01Icon,
  SparklesIcon,
  Tick02Icon,
  Ticket01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  EXPERIENCE_TYPE_META,
  STARTER_EXPERIENCES,
  STUDIO_TEMPLATES,
  type ExperienceAccent,
  type ExperienceConfig,
  type ExperienceType,
  type MediaTreatment,
  type RevealAnimation,
} from "@/lib/experiences";
import { ExperiencePreview } from "@/components/sendjoy/experience-preview";

const OUTCOME_TABS: { type: ExperienceType; icon: typeof Mail01Icon }[] = [
  { type: "greeting", icon: Mail01Icon },
  { type: "gift", icon: GiftIcon },
  { type: "squeeze", icon: Rocket01Icon },
  { type: "bonanza", icon: ShoppingBag01Icon },
  { type: "event", icon: Ticket01Icon },
];

const ACCENT_OPTIONS: { value: ExperienceAccent; label: string; swatch: string }[] = [
  { value: "spectrum", label: "Spectrum", swatch: "bg-brand-gradient" },
  { value: "obsidian", label: "Obsidian", swatch: "bg-zinc-900 dark:bg-zinc-100" },
  { value: "sunset", label: "Sunset Peach", swatch: "bg-brand-peach" },
  { value: "orchid", label: "Orchid Violet", swatch: "bg-brand-violet" },
];

const ANIMATION_OPTIONS: { value: RevealAnimation; label: string }[] = [
  { value: "envelope", label: "Envelope Unfold" },
  { value: "curtain", label: "Silk Curtain" },
  { value: "flip", label: "3D Card Flip" },
  { value: "confetti", label: "Confetti Pop" },
  { value: "fade", label: "Minimal Fade" },
];

const TONE_OPTIONS: ExperienceConfig["tone"][] = [
  "Warm & Friendly",
  "Luxury Minimal",
  "Festive Joy",
  "Direct & Urgent",
];

const MEDIA_OPTIONS: { value: MediaTreatment; label: string }[] = [
  { value: "none", label: "No Media" },
  { value: "photo", label: "Cover Photo" },
  { value: "video", label: "Short Video" },
  { value: "voice", label: "Voice Note" },
];

function isExperienceType(val: string | null): val is ExperienceType {
  return (
    val === "greeting" ||
    val === "gift" ||
    val === "squeeze" ||
    val === "bonanza" ||
    val === "event"
  );
}

function generateVoucherCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const part = (len: number) =>
    Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `SJ-${part(4)}-${part(4)}`;
}

export function StudioWorkspace() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("type");
  const initialType: ExperienceType = isExperienceType(initialParam)
    ? initialParam
    : "greeting";

  return <StudioWorkspaceInner key={initialType} initialType={initialType} />;
}

function StudioWorkspaceInner({ initialType }: { initialType: ExperienceType }) {
  const [activeType, setActiveType] = React.useState<ExperienceType>(initialType);
  const [config, setConfig] = React.useState<ExperienceConfig>(
    () => STARTER_EXPERIENCES[initialType]
  );

  const [buildMode, setBuildMode] = React.useState<
    "templates" | "custom" | "scratch" | "ai"
  >("templates");
  const [showAdvanced, setShowAdvanced] = React.useState(false);
  const [browseAllOpen, setBrowseAllOpen] = React.useState(false);
  const [publishOpen, setPublishOpen] = React.useState(false);
  const [fullscreenOpen, setFullscreenOpen] = React.useState(false);

  const [viewport, setViewport] = React.useState<"mobile" | "desktop">("desktop");
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [playProgress, setPlayProgress] = React.useState(0);
  const [previewReplayKey, setPreviewReplayKey] = React.useState(0);
  const [previewDefaultRevealed, setPreviewDefaultRevealed] = React.useState(false);

  const [saveState, setSaveState] = React.useState<"saved" | "saving">("saved");
  const [copiedUrl, setCopiedUrl] = React.useState(false);
  const [actionNotice, setActionNotice] = React.useState<string | null>(null);
  const [showProTip, setShowProTip] = React.useState(true);

  const [aiOccasion, setAiOccasion] = React.useState("Year-end appreciation");
  const [aiAudience, setAiAudience] = React.useState("Valued customers & partners");
  const [aiDraft, setAiDraft] = React.useState(
    "Thank you for building alongside us all year. Open your private seasonal pass for an exclusive thank-you note from our studio."
  );

  const handleSelectType = (nextType: ExperienceType) => {
    setActiveType(nextType);
    setConfig(STARTER_EXPERIENCES[nextType]);
    setPreviewDefaultRevealed(false);
    setIsPlaying(false);
    setPlayProgress(0);
    setSaveState("saved");
  };

  const updateField = <K extends keyof ExperienceConfig>(
    key: K,
    value: ExperienceConfig[K]
  ) => {
    setSaveState("saving");
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  React.useEffect(() => {
    if (saveState !== "saving") return;
    const timer = setTimeout(() => setSaveState("saved"), 420);
    return () => clearTimeout(timer);
  }, [saveState, config]);

  React.useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setPlayProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return prev + 5;
      });
    }, 200);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    setPlayProgress(0);
    setPreviewDefaultRevealed(true);
    setPreviewReplayKey((k) => k + 1);
    setIsPlaying(true);
  };

  const handleStartFromScratch = () => {
    setBuildMode("scratch");
    setConfig({
      ...STARTER_EXPERIENCES[activeType],
      templateId: "",
      title: `Untitled ${EXPERIENCE_TYPE_META[activeType].shortLabel}`,
      subtitle: "Write a focused description for your recipient.",
      message: "Craft your personal message or offer details here.",
      accent: "spectrum",
      animation: "fade",
    });
  };

  const handleGenerateAiDraft = () => {
    const tonePrefix =
      config.tone === "Luxury Minimal"
        ? "Quietly curated for"
        : config.tone === "Festive Joy"
          ? "Celebrating"
          : config.tone === "Direct & Urgent"
            ? "Limited window for"
            : "Warm wishes for";
    setAiDraft(
      `${tonePrefix} ${aiAudience} (${aiOccasion}): We put together something special just for you — open below to claim your experience before it closes.`
    );
  };

  const handleApplyAiDraft = () => {
    updateField("message", aiDraft);
    setActionNotice("AI draft applied to your experience.");
    setTimeout(() => setActionNotice(null), 2600);
  };

  const shareUrl = `https://sendjoy.app/e/${config.slug || "my-experience"}`;
  const starterSlug = STARTER_EXPERIENCES[activeType].slug;

  const notify = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 2800);
  };

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Ignore
    }
    setCopiedUrl(true);
    notify("Share link copied to clipboard.");
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleDownloadQrCard = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="360" viewBox="0 0 320 360">
      <rect width="320" height="360" rx="24" fill="#ffffff" stroke="#e4e4e7"/>
      <text x="28" y="46" font-family="sans-serif" font-size="16" font-weight="700" fill="#111113">SendJoy</text>
      <rect x="60" y="76" width="200" height="200" rx="16" fill="#f4f4f5" stroke="#e4e4e7"/>
      <rect x="82" y="98" width="44" height="44" rx="6" fill="#111113"/>
      <rect x="194" y="98" width="44" height="44" rx="6" fill="#111113"/>
      <rect x="82" y="210" width="44" height="44" rx="6" fill="#111113"/>
      <rect x="142" y="152" width="36" height="36" rx="6" fill="#52525b"/>
      <text x="160" y="312" text-anchor="middle" font-family="monospace" font-size="11" fill="#52525b">${shareUrl}</text>
    </svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${config.slug || "sendjoy"}-qr-card.svg`;
    link.click();
    URL.revokeObjectURL(url);
    notify("Downloaded shareable QR card SVG.");
  };

  const typeTemplates = STUDIO_TEMPLATES.filter((t) => t.type === activeType);
  const displayedTemplates =
    typeTemplates.length > 0 ? typeTemplates : STUDIO_TEMPLATES.slice(0, 4);

  const proTips: Record<ExperienceType, string> = {
    greeting:
      "Add a personal recipient name or secret note in Advanced Settings for higher open rates.",
    gift: "Enable single-use protection and share the QR code for instant merchant validation.",
    squeeze:
      "Keep required fields minimal (Name + Email) and state clear consent to maximize conversions.",
    bonanza:
      "Show stock remaining, countdown timing, and seller return policy to build checkout trust.",
    event:
      "Cap party size per RSVP and let guests receive an instant QR entry pass upon confirmation.",
  };

  const elapsedSeconds = Math.round((playProgress / 100) * 8);

  return (
    <div className="mx-auto w-[92%] py-10 sm:py-14 lg:w-[75%]">
      {/* === SPECTRUM HEADER STRIP + OUTCOME SWITCHER === */}
      <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/85 p-6 shadow-xs backdrop-blur-xl sm:p-8">
        <div
          aria-hidden="true"
          className="bg-brand-gradient pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80"
        />
        <div
          aria-hidden="true"
          className="bg-spectrum-glow pointer-events-none absolute -top-24 right-0 h-56 w-[28rem] rounded-full blur-3xl opacity-75"
        />
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Experience <span className="text-brand-gradient">Studio</span>
              </h1>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-secondary/80 px-2.5 py-1 font-mono text-[0.7rem] text-muted-foreground">
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    saveState === "saved" ? "bg-joy-emerald" : "bg-brand"
                  )}
                  aria-hidden="true"
                />
                {saveState === "saved" ? "Saved" : "Saving"}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {EXPERIENCE_TYPE_META[activeType].description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="radiogroup"
              aria-label="Choose experience outcome"
              className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-border/70 bg-secondary/80 p-1"
            >
              {OUTCOME_TABS.map(({ type, icon }) => {
                const selected = activeType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleSelectType(type)}
                    className={cn(
                      "inline-flex min-h-8 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-ring",
                      selected
                        ? "bg-brand text-brand-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <HugeiconsIcon icon={icon} className="size-3.5" aria-hidden="true" />
                    <span>{EXPERIENCE_TYPE_META[type].shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <Button
              type="button"
              variant="brand"
              size="default"
              onClick={() => setPublishOpen(true)}
              className="rounded-full px-5 font-semibold"
            >
              <HugeiconsIcon icon={Share08Icon} className="size-3.5" aria-hidden="true" />
              <span>Publish</span>
            </Button>
          </div>
        </div>
      </div>

      {/* === SPACIOUS 50/50 WORKBENCH (6/6 SPLIT, GENEROUS GAP) === */}
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        {/* === LEFT COLUMN: COMPOSER (6 COLS) === */}
        <div className="space-y-9 lg:col-span-6">
          {/* Creation Mode Switcher */}
          <div
            role="tablist"
            aria-label="Creation mode"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={buildMode === "templates"}
              onClick={() => setBuildMode("templates")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-ring",
                buildMode === "templates"
                  ? "bg-brand text-brand-foreground shadow-xs"
                  : "border border-border/70 bg-card text-foreground hover:border-brand/30"
              )}
            >
              <span>Templates</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={buildMode === "custom"}
              onClick={() => setBuildMode("custom")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-ring",
                buildMode === "custom"
                  ? "bg-brand text-brand-foreground shadow-xs"
                  : "border border-border/70 bg-card text-foreground hover:border-brand/30"
              )}
            >
              <HugeiconsIcon icon={PaintBrush01Icon} className="size-3.5" aria-hidden="true" />
              <span>Motion &amp; Style</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={buildMode === "scratch"}
              onClick={handleStartFromScratch}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-ring",
                buildMode === "scratch"
                  ? "bg-brand text-brand-foreground shadow-xs"
                  : "border border-border/70 bg-card text-foreground hover:border-brand/30"
              )}
            >
              <span>From Scratch</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={buildMode === "ai"}
              onClick={() => setBuildMode("ai")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-ring",
                buildMode === "ai"
                  ? "bg-brand text-brand-foreground shadow-xs"
                  : "border border-border/70 bg-card text-foreground hover:border-brand/30"
              )}
            >
              <HugeiconsIcon icon={MagicWand01Icon} className="size-3.5" aria-hidden="true" />
              <span>AI Assist</span>
            </button>
          </div>

          {/* === MODE: TEMPLATES (Spacious 2x2 Grid — Never Squeezed) === */}
          {buildMode === "templates" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-sm font-semibold text-foreground">
                  Choose a Template
                </h2>
                <button
                  type="button"
                  onClick={() => setBrowseAllOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span>Browse All</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} className="size-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {displayedTemplates.slice(0, 4).map((tpl) => {
                  const selected = config.templateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => {
                        setActiveType(tpl.type);
                        setConfig((prev) => ({
                          ...STARTER_EXPERIENCES[tpl.type],
                          ...prev,
                          type: tpl.type,
                          templateId: tpl.id,
                          accent: tpl.accent,
                          animation: tpl.animation,
                        }));
                        setSaveState("saving");
                      }}
                      className={cn(
                        "group relative flex min-h-26 flex-col justify-between overflow-hidden rounded-2xl p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-ring",
                        tpl.gradientClass,
                        selected
                          ? "ring-2 ring-foreground ring-offset-2 ring-offset-background"
                          : "opacity-90 hover:opacity-100"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[0.65rem] backdrop-blur-xs">
                          {tpl.badgeText}
                        </span>
                        {selected && (
                          <span className="flex size-5 items-center justify-center rounded-full bg-white text-zinc-950">
                            <HugeiconsIcon icon={Tick02Icon} className="size-3" aria-hidden="true" />
                          </span>
                        )}
                      </div>
                      <div className="pt-3">
                        <p className="font-heading text-sm font-bold leading-snug">
                          {tpl.name}
                        </p>
                        <p className="text-[0.72rem] opacity-75">{tpl.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* === MODE: MOTION & STYLE === */}
          {buildMode === "custom" && (
            <div className="space-y-6 rounded-2xl bg-secondary/45 p-6">
              <div className="space-y-3">
                <Label className="text-xs font-semibold">Reveal Animation Library</Label>
                <div className="flex flex-wrap gap-2">
                  {ANIMATION_OPTIONS.map((anim) => {
                    const active = config.animation === anim.value;
                    return (
                      <button
                        key={anim.value}
                        type="button"
                        onClick={() => {
                          updateField("animation", anim.value);
                          setPreviewDefaultRevealed(true);
                          setPreviewReplayKey((k) => k + 1);
                        }}
                        aria-pressed={active}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "bg-card text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {anim.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-border/60 pt-5 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <Label className="text-xs font-semibold">Surface Tone</Label>
                  <div className="flex items-center gap-2.5">
                    {ACCENT_OPTIONS.map((opt) => {
                      const active = config.accent === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => updateField("accent", opt.value)}
                          aria-pressed={active}
                          aria-label={opt.label}
                          title={opt.label}
                          className={cn(
                            "flex size-8 items-center justify-center rounded-full border transition-transform",
                            active
                              ? "scale-110 border-foreground ring-2 ring-ring/30"
                              : "border-transparent opacity-80 hover:opacity-100"
                          )}
                        >
                          <span className={cn("size-5.5 rounded-full", opt.swatch)} />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <Label className="text-xs font-semibold">Media Attachment</Label>
                  <div className="flex flex-wrap gap-1.5">
                    {MEDIA_OPTIONS.map((m) => (
                      <button
                        key={m.value}
                        type="button"
                        onClick={() => updateField("mediaType", m.value)}
                        className={cn(
                          "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors",
                          config.mediaType === m.value
                            ? "bg-primary text-primary-foreground"
                            : "bg-card text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* === MODE: FROM SCRATCH === */}
          {buildMode === "scratch" && (
            <div className="space-y-4 rounded-2xl bg-secondary/45 p-6">
              <div className="flex items-center justify-between">
                <p className="font-heading text-sm font-semibold text-foreground">
                  Modular Canvas Blocks
                </p>
                <span className="font-mono text-[0.7rem] text-muted-foreground">
                  Clean slate
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center justify-between rounded-xl bg-card px-4 py-3">
                  <Label htmlFor="scratch-countdown" className="text-xs">
                    Countdown Timer
                  </Label>
                  <Switch
                    id="scratch-countdown"
                    checked={config.showCountdown}
                    onCheckedChange={(v) => updateField("showCountdown", v)}
                  />
                </div>
                <div className="flex items-center justify-between rounded-xl bg-card px-4 py-3">
                  <Label htmlFor="scratch-voice" className="text-xs">
                    Voice / Media Slot
                  </Label>
                  <Switch
                    id="scratch-voice"
                    checked={config.mediaType !== "none"}
                    onCheckedChange={(v) =>
                      updateField("mediaType", v ? "voice" : "none")
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* === MODE: AI ASSIST === */}
          {buildMode === "ai" && (
            <div className="space-y-4 rounded-2xl border border-brand/20 bg-brand-soft/45 p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-foreground">
                  <HugeiconsIcon icon={MagicWand01Icon} className="size-4 text-brand" />
                  <span>AI Copy Assistant</span>
                </span>
                <Badge variant="violet" className="font-mono text-[0.65rem]">
                  Requires approval
                </Badge>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="ai-occasion" className="text-xs">
                    Occasion / Offer
                  </Label>
                  <Input
                    id="ai-occasion"
                    value={aiOccasion}
                    onChange={(e) => setAiOccasion(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ai-audience" className="text-xs">
                    Audience
                  </Label>
                  <Input
                    id="ai-audience"
                    value={aiAudience}
                    onChange={(e) => setAiAudience(e.target.value)}
                  />
                </div>
              </div>
              <div className="rounded-xl border border-border/70 bg-card p-4 text-xs leading-relaxed text-foreground">
                {aiDraft}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleGenerateAiDraft}
                  className="rounded-full"
                >
                  <HugeiconsIcon icon={RefreshIcon} className="size-3.5" aria-hidden="true" />
                  <span>Regenerate</span>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="brand"
                  onClick={handleApplyAiDraft}
                  className="rounded-full font-semibold"
                >
                  <span>Apply Draft</span>
                </Button>
              </div>
            </div>
          )}

          {/* === CALM CUSTOMIZATION FIELDS === */}
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="studio-headline" className="text-xs font-semibold">
                Headline
              </Label>
              <Input
                id="studio-headline"
                value={config.title}
                onChange={(e) => updateField("title", e.target.value)}
                className="h-11 rounded-xl font-heading text-base font-semibold"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="studio-message" className="text-xs font-semibold">
                  Message / Offer Copy
                </Label>
                <span className="font-mono text-[0.7rem] text-muted-foreground">
                  {config.message.length} / 320
                </span>
              </div>
              <Textarea
                id="studio-message"
                rows={3}
                maxLength={320}
                value={config.message}
                onChange={(e) => updateField("message", e.target.value)}
                className="rounded-xl"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-card px-4 py-2.5">
                <label
                  htmlFor="studio-tone-select"
                  className="block text-[0.68rem] font-medium text-muted-foreground"
                >
                  Tone
                </label>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <select
                    id="studio-tone-select"
                    value={config.tone}
                    onChange={(e) =>
                      updateField("tone", e.target.value as ExperienceConfig["tone"])
                    }
                    className="w-full appearance-none bg-transparent text-sm font-medium text-foreground focus:outline-none"
                  >
                    {TONE_OPTIONS.map((t) => (
                      <option key={t} value={t} className="bg-popover text-popover-foreground">
                        {t}
                      </option>
                    ))}
                  </select>
                  <HugeiconsIcon
                    icon={ArrowDown01Icon}
                    className="pointer-events-none size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card px-4 py-2.5">
                <label
                  htmlFor="studio-anim-select"
                  className="block text-[0.68rem] font-medium text-muted-foreground"
                >
                  Animation &amp; Language
                </label>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <HugeiconsIcon
                    icon={Globe02Icon}
                    className="size-3.5 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <select
                    id="studio-anim-select"
                    value={config.animation}
                    onChange={(e) => {
                      updateField("animation", e.target.value as RevealAnimation);
                      setPreviewDefaultRevealed(true);
                      setPreviewReplayKey((k) => k + 1);
                    }}
                    className="w-full appearance-none bg-transparent text-sm font-medium text-foreground focus:outline-none"
                  >
                    {ANIMATION_OPTIONS.map((a) => (
                      <option
                        key={a.value}
                        value={a.value}
                        className="bg-popover text-popover-foreground"
                      >
                        {a.label} · {config.language}
                      </option>
                    ))}
                  </select>
                  <HugeiconsIcon
                    icon={ArrowDown01Icon}
                    className="pointer-events-none size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            {/* Progressive Advanced Settings */}
            <div className="rounded-2xl border border-border bg-card">
              <button
                type="button"
                aria-expanded={showAdvanced}
                onClick={() => setShowAdvanced((s) => !s)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-secondary/35 focus-visible:outline-2 focus-visible:outline-ring"
              >
                <div className="flex items-center gap-3">
                  <HugeiconsIcon
                    icon={SlidersHorizontalIcon}
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Advanced Settings
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Commerce, stock, vouchers, forms, scheduling &amp; slug
                    </p>
                  </div>
                </div>
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  className={cn(
                    "size-4 text-muted-foreground transition-transform",
                    showAdvanced && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              {showAdvanced && (
                <div className="space-y-4 border-t border-border/70 p-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="adv-sender">Sender / Brand Name</Label>
                      <Input
                        id="adv-sender"
                        value={config.senderName}
                        onChange={(e) => updateField("senderName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="adv-slug">Custom URL Slug</Label>
                      <Input
                        id="adv-slug"
                        value={config.slug}
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        className="font-mono"
                        onChange={(e) =>
                          updateField(
                            "slug",
                            e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-")
                          )
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="adv-subtitle">Supporting Copy</Label>
                      <Input
                        id="adv-subtitle"
                        value={config.subtitle}
                        onChange={(e) => updateField("subtitle", e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="adv-cta">Primary CTA Label</Label>
                      <Input
                        id="adv-cta"
                        value={config.ctaLabel}
                        onChange={(e) => updateField("ctaLabel", e.target.value)}
                      />
                    </div>
                  </div>

                  {(activeType === "greeting" || activeType === "gift") && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="adv-recipient">Recipient Name</Label>
                        <Input
                          id="adv-recipient"
                          value={config.recipientName}
                          onChange={(e) => updateField("recipientName", e.target.value)}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="adv-secret">Secret / Reveal Note</Label>
                        <Input
                          id="adv-secret"
                          value={config.secretNote ?? ""}
                          placeholder="Optional surprise message"
                          onChange={(e) => updateField("secretNote", e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {activeType === "gift" && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="adv-gift-val">Fixed Gift Value</Label>
                        <Input
                          id="adv-gift-val"
                          value={config.giftValue ?? ""}
                          onChange={(e) => updateField("giftValue", e.target.value)}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="adv-voucher">Redemption Code</Label>
                        <div className="flex gap-1.5">
                          <Input
                            id="adv-voucher"
                            value={config.voucherCode ?? ""}
                            className="font-mono"
                            onChange={(e) => updateField("voucherCode", e.target.value)}
                          />
                          <Button
                            type="button"
                            size="icon"
                            variant="outline"
                            aria-label="Regenerate voucher code"
                            onClick={() => updateField("voucherCode", generateVoucherCode())}
                          >
                            <HugeiconsIcon icon={RefreshIcon} className="size-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeType === "squeeze" && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-4">
                        <label className="flex items-center gap-2 text-xs font-medium">
                          <input
                            type="checkbox"
                            checked={Boolean(config.collectCompany)}
                            onChange={(e) =>
                              updateField("collectCompany", e.target.checked)
                            }
                            className="size-4 rounded border-input"
                          />
                          <span>Collect Company</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs font-medium">
                          <input
                            type="checkbox"
                            checked={Boolean(config.collectPhone)}
                            onChange={(e) =>
                              updateField("collectPhone", e.target.checked)
                            }
                            className="size-4 rounded border-input"
                          />
                          <span>Collect Phone / WhatsApp</span>
                        </label>
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="adv-consent">Consent Text</Label>
                        <Input
                          id="adv-consent"
                          value={config.consentText ?? ""}
                          onChange={(e) => updateField("consentText", e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {activeType === "bonanza" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="space-y-1">
                          <Label htmlFor="adv-price">Price</Label>
                          <Input
                            id="adv-price"
                            value={config.price ?? ""}
                            onChange={(e) => updateField("price", e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="adv-compare">Compare At</Label>
                          <Input
                            id="adv-compare"
                            value={config.compareAtPrice ?? ""}
                            onChange={(e) =>
                              updateField("compareAtPrice", e.target.value)
                            }
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="adv-stock">Stock</Label>
                          <Input
                            id="adv-stock"
                            inputMode="numeric"
                            value={String(config.stockRemaining ?? 0)}
                            onChange={(e) =>
                              updateField(
                                "stockRemaining",
                                Math.max(
                                  0,
                                  Number.parseInt(e.target.value || "0", 10) || 0
                                )
                              )
                            }
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="adv-coupon">Coupon</Label>
                          <Input
                            id="adv-coupon"
                            value={config.couponCode ?? ""}
                            className="font-mono uppercase"
                            onChange={(e) => updateField("couponCode", e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-secondary/45 px-3.5 py-2.5 text-xs">
                        <span className="inline-flex items-center gap-2 font-medium text-foreground">
                          <HugeiconsIcon icon={CreditCardIcon} className="size-4" />
                          <span>Monnify Fiat Rail (Verified Webhooks)</span>
                        </span>
                        <Badge variant="outline" className="font-mono text-[0.65rem]">
                          Solana later phase
                        </Badge>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="adv-disclosure">
                          Seller &amp; Refund Disclosure
                        </Label>
                        <Input
                          id="adv-disclosure"
                          value={config.sellerDisclosure ?? ""}
                          onChange={(e) =>
                            updateField("sellerDisclosure", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  )}

                  {activeType === "event" && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="adv-ev-date">Date &amp; Time</Label>
                        <Input
                          id="adv-ev-date"
                          value={config.eventDate ?? ""}
                          onChange={(e) => updateField("eventDate", e.target.value)}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="adv-ev-venue">Venue / Link</Label>
                        <Input
                          id="adv-ev-venue"
                          value={config.eventVenue ?? ""}
                          onChange={(e) => updateField("eventVenue", e.target.value)}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="adv-ev-party">Max Party Size</Label>
                        <Input
                          id="adv-ev-party"
                          type="number"
                          min={1}
                          max={10}
                          value={config.maxPartySize ?? 2}
                          onChange={(e) =>
                            updateField(
                              "maxPartySize",
                              Math.max(1, Number(e.target.value) || 1)
                            )
                          }
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-3">
                    <div className="flex items-center gap-2.5">
                      <Switch
                        id="adv-countdown"
                        checked={config.showCountdown}
                        onCheckedChange={(v) => updateField("showCountdown", v)}
                      />
                      <Label htmlFor="adv-countdown" className="text-xs">
                        Show countdown timer
                      </Label>
                    </div>
                    {config.showCountdown && (
                      <Input
                        aria-label="Countdown label"
                        value={config.countdownLabel ?? ""}
                        onChange={(e) => updateField("countdownLabel", e.target.value)}
                        className="max-w-52"
                      />
                    )}
                  </div>
                </div>
              )}
            </div>

            <Button
              type="button"
              size="xl"
              variant="brand"
              onClick={() => setPublishOpen(true)}
              className="w-full rounded-2xl font-semibold"
            >
              <HugeiconsIcon icon={SparklesIcon} className="size-4" aria-hidden="true" />
              <span>Publish {EXPERIENCE_TYPE_META[activeType].shortLabel}</span>
              <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* === RIGHT COLUMN: OPEN, BREATHABLE FLOATING STAGE (6 COLS) === */}
        <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Preview viewport width"
              className="inline-flex items-center gap-0.5 rounded-full bg-secondary/80 p-1"
            >
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                aria-pressed={viewport === "desktop"}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all",
                  viewport === "desktop"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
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
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all",
                  viewport === "mobile"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <HugeiconsIcon icon={SmartPhone01Icon} className="size-3.5" aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleTogglePlay}
                className="rounded-full"
              >
                <HugeiconsIcon
                  icon={isPlaying ? PauseIcon : PlayIcon}
                  className="size-3.5"
                  aria-hidden="true"
                />
                <span>{isPlaying ? `0:0${elapsedSeconds} / 0:08` : "Replay Reveal"}</span>
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setFullscreenOpen(true)}
                aria-label="Expand preview"
                className="rounded-full"
              >
                <HugeiconsIcon icon={Maximize01Icon} className="size-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="relative py-2">
            <div
              aria-hidden="true"
              className="bg-spectrum-glow pointer-events-none absolute -inset-x-8 -top-6 bottom-6 rounded-full blur-3xl opacity-80"
            />
            <ExperiencePreview
              key={`${activeType}-${previewReplayKey}`}
              config={config}
              viewport={viewport}
              defaultRevealed={previewDefaultRevealed}
              interactive
              className="relative z-10"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopyShareUrl}
                className="rounded-full"
              >
                <HugeiconsIcon
                  icon={copiedUrl ? Tick02Icon : Copy01Icon}
                  className="size-3.5"
                  aria-hidden="true"
                />
                <span>{copiedUrl ? "Copied" : "Share Link"}</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleDownloadQrCard}
                className="rounded-full"
              >
                <HugeiconsIcon icon={Download01Icon} className="size-3.5" aria-hidden="true" />
                <span>QR Card</span>
              </Button>

              <a
                href={`mailto:?subject=${encodeURIComponent(config.title)}&body=${encodeURIComponent(shareUrl)}`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "rounded-full"
                )}
              >
                <HugeiconsIcon icon={Mail01Icon} className="size-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${config.title} — ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "rounded-full"
                )}
              >
                <HugeiconsIcon icon={SentIcon} className="size-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            <Link
              href={`/e/${starterSlug}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>Recipient Demo</span>
              <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          {actionNotice && (
            <p
              role="status"
              className="flex items-center gap-2 rounded-2xl border border-brand/25 bg-brand-soft/60 px-4 py-2.5 text-xs font-medium text-foreground"
            >
              <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>{actionNotice}</span>
            </p>
          )}

          {showProTip && (
            <div className="flex items-start justify-between gap-3 rounded-2xl border border-brand/20 bg-brand-soft/45 px-4 py-3.5">
              <div className="flex items-start gap-3">
                <HugeiconsIcon
                  icon={BulbIcon}
                  className="mt-0.5 size-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Pro Tip: </span>
                  {proTips[activeType]}
                </p>
              </div>
              <button
                type="button"
                aria-label="Dismiss tip"
                onClick={() => setShowProTip(false)}
                className="rounded-lg p-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                <HugeiconsIcon icon={Cancel01Icon} className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Browse All Templates Modal */}
      <Dialog open={browseAllOpen} onOpenChange={setBrowseAllOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-heading text-lg font-bold">
              Template Catalog
            </DialogTitle>
            <DialogDescription>
              Pick any curated starting point across greetings, gifts, squeeze
              pages, flash sales, and events.
            </DialogDescription>
          </DialogHeader>
          <div className="grid max-h-[60dvh] grid-cols-1 gap-3.5 overflow-y-auto py-2 sm:grid-cols-3">
            {STUDIO_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => {
                  setActiveType(tpl.type);
                  setConfig({
                    ...STARTER_EXPERIENCES[tpl.type],
                    templateId: tpl.id,
                    accent: tpl.accent,
                    animation: tpl.animation,
                  });
                  setBrowseAllOpen(false);
                }}
                className={cn(
                  "flex aspect-[4/3] flex-col justify-between rounded-2xl p-3.5 text-left transition-transform hover:scale-[1.01]",
                  tpl.gradientClass
                )}
              >
                <span className="w-fit rounded-full bg-white/15 px-2 py-0.5 font-mono text-[0.65rem]">
                  {EXPERIENCE_TYPE_META[tpl.type].shortLabel}
                </span>
                <div>
                  <p className="font-heading text-sm font-bold">{tpl.name}</p>
                  <p className="text-[0.7rem] opacity-80">{tpl.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Publish & Share Modal */}
      <Dialog open={publishOpen} onOpenChange={setPublishOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-lg font-bold">
              Published &amp; ready to share
            </DialogTitle>
            <DialogDescription>
              Recipients open your link immediately with zero sign-up required.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="flex items-center gap-2 rounded-xl bg-secondary/60 px-3.5 py-2.5">
              <span className="flex-1 truncate font-mono text-xs text-foreground">
                {shareUrl}
              </span>
              <Button
                type="button"
                size="xs"
                variant="secondary"
                onClick={handleCopyShareUrl}
              >
                <HugeiconsIcon
                  icon={copiedUrl ? Tick02Icon : Copy01Icon}
                  className="size-3.5"
                />
                <span>{copiedUrl ? "Copied" : "Copy"}</span>
              </Button>
            </div>
            <div className="flex items-start gap-2 rounded-xl bg-secondary/45 p-3 text-xs text-muted-foreground">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} className="mt-0.5 size-4 shrink-0 text-foreground" />
              <span>
                Slug uniqueness and server-side validation are active for{" "}
                <span className="font-mono font-semibold text-foreground">/e/{config.slug}</span>.
              </span>
            </div>
          </div>
          <DialogFooter>
            <Link
              href={`/e/${starterSlug}`}
              className={cn(
                buttonVariants({ variant: "brand", size: "default" }),
                "w-full rounded-full font-semibold sm:w-auto"
              )}
            >
              <span>Open Recipient Page</span>
              <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-4" aria-hidden="true" />
            </Link>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Fullscreen Preview Modal */}
      <Dialog open={fullscreenOpen} onOpenChange={setFullscreenOpen}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle className="font-heading text-base font-semibold">
              Full Recipient Preview
            </DialogTitle>
          </DialogHeader>
          <ExperiencePreview
            config={config}
            viewport="desktop"
            defaultRevealed={previewDefaultRevealed}
            interactive
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
