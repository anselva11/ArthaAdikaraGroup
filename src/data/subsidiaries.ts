export interface Subsidiary {
  id: string;
  name: string;
  shortName: string;
  industry: string;
  ecosystemStage: string;
  ecosystemRole: string;
  website: string;
  logoPath: string;
  imagePath: string;
  imageAlt: string;
  tagline: string;
  description: string;
  keyFocusAreas: string[];
  governanceNote: string;
}

export const SUBSIDIARIES: Subsidiary[] = [
  {
    id: "agrinusa-industries",
    name: "AGRINUSA INDUSTRIES",
    shortName: "Agrinusa Industries",
    industry: "Agro-Industrial Manufacturing",
    ecosystemStage: "01",
    ecosystemRole: "Agro-Industrial Processing",
    website: "https://agrinusaindustri.vercel.app",
    logoPath: "/images/logos/agrinusa-navy.png",
    imagePath: "/images/sub-agro.jpg",
    imageAlt: "PT Agrinusa Industri Indonesia agro-industrial manufacturing plant",
    tagline: "Connecting Indonesian Agro-Resources with Global Demand",
    description:
      "An Indonesian agro-industrial manufacturing enterprise (PT Agrinusa Industri Indonesia) transforming domestic agricultural resources into standardized, high-value industrial ingredients for domestic and global B2B markets.",
    keyFocusAreas: [
      "Value-added agricultural commodity & coconut derivative processing",
      "Sanitary stainless steel food-grade manufacturing & quality assurance",
      "Traceable Indonesian smallholder sourcing & B2B industrial supply",
    ],
    governanceNote: "Independently managed operating subsidiary within the Artha Adikara Group portfolio.",
  },
  {
    id: "global-expor-indonesia",
    name: "GLOBAL EXPOR INDONESIA",
    shortName: "Global Expor Indonesia",
    industry: "International Trade & Export",
    ecosystemStage: "02",
    ecosystemRole: "International Trade",
    website: "https://globalexporindonesia.com",
    logoPath: "/images/logos/global-expor-navy.png",
    imagePath: "/images/sub-trade.jpg",
    imageAlt: "International export port terminal with container gantry cranes",
    tagline: "Bridging Indonesian Commodities with International Markets",
    description:
      "An international trade and export enterprise focused on sourcing, quality preparation, and cross-border export of Indonesian agricultural and industrial commodities to global buyers.",
    keyFocusAreas: [
      "Export-grade commodity sourcing & quality standardization",
      "Cross-border B2B trade documentation & export readiness",
      "Long-term international buyer & supplier relationships",
    ],
    governanceNote: "Independently managed operating subsidiary within the Artha Adikara Group portfolio.",
  },
  {
    id: "hansai-shipping-line",
    name: "HANSAI SHIPPING LINE",
    shortName: "Hansai Shipping Line",
    industry: "Maritime, Shipping & Logistics",
    ecosystemStage: "03",
    ecosystemRole: "Shipping & Maritime",
    website: "https://hansaishippingline.vercel.app",
    logoPath: "/images/logos/hansai-navy.png",
    imagePath: "/images/sub-shipping.jpg",
    imageAlt: "Hansai Shipping Line branded maritime containers at port terminal",
    tagline: "Moving Business Beyond Borders with Maritime Precision",
    description:
      "A maritime shipping and freight logistics operator providing ocean cargo movement, intermodal transport coordination, and port-to-port customs solutions.",
    keyFocusAreas: [
      "Ocean freight & containerized maritime shipping",
      "Intermodal port-to-inland transport coordination",
      "Customs clearance & shipment visibility",
    ],
    governanceNote: "Independently managed operating subsidiary within the Artha Adikara Group portfolio.",
  },
  {
    id: "zhonglian-supply-indonesia",
    name: "ZHONGLIAN SUPPLY INDONESIA",
    shortName: "Zhonglian Supply Indonesia",
    industry: "Supply Chain, Warehousing & Distribution",
    ecosystemStage: "04",
    ecosystemRole: "Warehousing & Distribution",
    website: "https://zhongliansupplyindonesia.vercel.app",
    logoPath: "/images/logos/zhonglian-navy.png",
    imagePath: "/images/sub-supply.jpg",
    imageAlt: "Modern industrial logistics warehouse and distribution docks",
    tagline: "Structured Warehousing & B2B Supply Chain Infrastructure",
    description:
      "An industrial warehousing and supply chain service provider supporting corporate clients with dry storage, temperature-controlled warehousing, and structured B2B distribution capacity.",
    keyFocusAreas: [
      "Industrial dry warehousing & high-bay racking",
      "Cold storage facilities & inventory stewardship",
      "Long-term B2B warehouse leasing & distribution",
    ],
    governanceNote: "Independently managed operating subsidiary within the Artha Adikara Group portfolio.",
  },
  {
    id: "freshway-supermarket",
    name: "FRESHWAY SUPERMARKET",
    shortName: "Freshway Supermarket",
    industry: "Modern Retail & Fresh Grocery",
    ecosystemStage: "05",
    ecosystemRole: "Retail & Consumer Distribution",
    website: "https://freshwaymarkets.vercel.app",
    logoPath: "/images/logos/freshway-navy.png",
    imagePath: "/images/sub-retail.jpg",
    imageAlt: "Freshway Supermarket refrigerated fresh produce and grocery aisle",
    tagline: "Premium Online Grocery & Farm-Fresh Delivery",
    description:
      "A modern fresh grocery and omnichannel retail enterprise offering farm-sourced vegetables, fruits, dairy, proteins, and daily household essentials with cold-chain packaging and scheduled urban delivery.",
    keyFocusAreas: [
      "Farm-sourced organic produce, dairy, meat & daily pantry essentials",
      "Cold-chain insulated packaging & rapid urban grocery fulfillment",
      "Omnichannel retail distribution connecting producers to households",
    ],
    governanceNote: "Independently managed operating subsidiary within the Artha Adikara Group portfolio.",
  },
  {
    id: "emerald-energies",
    name: "EMERALD ENERGIES",
    shortName: "Emerald Energies",
    industry: "Energy & Infrastructure",
    ecosystemStage: "06",
    ecosystemRole: "Energy & Infrastructure",
    website: "https://emeraldenergies.vercel.app",
    logoPath: "/images/logos/emerald-navy.png",
    imagePath: "/images/sub-energy.jpg",
    imageAlt: "Electrical power substation and solar energy infrastructure",
    tagline: "Engineering Reliable Energy & Power Infrastructure",
    description:
      "An energy infrastructure and renewable power solutions company specializing in the supply, engineering, and development of electrical power systems, transformers, switchgear, and solar energy assets.",
    keyFocusAreas: [
      "Power infrastructure, medium-voltage switchgear & transformers",
      "Commercial & utility-scale solar photovoltaic systems",
      "Battery energy storage systems (BESS) & engineering supply",
    ],
    governanceNote: "Independently managed operating subsidiary within the Artha Adikara Group portfolio.",
  },
];

export const ECOSYSTEM_FLOW = [
  {
    step: "01",
    sector: "Agro-Industrial Manufacturing",
    company: "AGRINUSA INDUSTRIES",
    website: "https://agrinusaindustri.vercel.app",
    summary:
      "Converts Indonesian agricultural harvests into standardized, food-grade industrial ingredients.",
    complementaryLink: "Produces export-ready and retail-ready commodities.",
  },
  {
    step: "02",
    sector: "International Trade",
    company: "GLOBAL EXPOR INDONESIA",
    website: "https://globalexporindonesia.com",
    summary:
      "Originates export-grade commodities and connects Indonesian production with international demand.",
    complementaryLink: "Generates cross-border cargo flows suited for maritime carriage.",
  },
  {
    step: "03",
    sector: "Shipping & Maritime",
    company: "HANSAI SHIPPING LINE",
    website: "https://hansaishippingline.vercel.app",
    summary:
      "Facilitates maritime freight, containerized shipping, and cross-border port movements.",
    complementaryLink: "Connects port gateways with inland storage and distribution hubs.",
  },
  {
    step: "04",
    sector: "Warehousing & Distribution",
    company: "ZHONGLIAN SUPPLY INDONESIA",
    website: "https://zhongliansupplyindonesia.vercel.app",
    summary:
      "Provides industrial dry and temperature-controlled warehousing for structured inventory staging.",
    complementaryLink: "Supports downstream cold-chain and retail replenishment.",
  },
  {
    step: "05",
    sector: "Modern Retail & Fresh Grocery",
    company: "FRESHWAY SUPERMARKET",
    website: "https://freshwaymarkets.vercel.app",
    summary:
      "Delivers farm-fresh produce, organic food staples, and daily essentials directly to consumers.",
    complementaryLink: "Completes downstream distribution with cold-chain reliability.",
  },
  {
    step: "06",
    sector: "Energy & Infrastructure",
    company: "EMERALD ENERGIES",
    website: "https://emeraldenergies.vercel.app",
    summary:
      "Supplies electrical power systems, substation equipment, and renewable energy infrastructure.",
    complementaryLink: "Supports long-term national industrial capacity across strategic zones.",
  },
];
