import Link from "next/link";
import { BrandMark } from "@/components/sendjoy/brand-mark";
import { ThemeControl } from "@/components/sendjoy/theme-control";

const FOOTER_GROUPS = [
  {
    title: "Platform",
    links: [
      { label: "Experience Studio", href: "/studio" },
      { label: "Creator Dashboard", href: "/dashboard" },
      { label: "Sign In", href: "/signin" },
      { label: "Pricing & Plans", href: "/#pricing" },
    ],
  },
  {
    title: "Use Cases",
    links: [
      { label: "Festive Greetings", href: "/studio?type=greeting" },
      { label: "Digital Gifting", href: "/studio?type=gift" },
      { label: "Squeeze & Lead Pages", href: "/studio?type=squeeze" },
      { label: "Flash Sales & Bonanzas", href: "/studio?type=bonanza" },
      { label: "Invitations & RSVP", href: "/studio?type=event" },
    ],
  },
  {
    title: "Trust & Policies",
    links: [
      { label: "Privacy & Consent", href: "/#trust" },
      { label: "Seller Disclosures", href: "/#trust" },
      { label: "Verified Fiat Rails", href: "/#trust" },
      { label: "Security Architecture", href: "/#trust" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-auto border-t border-border/80 bg-card/60">
      <div
        aria-hidden="true"
        className="bg-brand-gradient pointer-events-none absolute inset-x-0 top-0 h-px opacity-55"
      />
      <div className="mx-auto w-[92%] py-12 lg:w-[75%]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <BrandMark />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              One creation engine for interactive greetings, digital gifts,
              lead-capture squeeze pages, flash offers, and curated event RSVPs.
            </p>
            <div className="pt-1">
              <ThemeControl />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title} className="space-y-3">
                <h2 className="font-heading text-xs font-semibold tracking-wider text-foreground uppercase">
                  {group.title}
                </h2>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            SendJoy — Create something worth opening, send it anywhere, and
            measure what happens next.
          </p>
          <p className="font-mono text-muted-foreground/90">
            SendJoy Studio · Spectrum Modernism
          </p>
        </div>
      </div>
    </footer>
  );
}
