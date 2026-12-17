import type { Metadata } from "next";
import { SiteHeader } from "@/components/sendjoy/site-header";
import { SiteFooter } from "@/components/sendjoy/site-footer";
import { DashboardView } from "@/components/sendjoy/dashboard-view";

export const metadata: Metadata = {
  title: "Creator Dashboard",
  description:
    "Manage published experiences, inspect form submissions, voucher redemptions, and verified orders.",
};

export default function DashboardPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <DashboardView />
      </main>
      <SiteFooter />
    </div>
  );
}
