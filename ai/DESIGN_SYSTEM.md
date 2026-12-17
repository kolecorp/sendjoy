# SendJoy Design System — Monochrome Architectural Luxury

Inspired by the editorial restraint of **Jony Ive / Dieter Rams / Linear / Luma** and aligned strictly with **PRD Section 9**.

## 1. Visual Philosophy
- **97% Neutral Precision**: Pure Alabaster (`oklch(0.986 0 0)`) and `#FFFFFF` cards in light mode; **Refined Charcoal-Black (`oklch(0.115 0 0)`)** with `#111114` elevated cards (`oklch(0.152 0 0)`) and crisp `1px` `white/9%` borders in dark mode—zero jarring colors, zero muddy brown tints.
- **High-Contrast Primary Ink**: Deep Obsidian (`oklch(0.135 0 0)`) buttons in light mode and crisp Alabaster (`oklch(0.965 0 0)`) buttons in dark mode, with subtle semantic status dots (`--joy-emerald`) reserved strictly for live saved/verified telemetry.
- **Atmospheric Textures**: Subtle inline-SVG fractal **film noise** (`.bg-noise`), faint architectural hairline grids (`.bg-grid-hairline`), and soft neutral spotlight radial glows.
- **Flat-to-Translucent Header**: Flat, borderless, shadowless header at `scrollY === 0` spanning `75%` desktop width (`92%` mobile), transitioning smoothly to translucent frosted glass (`bg-background/72 backdrop-blur-xl`) when scrolled.
- **75% Desktop Container Rule**: Consistent `w-[92%] lg:w-[75%]` framing across Header, Footer, Landing, Studio, Dashboard, and Recipient views.

## 2. Typography Stack
Configured via `next/font/google` in `app/layout.tsx` and mapped to Tailwind v4 `@theme inline` in `app/globals.css`:

| Role | CSS Variable | Font Family | Usage |
| :--- | :--- | :--- | :--- |
| **Display / Headings** | `--font-heading` (`font-heading`) | **Bricolage Grotesque** | Hero headlines (`clamp()` fluid scale, `-0.036em` tracking), section headers, card titles (`CardTitle`). |
| **Body / UI** | `--font-sans` (`font-sans`) | **Inter** | Editorial copy (`text-wrap: pretty`), navigation, forms, tables, buttons. |
| **Technical / Metadata** | `--font-mono` (`font-mono`) | **Geist Mono** | Shareable slugs (`sendjoy.app/e/...`), voucher codes, timestamps, metrics, payment state tags. |
