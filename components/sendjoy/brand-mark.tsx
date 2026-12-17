import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  href?: string;
  className?: string;
  showWordmark?: boolean;
}

export function BrandMark({
  href = "/",
  className,
  showWordmark = true,
}: BrandMarkProps) {
  const gradId = React.useId();

  const content = (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        aria-hidden="true"
        className="relative flex size-8 items-center justify-center rounded-xl bg-[#1C1E22] ring-1 ring-white/10"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="size-5"
        >
          <defs>
            <linearGradient
              id={gradId}
              x1="4"
              y1="20"
              x2="21"
              y2="5"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FF9D57" />
              <stop offset="52%" stopColor="#FF2E93" />
              <stop offset="100%" stopColor="#9828F5" />
            </linearGradient>
          </defs>
          {/* Sparkles */}
          <path
            d="M8.5 4.2L9.2 6.1L11.1 6.8L9.2 7.5L8.5 9.4L7.8 7.5L5.9 6.8L7.8 6.1L8.5 4.2Z"
            fill="#FFB169"
          />
          <path
            d="M12.3 3.5L12.7 4.4L13.6 4.8L12.7 5.2L12.3 6.1L11.9 5.2L11 4.8L11.9 4.4L12.3 3.5Z"
            fill="#FFB169"
          />
          {/* Ribbon Swirl */}
          <path
            d="M16.2 4.8C16.8 8.3 13.7 10.7 10.8 12.6C8.1 14.4 7.7 17.6 10.2 19.2C13.1 21 17.6 19.7 18.8 16.5C19.8 13.9 18 11.4 15.2 11.7C13.2 11.9 12.1 13.7 12.9 15.3"
            stroke={`url(#${gradId})`}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="font-heading text-lg font-bold tracking-tight text-foreground">
          SendJoy
        </span>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      {content}
    </Link>
  );
}
