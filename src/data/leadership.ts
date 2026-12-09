export type LeadershipTier = "president-director" | "board-of-directors";

export interface ExecutiveProfile {
  id: string;
  tier: LeadershipTier;
  tierLabel: string;
  positionTitle: string;
  namePlaceholder: string;
  entity: string;
  initialsPlaceholder: string;
  photoPath?: string;
  photoAlt?: string;
  executiveQuote?: string;
  mandatePlaceholder: string;
  credentialsPlaceholder?: string;
}

export const LEADERSHIP_TIERS: {
  id: LeadershipTier;
  label: string;
  description: string;
}[] = [
  {
    id: "president-director",
    label: "Group President Director",
    description:
      "Executive leadership responsible for group-wide strategic direction, family shareholder alignment, and long-term capital allocation.",
  },
  {
    id: "board-of-directors",
    label: "Board of Directors",
    description:
      "Holding company directors overseeing corporate governance, portfolio development, financial stewardship, and strategic risk oversight.",
  },
];

export const EXECUTIVE_PROFILES: ExecutiveProfile[] = [
  {
    id: "pres-dir-1",
    tier: "president-director",
    tierLabel: "Group President Director",
    positionTitle: "President Director — Artha Adikara Group",
    namePlaceholder: "Hansel Varian P",
    entity: "Artha Adikara Group (Holding)",
    initialsPlaceholder: "HV",
    photoPath: "/images/leadership/president-director.jpg",
    photoAlt: "Hansel Varian P — President Director of Artha Adikara Group",
    executiveQuote:
      "At Artha Adikara Group, we believe enduring enterprises are built on patience, integrity, and dependable execution. Our focus is not on short-term cycles, but on strengthening strategic real-economy foundations across trade, maritime logistics, supply chain infrastructure, and energy—creating lasting value for our partners, our people, and Indonesia.",
    mandatePlaceholder:
      "Leads holding-level strategic direction, family shareholder alignment, and long-term capital stewardship across Artha Adikara Group's operating subsidiaries in agro-industrial manufacturing, international trade, maritime shipping, supply chain warehousing, modern retail, and energy infrastructure.",
  },
  {
    id: "bod-1",
    tier: "board-of-directors",
    tierLabel: "Board of Directors",
    positionTitle: "Director — Finance & Capital Stewardship",
    namePlaceholder: "Angel Christina P",
    entity: "Artha Adikara Group (Holding)",
    initialsPlaceholder: "AC",
    photoPath: "/images/leadership/director-finance.jpg",
    photoAlt:
      "Angel Christina P — Director of Finance & Capital Stewardship, Artha Adikara Group",
    mandatePlaceholder:
      "Oversees group financial governance, treasury discipline, capital allocation, and audit coordination across Artha Adikara Group and its operating subsidiaries.",
  },
  {
    id: "bod-2",
    tier: "board-of-directors",
    tierLabel: "Board of Directors",
    positionTitle: "Director — Strategy & Business Development",
    namePlaceholder: "Andrias Ruddy P",
    entity: "Artha Adikara Group (Holding)",
    initialsPlaceholder: "AR",
    photoPath: "/images/leadership/director-strategy.jpg",
    photoAlt:
      "Andrias Ruddy P — Director of Strategy & Business Development, Artha Adikara Group",
    mandatePlaceholder:
      "Directs national business expansion, cross-sector partnership evaluation, and long-term portfolio development across the Group's strategic real-economy verticals.",
  },
];
