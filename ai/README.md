# SendJoy `/ai` Engineering & Design Documentation

Welcome to the `/ai` knowledge base for **SendJoy** (`sendjoy-webapp`). This directory tracks product requirements distilled from the PRD, the design system specification, architectural decisions, and chronological implementation progress.

## Index

| Document | Purpose |
| :--- | :--- |
| [PRD_SUMMARY.md](./PRD_SUMMARY.md) | Distilled product vision, core pillars, user journeys, MVP scope, and non-goals from SendJoy PRD v1.0 (Dec 14, 2026). |
| [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) | "Warm Modernism" visual direction (Luma-inspired), typography hierarchy (`Bricolage Grotesque` + `Inter` + `Geist Mono`), OKLCH semantic tokens, and shadcn `base-mira` standards. |
| [PROGRESS.md](./PROGRESS.md) | Chronological milestone log, implemented routes/components, verification checks, and recommended next engineering phases. |

## Stack Snapshot

- **Framework**: Next.js `16.5.1` (App Router, `cacheComponents: true`, Turbopack)
- **Language**: TypeScript `^5` (strict mode)
- **UI Primitives**: shadcn (`base-mira` style) on `@base-ui/react` + Tailwind CSS v4
- **Icons**: `@hugeicons/react` + `@hugeicons/core-free-icons`
- **Package Manager**: `pnpm` (`12.23.0`)
