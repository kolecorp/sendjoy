import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SendJoy — Interactive Digital Experiences & Instant Commerce",
    template: "%s | SendJoy",
  },
  description:
    "Create, personalize, publish, and send meaningful digital experiences — from festive greetings and digital gifts to invitations, squeeze pages, and flash-sale campaigns.",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem("color-scheme");
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", stored === "light" || stored === "dark" ? stored : "light dark");
    }
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var isDark = stored === "dark" || (!stored && prefersDark);
    document.documentElement.classList.toggle("dark", isDark);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "min-h-full antialiased",
        inter.variable,
        bricolage.variable,
        geistMono.variable
      )}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="relative isolate min-h-dvh flex flex-col bg-background text-foreground font-sans selection:bg-brand-soft selection:text-brand-soft-foreground">
        <div
          aria-hidden="true"
          className="dark-atmosphere pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="bg-dark-blur absolute -top-40 -left-32 h-[38rem] w-[72rem] rounded-full blur-3xl opacity-55" />
          <div className="bg-dark-blur absolute -bottom-48 -right-32 h-[34rem] w-[60rem] rounded-full blur-3xl opacity-45" />
          <div className="bg-noise absolute inset-0 opacity-[0.09] mix-blend-overlay" />
        </div>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
