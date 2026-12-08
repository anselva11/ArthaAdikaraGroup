export type LeadershipTier =
  | "president-director"
  | "board-of-directors"
  | "subsidiary-leadership";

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

export const LEADERSHIP_TIERS: { id: LeadershipTier; label: string; description: string }[] = [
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
  {
    id: "subsidiary-leadership",
    label: "Subsidiary Leadership",
    description:
      "Managing directors and executive leads guiding independent day-to-day operations across the six operating companies.",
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
      "Leads holding-level strategic direction, family shareholder alignment, and long-term capital stewardship across Artha Adikara Group's operating subsidiaries in international trade, maritime shipping, supply chain warehousing, and energy infrastructure.",
  },
  {
    id: "bod-1",
    tier: "board-of-directors",
    tierLabel: "Board of Directors",
    positionTitle: "Director — Finance & Capital Stewardship",
    namePlaceholder: "[Board Member Name — Editable]",
    entity: "Artha Adikara Group (Holding)",
    initialsPlaceholder: "BD",
    mandatePlaceholder:
      "[Editable board mandate: Oversees group financial governance, treasury discipline, capital allocation, and audit coordination.]",
    credentialsPlaceholder: "[Editable credentials & executive experience]",
  },
  {
    id: "bod-2",
    tier: "board-of-directors",
    tierLabel: "Board of Directors",
    positionTitle: "Director — Strategy & Business Development",
    namePlaceholder: "[Board Member Name — Editable]",
    entity: "Artha Adikara Group (Holding)",
    initialsPlaceholder: "BD",
    mandatePlaceholder:
      "[Editable board mandate: Directs national business expansion, cross-sector partnership evaluation, and long-term portfolio development.]",
    credentialsPlaceholder: "[Editable credentials & executive experience]",
  },
  {
    id: "sub-lead-1",
    tier: "subsidiary-leadership",
    tierLabel: "Subsidiary Leadership",
    positionTitle: "Director — Global Expor Indonesia",
    namePlaceholder: "[Subsidiary Leader Name — Editable]",
    entity: "Global Expor Indonesia",
    initialsPlaceholder: "GE",
    mandatePlaceholder:
      "[Editable subsidiary mandate: Oversees international commodity export operations, supplier quality standards, and export buyer partnerships.]",
    credentialsPlaceholder: "[Editable leadership background]",
  },
  {
    id: "sub-lead-2",
    tier: "subsidiary-leadership",
    tierLabel: "Subsidiary Leadership",
    positionTitle: "Director — Hansai Shipping Line",
    namePlaceholder: "[Subsidiary Leader Name — Editable]",
    entity: "Hansai Shipping Line",
    initialsPlaceholder: "HS",
    mandatePlaceholder:
      "[Editable subsidiary mandate: Directs maritime freight operations, shipping line coordination, and port-to-port logistics reliability.]",
    credentialsPlaceholder: "[Editable leadership background]",
  },
  {
    id: "sub-lead-3",
    tier: "subsidiary-leadership",
    tierLabel: "Subsidiary Leadership",
    positionTitle: "Director — Emerald Energies",
    namePlaceholder: "[Subsidiary Leader Name — Editable]",
    entity: "Emerald Energies",
    initialsPlaceholder: "EE",
    mandatePlaceholder:
      "[Editable subsidiary mandate: Leads power infrastructure supply, renewable energy engineering, and utility-grade project execution.]",
    credentialsPlaceholder: "[Editable leadership background]",
  },
  {
    id: "sub-lead-4",
    tier: "subsidiary-leadership",
    tierLabel: "Subsidiary Leadership",
    positionTitle: "Director — Zhonglian Supply Indonesia",
    namePlaceholder: "[Subsidiary Leader Name — Editable]",
    entity: "Zhonglian Supply Indonesia",
    initialsPlaceholder: "ZL",
    mandatePlaceholder:
      "[Editable subsidiary mandate: Oversees industrial warehousing facilities, cold and dry storage operations, and B2B distribution services.]",
    credentialsPlaceholder: "[Editable leadership background]",
  },
  {
    id: "sub-lead-5",
    tier: "subsidiary-leadership",
    tierLabel: "Subsidiary Leadership",
    positionTitle: "Director — Agrinusa Industries",
    namePlaceholder: "[Subsidiary Leader Name — Editable]",
    entity: "PT Agrinusa Industri Indonesia",
    initialsPlaceholder: "AI",
    mandatePlaceholder:
      "[Editable subsidiary mandate: Leads agro-industrial manufacturing operations, food-grade processing quality, and domestic/global B2B ingredient supply.]",
    credentialsPlaceholder: "[Editable leadership background]",
  },
  {
    id: "sub-lead-6",
    tier: "subsidiary-leadership",
    tierLabel: "Subsidiary Leadership",
    positionTitle: "Director — Freshway Supermarket",
    namePlaceholder: "[Subsidiary Leader Name — Editable]",
    entity: "Freshway Supermarket",
    initialsPlaceholder: "FS",
    mandatePlaceholder:
      "[Editable subsidiary mandate: Directs fresh grocery retail operations, farm-sourced procurement, cold-chain delivery, and customer experience.]",
    credentialsPlaceholder: "[Editable leadership background]",
  },
];
