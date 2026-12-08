export type InvestmentSector = "Infrastructure" | "Energy";

export interface PublicEquityInvestment {
  ticker: "ADHI" | "BREN" | "BUMI" | "DEWA";
  exchange: "IDX";
  companyName: string;
  sector: InvestmentSector;
  subsector: string;
  status: "Active Equity Position";
  alignmentPillar: string;
  overview: string;
  strategicRationale: string[];
  disclosurePlaceholder: string;
}

export const INVESTMENT_PHILOSOPHY = [
  {
    code: "01",
    title: "Real-Economy Alignment",
    description:
      "Focusing public-market capital on foundational Indonesian industries—national infrastructure, power generation, and energy supply chains—that mirror our long-term holding perspective.",
  },
  {
    code: "02",
    title: "Patient Capital Horizon",
    description:
      "Evaluating listed Indonesian enterprises on multi-year asset durability, industry positioning, and structural national development demand rather than short-term market noise.",
  },
  {
    code: "03",
    title: "Governance & Risk Discipline",
    description:
      "Maintaining clear separation between holding-level public equity portfolio positions and the independent operational management of our subsidiary companies.",
  },
] as const;

export const PUBLIC_EQUITY_HOLDINGS: PublicEquityInvestment[] = [
  {
    ticker: "ADHI",
    exchange: "IDX",
    companyName: "PT Adhi Karya (Persero) Tbk",
    sector: "Infrastructure",
    subsector: "Heavy Construction & Civil Engineering",
    status: "Active Equity Position",
    alignmentPillar: "National Infrastructure & Engineering",
    overview:
      "A major Indonesian state-owned construction and infrastructure engineering enterprise engaged in civil construction, EPC, property, and transit-oriented infrastructure development.",
    strategicRationale: [
      "Direct participation in Indonesia's long-term physical infrastructure buildout",
      "Complementary sector exposure alongside industrial logistics and energy assets",
      "Established institutional footprint across national engineering projects",
    ],
    disclosurePlaceholder:
      "[Editable position notes, holding tranche, or internal reference in src/data/investments.ts]",
  },
  {
    ticker: "BREN",
    exchange: "IDX",
    companyName: "PT Barito Renewables Energy Tbk",
    sector: "Infrastructure",
    subsector: "Utilities & Renewable Energy",
    status: "Active Equity Position",
    alignmentPillar: "Clean Power & Renewable Utilities",
    overview:
      "A leading Indonesian renewable energy company focused on utility-scale geothermal and clean power generation assets supporting Indonesia's energy transition.",
    strategicRationale: [
      "Long-term exposure to baseload renewable electricity infrastructure in Indonesia",
      "Strong thematic alignment with our Group's energy infrastructure vertical",
      "Resilient utility cash-flow characteristics backed by long-horizon power assets",
    ],
    disclosurePlaceholder:
      "[Editable position notes, holding tranche, or internal reference in src/data/investments.ts]",
  },
  {
    ticker: "BUMI",
    exchange: "IDX",
    companyName: "PT Bumi Resources Tbk",
    sector: "Energy",
    subsector: "Energy & Natural Resources Production",
    status: "Active Equity Position",
    alignmentPillar: "Energy & Commodity Value Chain",
    overview:
      "One of Indonesia's largest energy and natural resource producers with significant operations in coal production and resource supply serving domestic and regional industrial demand.",
    strategicRationale: [
      "Scale exposure to Indonesia's primary energy and industrial resource sector",
      "Alignment with regional commodity trade and maritime bulk logistics demand",
      "Strategic participation in foundational energy supply security",
    ],
    disclosurePlaceholder:
      "[Editable position notes, holding tranche, or internal reference in src/data/investments.ts]",
  },
  {
    ticker: "DEWA",
    exchange: "IDX",
    companyName: "PT Darma Henwa Tbk",
    sector: "Energy",
    subsector: "Mining Services & Contracting",
    status: "Active Equity Position",
    alignmentPillar: "Industrial & Energy Services",
    overview:
      "An Indonesian integrated mining services and contracting company providing contract mining, heavy equipment operations, and site infrastructure support across the energy sector.",
    strategicRationale: [
      "Operational services exposure across Indonesia's energy extraction supply chain",
      "Complementary positioning alongside primary energy and heavy logistics industries",
      "Long-term contracting footprint supporting industrial resource output",
    ],
    disclosurePlaceholder:
      "[Editable position notes, holding tranche, or internal reference in src/data/investments.ts]",
  },
];
