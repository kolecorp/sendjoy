# SendJoy — PRD v1.0 Engineering Summary

Source: *SendJoy Product Requirements Document v1.0 (14 December 2026)*.

## 1. Product Vision & Promise
**SendJoy** is an interactive digital experience and instant-commerce platform.
> **Product promise:** *Create something worth opening, send it anywhere, and measure what happens next.*

It bridges emotional digital moments (greetings, gifts, invitations) and practical conversion tools (squeeze pages, flash sales, bonanza offers) using **one shared creation-and-publishing engine**.

## 2. Core Product Pillars
1. **Digital Experiences**: Interactive greetings (tap-to-open, envelope reveal, hidden messages, countdowns), invitations, announcements, and personalized microsites.
2. **Digital Gifting**: Fixed-value gift cards, redeemable vouchers, unique hard-to-guess codes/QR codes, scheduled delivery, and redemption tracking.
3. **Instant Commerce**: Single-product & limited-catalog bonanza/flash-sale pages with variants, stock limits, countdowns, terms disclosure, and checkout.
4. **Business Distribution**: Brand kit (logo, colors, sender identity), bulk recipient CSV imports with merge fields, custom slugs/domains, and campaign analytics.
5. **Flexible Payments**: Fiat collection behind a provider abstraction (Monnify identified as Nigerian candidate; server-verified webhooks + idempotent orders). Crypto/stablecoin rails (e.g. Solana-compatible) are **explicitly a later-phase capability** subject to legal/compliance review.

## 3. Information Architecture
Organized around **outcomes**, not disconnected tools:
- **Home / Dashboard**: Recent drafts, published experiences, key performance signals, prominent create action.
- **Create / Studio**: Choose outcome (`Greeting`, `Gift`, `Invitation`, `Squeeze Page`, `Product / Bonanza`) -> Select template -> Customize -> Desktop/Mobile Preview -> Publish -> Share / Track.
- **Audience**: Contacts, recipient lists, CSV import, consent status.
- **Orders & Redemptions**: Payment states, voucher codes, redemption validation.
- **Analytics**: Views, CTA clicks, submissions, RSVPs, orders, redemptions, conversion rates.
- **Brand & Settings**: Logo, brand colors, sender identity, domains, payment settings.

## 4. UX & Design Mandates (PRD Section 9)
- Modern, confident, lightweight, premium; **avoid generic template-marketplace clutter**.
- Let the **created experience**—not editor chrome—remain the focus.
- Clean typography, deliberate spacing, clear hierarchy; **avoid unnecessary gradients, heavy shadows, decorative gray panels, and excessive visual effects**.
- **Recipient-first & One primary action** per focused page; minimize friction (no forced recipient signup).
- **WCAG 2.2 AA** target: accessible labels, keyboard navigation, visible focus states, sufficient contrast, reduced-motion support.

## 5. MVP Boundary vs. Later Releases
- **MVP (Experience Engine)**: Accounts, dashboard, template selection, visual editor with autosave & desktop/mobile preview, publish/shareable URL, basic analytics, personal greetings, and lead-gen squeeze pages.
- **Release 1 (Business & Gifting)**: Brand kit, CSV bulk recipients, corporate greetings, gift cards/vouchers, scheduled delivery, redemption validation.
- **Release 2 (Commerce)**: Product/bonanza offers, variants, server-side stock checks, Monnify fiat provider adapter, idempotent orders & receipts.
- **Release 3 (Events & Growth)**: Invitations, RSVP, QR codes, Secret Santa randomized assignments, referrals.
- **Release 4 (Advanced Platform)**: Crypto/stablecoin rails (post-compliance), template marketplace, group contributions.

## 6. Explicit Non-Goals (Initial Release)
- Full enterprise e-commerce / inventory / warehouse / shipping suite.
- Unrestricted general-purpose website builder.
- Acting as a payment processor or custodial crypto wallet.
- Public social creator feed.
