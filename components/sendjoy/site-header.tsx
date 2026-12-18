"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { BrandMark } from "@/components/sendjoy/brand-mark";
import { useDemoSession, signOutDemo } from "@/lib/auth";

interface NavLink {
  href: string;
  label: string;
}

const PUBLIC_NAV_LINKS: NavLink[] = [
  { href: "/#experiences", label: "Explore" },
  { href: "/e/holiday-spark", label: "Examples" },
  { href: "/#pricing", label: "Pricing" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const session = useDemoSession();
  const headerRef = React.useRef<HTMLElement>(null);
  const innerRef = React.useRef<HTMLDivElement>(null);
  const menuRef = React.useRef<HTMLUListElement>(null);
  const [isWide, setIsWide] = React.useState(true);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  const navLinks: NavLink[] = session
    ? [
        PUBLIC_NAV_LINKS[0],
        { href: "/dashboard", label: "Dashboard" },
        PUBLIC_NAV_LINKS[2],
      ]
    : PUBLIC_NAV_LINKS;

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let rafId = 0;

    const syncLayout = () => {
      const wasOpen =
        menu.matches(":popover-open") || menu.classList.contains(":popover-open");

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

      if (fitsInline) {
        setIsWide(true);
        setMenuOpen(false);
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        setIsWide(false);
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch {
            // Ignore
          }
        }
      }

      rafId = requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    syncLayout();

    const observer = new ResizeObserver(() => {
      syncLayout();
    });
    observer.observe(header);
    observer.observe(menu);

    const onToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMenuOpen(toggleEvent.newState === "open");
    };
    menu.addEventListener("toggle", onToggle);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      menu.removeEventListener("toggle", onToggle);
    };
  }, [session]);

  const closePopover = () => {
    const menu = menuRef.current;
    if (!menu || isWide) return;
    if (typeof menu.hidePopover === "function") {
      try {
        menu.hidePopover();
      } catch {
        // Ignore
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        "site-header sticky top-0 z-40 w-full transition-[background-color,backdrop-filter,border-color] duration-200",
        scrolled
          ? "border-b border-border/65 bg-background/80 backdrop-blur-xl shadow-[0_1px_0_0_rgb(216_27_122/0.06)]"
          : "border-b border-transparent bg-transparent",
        isWide && "is-wide"
      )}
    >
      <div
        ref={innerRef}
        className="header-inner mx-auto flex min-h-16 w-[92%] items-center justify-between gap-4 lg:w-[75%]"
      >
        <BrandMark />

        <nav className="site-nav flex items-center gap-2" aria-label="Primary">
          <button
            type="button"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "menu-button rounded-full px-3.5"
            )}
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            aria-expanded={menuOpen}
          >
            <HugeiconsIcon
              icon={menuOpen ? Cancel01Icon : Menu01Icon}
              className="size-4"
              aria-hidden="true"
            />
            <span>Menu</span>
          </button>

          <ul
            id="site-menu"
            ref={menuRef}
            className={cn(
              "site-menu list-none rounded-2xl border border-border bg-popover p-2 text-sm text-popover-foreground shadow-xl md:shadow-none"
            )}
          >
            {navLinks.map((item) => {
              const isCurrent =
                item.href === pathname ||
                (item.href !== "/" &&
                  !item.href.startsWith("/#") &&
                  pathname.startsWith(item.href));

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closePopover}
                    aria-current={isCurrent ? "page" : undefined}
                    className={cn(
                      "relative flex items-center rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring",
                      isWide && "py-1.5"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}

            {!session ? (
              <li className={cn(!isWide ? "mt-1 border-t border-border pt-2" : "pl-1")}>
                <Link
                  href="/signin"
                  onClick={closePopover}
                  className={cn(
                    "flex items-center rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring",
                    isWide && "py-1.5"
                  )}
                >
                  Sign In
                </Link>
              </li>
            ) : (
              <li className={cn(!isWide ? "mt-1 border-t border-border pt-2" : "pl-1")}>
                <button
                  type="button"
                  onClick={() => {
                    signOutDemo();
                    closePopover();
                  }}
                  className={cn(
                    "flex w-full items-center rounded-full px-3.5 py-2 text-left text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring",
                    isWide && "w-auto py-1.5"
                  )}
                >
                  Sign Out
                </button>
              </li>
            )}

            <li className={cn(!isWide ? "mt-1" : "pl-1.5")}>
              <Link
                href="/studio"
                onClick={closePopover}
                className={cn(
                  buttonVariants({ variant: "brand", size: "sm" }),
                  "w-full rounded-full px-4 font-semibold"
                )}
              >
                <span>Open Studio</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  className="size-3.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
