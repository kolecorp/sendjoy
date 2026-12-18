"use client";

import * as React from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  AnalyticsUpIcon,
  ArrowUpRight01Icon,
  CheckmarkCircle02Icon,
  EyeIcon,
  QrCodeIcon,
  ShoppingBag01Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DASHBOARD_ACTIVITIES,
  DASHBOARD_EXPERIENCES,
  EXPERIENCE_TYPE_META,
  type ExperienceType,
} from "@/lib/experiences";
import { signInDemo, useDemoSession } from "@/lib/auth";

const KPIS = [
  {
    label: "Experience Views",
    value: "5,392",
    note: "Across 5 experiences (30d)",
    icon: EyeIcon,
    iconBox: "bg-brand-soft text-brand-soft-foreground ring-1 ring-brand/20",
  },
  {
    label: "Completed Actions",
    value: "1,660",
    note: "Opens, leads, redemptions & orders",
    icon: SparklesIcon,
    iconBox: "bg-brand-peach/20 text-brand-peach ring-1 ring-brand-peach/30",
  },
  {
    label: "View-to-Action",
    value: "30.8%",
    note: "Actions / unique views",
    icon: AnalyticsUpIcon,
    iconBox: "bg-brand-violet/15 text-brand-violet ring-1 ring-brand-violet/25 dark:text-purple-300",
  },
  {
    label: "Settled GMV",
    value: "₦3.58M",
    note: "Webhook-confirmed orders",
    icon: ShoppingBag01Icon,
    iconBox: "bg-joy-emerald/15 text-joy-emerald ring-1 ring-joy-emerald/25",
  },
];

export function DashboardView() {
  const session = useDemoSession();
  const [filterType, setFilterType] = React.useState<"all" | ExperienceType>("all");
  const [exportNotice, setExportNotice] = React.useState<string | null>(null);

  // Voucher Redemption Validator (PRD Section 6.5)
  const [codeInput, setCodeInput] = React.useState("SJ-849K-29VQ");
  const [redeemedCodes, setRedeemedCodes] = React.useState<string[]>([]);
  const [redeemResult, setRedeemResult] = React.useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const visibleExperiences =
    filterType === "all"
      ? DASHBOARD_EXPERIENCES
      : DASHBOARD_EXPERIENCES.filter((row) => row.type === filterType);

  const handleExportCsv = () => {
    const header = ["ID", "Experience", "Kind", "Actor", "Detail", "State", "Timestamp"];
    const lines = DASHBOARD_ACTIVITIES.map((a) =>
      [a.id, a.experienceTitle, a.kind, a.actor, a.detail, a.state, a.timestamp]
        .map((cell) => `"${cell.replaceAll('"', '""')}"`)
        .join(",")
    );
    const csv = [header.join(","), ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sendjoy-activity-export.csv";
    link.click();
    URL.revokeObjectURL(url);
    setExportNotice("Exported 4 verified activity records to CSV.");
    setTimeout(() => setExportNotice(null), 3000);
  };

  const handleValidateVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = codeInput.trim().toUpperCase();
    if (!normalized) {
      setRedeemResult({ ok: false, message: "Enter a voucher code to validate." });
      return;
    }
    if (redeemedCodes.includes(normalized)) {
      setRedeemResult({
        ok: false,
        message: `Code ${normalized} was already redeemed in this session.`,
      });
      return;
    }
    if (normalized === "SJ-849K-29VQ") {
      setRedeemedCodes((prev) => [...prev, normalized]);
      setRedeemResult({
        ok: true,
        message: `Validated & redeemed ${normalized} (₦25,000 · Kora Roastery).`,
      });
      return;
    }
    setRedeemResult({
      ok: false,
      message: `No active unredeemed voucher matched "${normalized}". Try SJ-849K-29VQ.`,
    });
  };

  return (
    <div className="mx-auto w-[92%] space-y-8 py-8 lg:w-[75%]">
      {/* Workspace Header Strip */}
      <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/85 p-6 shadow-xs backdrop-blur-xl sm:p-8">
        <div
          aria-hidden="true"
          className="bg-brand-gradient pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80"
        />
        <div
          aria-hidden="true"
          className="bg-spectrum-glow pointer-events-none absolute -top-24 right-0 h-56 w-96 rounded-full blur-3xl opacity-80"
        />
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none absolute inset-0 opacity-[0.025] dark:opacity-[0.045]"
        />

        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                {session ? `${session.workspace} Workspace` : "Workspace Preview"}
              </h1>
              <Badge variant={session ? "brand" : "outline"}>
                {session ? session.name : "Demo Data"}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Monitor published experiences, lead captures, verified orders, and
              voucher redemptions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!session && (
              <Button
                type="button"
                variant="outline"
                size="default"
                onClick={() => signInDemo()}
                className="rounded-full"
              >
                Sign In to Demo Workspace
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              size="default"
              onClick={handleExportCsv}
              className="rounded-full"
            >
              Export CSV
            </Button>
            <Link
              href="/studio"
              className={cn(
                buttonVariants({ variant: "brand", size: "default" }),
                "rounded-full px-5 font-semibold"
              )}
            >
              <HugeiconsIcon icon={Add01Icon} className="size-4" aria-hidden="true" />
              <span>New Experience</span>
            </Link>
          </div>
        </div>
      </div>

      {exportNotice && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-2xl border border-brand/30 bg-brand-soft/60 px-4 py-3 text-xs text-foreground"
        >
          <HugeiconsIcon
            icon={CheckmarkCircle02Icon}
            className="size-4 text-brand"
            aria-hidden="true"
          />
          <span>{exportNotice}</span>
        </div>
      )}

      {/* KPI Row */}
      <section aria-label="Performance overview">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KPIS.map((kpi) => (
            <div
              key={kpi.label}
              className="space-y-3 rounded-2xl border border-border/80 bg-card p-5 transition-colors hover:border-brand/30"
            >
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-medium">{kpi.label}</span>
                <span className={cn("inline-flex size-8 items-center justify-center rounded-xl", kpi.iconBox)}>
                  <HugeiconsIcon icon={kpi.icon} className="size-4" aria-hidden="true" />
                </span>
              </div>
              <p className="font-heading text-3xl font-bold tracking-tight text-foreground">
                {kpi.value}
              </p>
              <p className="text-xs text-muted-foreground">{kpi.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main 2-Column Workspace Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Experiences Feed */}
        <section aria-label="Published experiences" className="space-y-4 lg:col-span-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h2 className="font-heading text-lg font-semibold text-foreground">
              Experiences
            </h2>
            <div
              role="group"
              aria-label="Filter by experience type"
              className="flex flex-wrap items-center gap-1.5"
            >
              {(["all", "greeting", "gift", "squeeze", "bonanza", "event"] as const).map(
                (type) => {
                  const active = filterType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFilterType(type)}
                      aria-pressed={active}
                      className={cn(
                        "rounded-full border px-3.5 py-1 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-ring",
                        active
                          ? "bg-brand border-transparent text-brand-foreground shadow-xs"
                          : "border-border bg-card text-muted-foreground hover:border-brand/30 hover:text-foreground"
                      )}
                    >
                      {type === "all"
                        ? "All"
                        : EXPERIENCE_TYPE_META[type].shortLabel}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="space-y-3">
            {visibleExperiences.map((row) => (
              <div
                key={row.slug}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border/80 bg-card p-5 transition-colors hover:border-brand/35 sm:flex-row sm:items-center"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={row.status === "Published" ? "brand" : "secondary"}>
                      {row.status}
                    </Badge>
                    <Badge variant="outline">
                      {EXPERIENCE_TYPE_META[row.type].shortLabel}
                    </Badge>
                    <span className="font-mono text-[0.7rem] text-muted-foreground">
                      {row.updatedAt}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-semibold text-foreground truncate">
                    {row.title}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    sendjoy.app/e/{row.slug}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-5 sm:justify-end">
                  <div className="flex items-center gap-5 text-right">
                    <div>
                      <p className="font-mono text-[0.65rem] text-muted-foreground uppercase">
                        Views
                      </p>
                      <p className="font-mono text-sm font-semibold text-foreground">
                        {row.views.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[0.65rem] text-muted-foreground uppercase">
                        Signal
                      </p>
                      <p className="font-mono text-sm font-semibold text-foreground">
                        {row.conversionLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/studio?type=${row.type}`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "rounded-full"
                      )}
                    >
                      Edit
                    </Link>
                    <Link
                      href={`/e/${row.slug}`}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "sm" }),
                        "rounded-full"
                      )}
                    >
                      <span>Open</span>
                      <HugeiconsIcon
                        icon={ArrowUpRight01Icon}
                        className="size-3.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Right: Redemption Validator + Recent Activity */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card p-5 space-y-4">
            <div
              aria-hidden="true"
              className="bg-brand-gradient pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-75"
            />
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base font-semibold text-foreground">
                Redeem Voucher Code
              </h2>
              <span className="inline-flex size-8 items-center justify-center rounded-xl bg-brand-soft text-brand-soft-foreground">
                <HugeiconsIcon
                  icon={QrCodeIcon}
                  className="size-4"
                  aria-hidden="true"
                />
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Verify one-time gift entitlements before fulfilment. Duplicate
              redemptions are rejected automatically.
            </p>
            <form onSubmit={handleValidateVoucher} className="flex gap-2">
              <Input
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="SJ-849K-29VQ"
                aria-label="Voucher code"
                className="font-mono uppercase"
              />
              <Button type="submit" variant="brand" size="default" className="rounded-lg">
                Verify
              </Button>
            </form>
            {redeemResult && (
              <p
                role="status"
                className={cn(
                  "rounded-xl border px-3 py-2 text-xs leading-relaxed",
                  redeemResult.ok
                    ? "border-brand/30 bg-brand-soft/60 text-foreground"
                    : "border-destructive/30 bg-destructive/10 text-destructive"
                )}
              >
                {redeemResult.message}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-4">
            <h2 className="font-heading text-base font-semibold text-foreground">
              Recent Activity
            </h2>
            <div className="space-y-3">
              {DASHBOARD_ACTIVITIES.map((act) => (
                <div
                  key={act.id}
                  className="space-y-1 border-b border-border/60 pb-3 last:border-0 last:pb-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-foreground truncate">
                      {act.actor}
                    </span>
                    <Badge
                      variant={
                        act.state === "Verified" || act.state === "Redeemed"
                          ? "brand"
                          : "secondary"
                      }
                    >
                      {act.state}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{act.detail}</p>
                  <p className="font-mono text-[0.68rem] text-muted-foreground">
                    {act.kind} · {act.timestamp}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
