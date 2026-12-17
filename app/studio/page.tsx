import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/sendjoy/site-header";
import { SiteFooter } from "@/components/sendjoy/site-footer";
import { StudioWorkspace } from "@/components/sendjoy/studio-workspace";

export const metadata: Metadata = {
  title: "Experience Studio",
  description:
    "Create, customize, and preview interactive greetings, digital gifts, squeeze pages, and flash-sale offers.",
};

export default function StudioPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto w-[92%] py-12 text-sm text-muted-foreground lg:w-[75%]">
              Loading Experience Studio...
            </div>
          }
        >
          <StudioWorkspace />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
