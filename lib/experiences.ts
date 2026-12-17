export type ExperienceType =
  | "greeting"
  | "gift"
  | "squeeze"
  | "bonanza"
  | "event";

export type ExperienceAccent = "spectrum" | "obsidian" | "sunset" | "orchid";

export type RevealAnimation =
  | "envelope"
  | "confetti"
  | "curtain"
  | "flip"
  | "fade";

export type MediaTreatment = "none" | "photo" | "video" | "voice";

export interface ExperienceConfig {
  slug: string;
  type: ExperienceType;
  templateId: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  senderName: string;
  recipientName: string;
  message: string;
  ctaLabel: string;
  accent: ExperienceAccent;
  animation: RevealAnimation;
  tone: "Warm & Friendly" | "Luxury Minimal" | "Festive Joy" | "Direct & Urgent";
  language: string;
  mediaType: MediaTreatment;
  showCountdown: boolean;
  countdownLabel?: string;
  secretNote?: string;
  scheduledAt?: string;
  // Gift specific
  giftValue?: string;
  voucherCode?: string;
  singleUseOnly?: boolean;
  // Squeeze specific
  benefits?: string[];
  collectPhone?: boolean;
  collectCompany?: boolean;
  consentText?: string;
  submitOutcome?: "thank-you" | "redirect" | "gated-download";
  // Bonanza / Commerce specific
  currency?: "NGN" | "USD";
  price?: string;
  compareAtPrice?: string;
  stockRemaining?: number;
  variants?: string[];
  couponCode?: string;
  paymentRail?: "monnify-fiat" | "solana-planned";
  sellerDisclosure?: string;
  // Event / RSVP specific
  eventDate?: string;
  eventVenue?: string;
  maxPartySize?: number;
}

export interface StudioTemplate {
  id: string;
  type: ExperienceType;
  name: string;
  subtitle: string;
  gradientClass: string;
  accent: ExperienceAccent;
  animation: RevealAnimation;
  badgeText: string;
}

export interface DashboardExperienceRow {
  slug: string;
  title: string;
  type: ExperienceType;
  status: "Published" | "Draft" | "Scheduled";
  views: number;
  actions: number;
  conversionLabel: string;
  updatedAt: string;
}

export interface DashboardActivityRow {
  id: string;
  experienceTitle: string;
  kind: "Lead" | "Order" | "Redemption" | "RSVP";
  actor: string;
  detail: string;
  state: "Verified" | "Redeemed" | "Confirmed" | "Pending";
  timestamp: string;
}

export const EXPERIENCE_TYPE_META: Record<
  ExperienceType,
  {
    label: string;
    shortLabel: string;
    description: string;
    outcomeLabel: string;
  }
> = {
  greeting: {
    label: "Greeting & Reveal",
    shortLabel: "Greeting",
    description:
      "Festive cards, milestones, and branded notes with animated reveals and media.",
    outcomeLabel: "Open & reply",
  },
  gift: {
    label: "Digital Gift & Voucher",
    shortLabel: "Digital Gift",
    description:
      "Fixed-value gift cards with unguessable codes, QR validation, and scheduled drops.",
    outcomeLabel: "Reveal & redeem",
  },
  squeeze: {
    label: "Squeeze & Lead Page",
    shortLabel: "Squeeze Page",
    description:
      "High-converting waitlist, newsletter, or gated offer pages with consent capture.",
    outcomeLabel: "Capture lead",
  },
  bonanza: {
    label: "Flash Sale & Bonanza",
    shortLabel: "Flash Sale",
    description:
      "Single-product drops with variants, stock guards, coupons, and Monnify checkout.",
    outcomeLabel: "Complete order",
  },
  event: {
    label: "Invitation & RSVP",
    shortLabel: "Events & RSVP",
    description:
      "Clean event invitations with party size limits, custom questions, and QR passes.",
    outcomeLabel: "Confirm RSVP",
  },
};

export const STUDIO_TEMPLATES: StudioTemplate[] = [
  {
    id: "tpl-evergreen-holiday",
    type: "greeting",
    name: "Winter Gala",
    subtitle: "Deep emerald & gold festive reveal",
    gradientClass:
      "bg-gradient-to-br from-[#23192D] via-[#4A1C40] to-[#1A1B20] text-white",
    accent: "spectrum",
    animation: "envelope",
    badgeText: "Holiday",
  },
  {
    id: "tpl-midnight-spark",
    type: "greeting",
    name: "Midnight Spark",
    subtitle: "Charcoal slate & sunset peach glow",
    gradientClass:
      "bg-gradient-to-br from-[#1C1D22] via-[#2D1B2E] to-[#3B1E26] text-white",
    accent: "sunset",
    animation: "confetti",
    badgeText: "New Year",
  },
  {
    id: "tpl-ivory-thankyou",
    type: "greeting",
    name: "Ivory Note",
    subtitle: "Warm porcelain & soft rose sheen",
    gradientClass:
      "bg-gradient-to-br from-stone-100 via-rose-50 to-purple-50 text-zinc-900",
    accent: "orchid",
    animation: "curtain",
    badgeText: "Thank You",
  },
  {
    id: "tpl-minimal-toast",
    type: "greeting",
    name: "Studio Toast",
    subtitle: "Crisp monochrome milestone",
    gradientClass:
      "bg-gradient-to-br from-zinc-900 via-neutral-900 to-zinc-800 text-white",
    accent: "obsidian",
    animation: "flip",
    badgeText: "Milestone",
  },
  {
    id: "tpl-gift-roastery",
    type: "gift",
    name: "Roastery Pass",
    subtitle: "Coffee & pastry gift voucher",
    gradientClass:
      "bg-gradient-to-br from-[#2A1B3D] via-[#442148] to-[#1E1F24] text-white",
    accent: "spectrum",
    animation: "flip",
    badgeText: "₦25,000",
  },
  {
    id: "tpl-gift-atelier",
    type: "gift",
    name: "Atelier Credit",
    subtitle: "Single-use store credit + QR",
    gradientClass:
      "bg-gradient-to-br from-stone-100 via-orange-50 to-rose-50 text-zinc-900",
    accent: "sunset",
    animation: "envelope",
    badgeText: "VIP Gift",
  },
  {
    id: "tpl-squeeze-cohort",
    type: "squeeze",
    name: "Cohort Waitlist",
    subtitle: "Focused founder launch page",
    gradientClass:
      "bg-gradient-to-br from-[#1B1C20] via-[#2B1B36] to-[#17181C] text-white",
    accent: "orchid",
    animation: "fade",
    badgeText: "Waitlist",
  },
  {
    id: "tpl-squeeze-gated",
    type: "squeeze",
    name: "Gated Playbook",
    subtitle: "Lead capture -> instant download",
    gradientClass:
      "bg-gradient-to-br from-neutral-100 via-zinc-100 to-stone-200 text-zinc-900",
    accent: "obsidian",
    animation: "curtain",
    badgeText: "Lead Magnet",
  },
  {
    id: "tpl-bonanza-folio",
    type: "bonanza",
    name: "Limited Batch",
    subtitle: "48h product drop with variants",
    gradientClass:
      "bg-gradient-to-br from-[#191A1F] via-[#2D1A2D] to-[#2B1C1E] text-white",
    accent: "spectrum",
    animation: "fade",
    badgeText: "Flash Sale",
  },
  {
    id: "tpl-bonanza-bundle",
    type: "bonanza",
    name: "Holiday Bonanza",
    subtitle: "Bundle pricing + countdown timer",
    gradientClass:
      "bg-gradient-to-br from-[#351B28] via-[#23192D] to-[#18191E] text-white",
    accent: "sunset",
    animation: "confetti",
    badgeText: "Bundle",
  },
  {
    id: "tpl-event-salon",
    type: "event",
    name: "Founder Salon",
    subtitle: "Intimate dinner & RSVP pass",
    gradientClass:
      "bg-gradient-to-br from-[#23192D] via-[#1C1D22] to-[#141518] text-white",
    accent: "orchid",
    animation: "curtain",
    badgeText: "RSVP",
  },
  {
    id: "tpl-event-launch",
    type: "event",
    name: "Launch Night",
    subtitle: "Guestlist confirmation + QR",
    gradientClass:
      "bg-gradient-to-br from-zinc-100 via-purple-50 to-rose-50 text-zinc-900",
    accent: "spectrum",
    animation: "fade",
    badgeText: "Ticket",
  },
];

export const STARTER_EXPERIENCES: Record<ExperienceType, ExperienceConfig> = {
  greeting: {
    slug: "holiday-spark",
    type: "greeting",
    templateId: "tpl-evergreen-holiday",
    categoryLabel: "Year-End Appreciation",
    title: "Warmest wishes for an extraordinary 2027",
    subtitle: "A personal note from the Studio Kora team",
    senderName: "Adaeze & Studio Kora",
    recipientName: "Tunde",
    message:
      "Wishing you and your family a joyful season and a prosperous New Year! Every shared launch and quiet milestone made this year unforgettable.",
    ctaLabel: "Open Your Greeting",
    accent: "spectrum",
    animation: "envelope",
    tone: "Warm & Friendly",
    language: "English",
    mediaType: "voice",
    showCountdown: true,
    countdownLabel: "New Year Toast · 14d left",
    secretNote: "Private VIP dinner invite unlocked for January 16.",
  },
  gift: {
    slug: "atelier-gift-voucher",
    type: "gift",
    templateId: "tpl-gift-roastery",
    categoryLabel: "Curated Digital Gift",
    title: "Coffee & pastries on us this Friday",
    subtitle: "Redeemable in-store or online with your private code",
    senderName: "Chidi Okafor",
    recipientName: "Amara",
    message:
      "Happy work anniversary! Take a quiet morning off and enjoy anything from the winter menu at Kora Roastery.",
    ctaLabel: "Reveal Gift Voucher",
    accent: "spectrum",
    animation: "flip",
    tone: "Warm & Friendly",
    language: "English",
    mediaType: "none",
    showCountdown: false,
    giftValue: "₦25,000",
    voucherCode: "SJ-849K-29VQ",
    singleUseOnly: true,
  },
  squeeze: {
    slug: "early-access-waitlist",
    type: "squeeze",
    templateId: "tpl-squeeze-cohort",
    categoryLabel: "Founder Release · Waitlist",
    title: "Reserve your spot for the Spring Cohort",
    subtitle:
      "Four live product-design workshops, weekly office hours, and direct portfolio feedback. Limited to 40 builders.",
    senderName: "Nadia Bello · Design Guild",
    recipientName: "Guest",
    message: "Get the syllabus and priority registration link straight to your inbox.",
    ctaLabel: "Request Early Access",
    accent: "obsidian",
    animation: "fade",
    tone: "Luxury Minimal",
    language: "English",
    mediaType: "none",
    showCountdown: true,
    countdownLabel: "Closes in 03d 11h",
    benefits: [
      "4 live interactive critique sessions",
      "Full Figma & component token kit",
      "Private alumni directory access",
    ],
    collectPhone: false,
    collectCompany: true,
    consentText: "Send me cohort updates and syllabus materials. Unsubscribe anytime.",
    submitOutcome: "thank-you",
  },
  bonanza: {
    slug: "solstice-flash-bonanza",
    type: "bonanza",
    templateId: "tpl-bonanza-folio",
    categoryLabel: "48-Hour Bonanza Offer",
    title: "Linen Desk Folio — Limited Batch",
    subtitle:
      "Hand-stitched waxed canvas and vegetable-tanned leather sleeve for 14-inch laptops and field notebooks.",
    senderName: "Zuri Craft Goods · Lagos",
    recipientName: "Shopper",
    message: "Ships within 48 hours nationwide with tracked courier delivery.",
    ctaLabel: "Reserve & Pay",
    accent: "spectrum",
    animation: "fade",
    tone: "Direct & Urgent",
    language: "English",
    mediaType: "photo",
    showCountdown: true,
    countdownLabel: "Flash price ends in 18h 42m",
    currency: "NGN",
    price: "₦38,500",
    compareAtPrice: "₦52,000",
    stockRemaining: 7,
    variants: ["14-inch · Obsidian", "14-inch · Slate", "16-inch · Obsidian"],
    couponCode: "EARLY10",
    paymentRail: "monnify-fiat",
    sellerDisclosure:
      "Sold by Zuri Craft Goods · 7-day unused return policy · Monnify-verified checkout",
  },
  event: {
    slug: "founder-winter-salon",
    type: "event",
    templateId: "tpl-event-salon",
    categoryLabel: "Private Invitation · RSVP",
    title: "Winter Design & Commerce Salon",
    subtitle:
      "An evening of product demos, small plates, and conversations with Lagos builders and independent brands.",
    senderName: "SendJoy & Kora Collective",
    recipientName: "Guest",
    message: "Confirm your seat below to generate your personal QR entry pass.",
    ctaLabel: "Confirm RSVP",
    accent: "orchid",
    animation: "curtain",
    tone: "Luxury Minimal",
    language: "English",
    mediaType: "none",
    showCountdown: true,
    countdownLabel: "Thursday · 6:30 PM WAT",
    eventDate: "Dec 21, 2026 · 6:30 PM WAT",
    eventVenue: "Kora Courtyard, Victoria Island · Lagos",
    maxPartySize: 2,
  },
};

export const ALL_EXPERIENCES_LIST: ExperienceConfig[] = Object.values(
  STARTER_EXPERIENCES
);

export function getExperienceBySlug(slug: string): ExperienceConfig | undefined {
  return ALL_EXPERIENCES_LIST.find((exp) => exp.slug === slug);
}

export const DASHBOARD_EXPERIENCES: DashboardExperienceRow[] = [
  {
    slug: "holiday-spark",
    title: "Warmest wishes for an extraordinary 2027",
    type: "greeting",
    status: "Published",
    views: 1284,
    actions: 892,
    conversionLabel: "69.5% open rate",
    updatedAt: "2 hours ago",
  },
  {
    slug: "atelier-gift-voucher",
    title: "Coffee & pastries on us this Friday",
    type: "gift",
    status: "Published",
    views: 42,
    actions: 31,
    conversionLabel: "31 / 40 redeemed",
    updatedAt: "Yesterday",
  },
  {
    slug: "early-access-waitlist",
    title: "Reserve your spot for the Spring Cohort",
    type: "squeeze",
    status: "Published",
    views: 3190,
    actions: 644,
    conversionLabel: "20.2% lead conv.",
    updatedAt: "3 days ago",
  },
  {
    slug: "solstice-flash-bonanza",
    title: "Linen Desk Folio — Limited Batch",
    type: "bonanza",
    status: "Scheduled",
    views: 876,
    actions: 93,
    conversionLabel: "₦3,580,500 GMV",
    updatedAt: "Dec 12, 2026",
  },
  {
    slug: "founder-winter-salon",
    title: "Winter Design & Commerce Salon",
    type: "event",
    status: "Published",
    views: 215,
    actions: 64,
    conversionLabel: "64 / 70 seats",
    updatedAt: "4 hours ago",
  },
];

export const DASHBOARD_ACTIVITIES: DashboardActivityRow[] = [
  {
    id: "act-1",
    experienceTitle: "Linen Desk Folio — Limited Batch",
    kind: "Order",
    actor: "Ibrahim Musa",
    detail: "1x 14-inch · Obsidian · ₦38,500",
    state: "Verified",
    timestamp: "14m ago",
  },
  {
    id: "act-2",
    experienceTitle: "Coffee & pastries on us this Friday",
    kind: "Redemption",
    actor: "Amara Nwosu",
    detail: "Code SJ-849K-29VQ validated at Kora Roastery",
    state: "Redeemed",
    timestamp: "1h ago",
  },
  {
    id: "act-3",
    experienceTitle: "Reserve your spot for the Spring Cohort",
    kind: "Lead",
    actor: "sade.adebayo@studio.ng",
    detail: "Opted into cohort syllabus updates",
    state: "Confirmed",
    timestamp: "3h ago",
  },
  {
    id: "act-4",
    experienceTitle: "Winter Design & Commerce Salon",
    kind: "RSVP",
    actor: "Tunde Bakare (+1)",
    detail: "Confirmed attendance · Pass SJ-RSVP-402",
    state: "Confirmed",
    timestamp: "5h ago",
  },
];
