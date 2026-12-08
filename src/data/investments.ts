export type InvestmentSector = "Infrastructure" | "Energy";

export interface PublicEquityInvestment {
  ticker: "ADHI" | "BREN" | "BUMI" | "DEWA";
  exchange: "IDX";
  companyName: string;
  sector: InvestmentSector;
  subsector: string;
  allocationPercent: number;
  status: "Active Equity Position";
  alignmentPillar: string;
  overview: string;
  strategicRationale: string[];
}

export interface PortfolioAllocationItem {
  id: string;
  label: string;
  shortLabel: string;
  category: "Subsidiary & Private Equity" | "Public Equity (IDX)";
  sector: string;
  percentage: number;
  displayPercentage: string;
  color: string;
  topColor: string;
  sideColor: string;
  href: string;
  isExternal: boolean;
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
    allocationPercent: 7,
    status: "Active Equity Position",
    alignmentPillar: "National Infrastructure & Engineering",
    overview:
      "A major Indonesian state-owned construction and infrastructure engineering enterprise engaged in civil construction, EPC, property, and transit-oriented infrastructure development.",
    strategicRationale: [
      "Direct participation in Indonesia's long-term physical infrastructure buildout",
      "Complementary sector exposure alongside industrial logistics and energy assets",
      "Established institutional footprint across national engineering projects",
    ],
  },
  {
    ticker: "DEWA",
    exchange: "IDX",
    companyName: "PT Darma Henwa Tbk",
    sector: "Energy",
    subsector: "Mining Services & Contracting",
    allocationPercent: 6,
    status: "Active Equity Position",
    alignmentPillar: "Industrial & Energy Services",
    overview:
      "An Indonesian integrated mining services and contracting company providing contract mining, heavy equipment operations, and site infrastructure support across the energy sector.",
    strategicRationale: [
      "Operational services exposure across Indonesia's energy extraction supply chain",
      "Complementary positioning alongside primary energy and heavy logistics industries",
      "Long-term contracting footprint supporting industrial resource output",
    ],
  },
  {
    ticker: "BREN",
    exchange: "IDX",
    companyName: "PT Barito Renewables Energy Tbk",
    sector: "Infrastructure",
    subsector: "Utilities & Renewable Energy",
    allocationPercent: 5,
    status: "Active Equity Position",
    alignmentPillar: "Clean Power & Renewable Utilities",
    overview:
      "A leading Indonesian renewable energy company focused on utility-scale geothermal and clean power generation assets supporting Indonesia's energy transition.",
    strategicRationale: [
      "Long-term exposure to baseload renewable electricity infrastructure in Indonesia",
      "Strong thematic alignment with our Group's energy infrastructure vertical",
      "Resilient utility cash-flow characteristics backed by long-horizon power assets",
    ],
  },
  {
    ticker: "BUMI",
    exchange: "IDX",
    companyName: "PT Bumi Resources Tbk",
    sector: "Energy",
    subsector: "Energy & Natural Resources Production",
    allocationPercent: 5,
    status: "Active Equity Position",
    alignmentPillar: "Energy & Commodity Value Chain",
    overview:
      "One of Indonesia's largest energy and natural resource producers with significant operations in coal production and resource supply serving domestic and regional industrial demand.",
    strategicRationale: [
      "Scale exposure to Indonesia's primary energy and industrial resource sector",
      "Alignment with regional commodity trade and maritime bulk logistics demand",
      "Strategic participation in foundational energy supply security",
    ],
  },
];

export const PORTFOLIO_ALLOCATION: PortfolioAllocationItem[] = [
  {
    id: "hansai-shipping-line",
    label: "Hansai Shipping Line",
    shortLabel: "Hansai",
    category: "Subsidiary & Private Equity",
    sector: "Maritime, Shipping & Logistics",
    percentage: 90,
    displayPercentage: "90.00%",
    color: "#0B1F3A",
    topColor: "#173B65",
    sideColor: "#061224",
    href: "https://hansaishippingline.vercel.app",
    isExternal: true,
  },
  {
    id: "global-expor-indonesia",
    label: "PT Global Expor Indonesia",
    shortLabel: "Global Expor",
    category: "Subsidiary & Private Equity",
    sector: "International Trade & Export",
    percentage: 80,
    displayPercentage: "80.00%",
    color: "#102B4C",
    topColor: "#234C7C",
    sideColor: "#091A30",
    href: "https://globalexporindonesia.com",
    isExternal: true,
  },
  {
    id: "emerald-energies",
    label: "Emerald Energies",
    shortLabel: "Emerald",
    category: "Subsidiary & Private Equity",
    sector: "Energy & Infrastructure",
    percentage: 80,
    displayPercentage: "80.00%",
    color: "#173B65",
    topColor: "#2C5E96",
    sideColor: "#0E2540",
    href: "https://emeraldenergies.vercel.app",
    isExternal: true,
  },
  {
    id: "agrinusa-industries",
    label: "Agrinusa Industries",
    shortLabel: "Agrinusa",
    category: "Subsidiary & Private Equity",
    sector: "Agro-Industrial Manufacturing",
    percentage: 80,
    displayPercentage: "80.00%",
    color: "#1F4B7E",
    topColor: "#356BA6",
    sideColor: "#143154",
    href: "https://agrinusaindustri.vercel.app",
    isExternal: true,
  },
  {
    id: "zhonglian-supply-indonesia",
    label: "Zhonglian Supply Indonesia",
    shortLabel: "Zhonglian",
    category: "Subsidiary & Private Equity",
    sector: "Warehousing & Distribution",
    percentage: 75,
    displayPercentage: "75.00%",
    color: "#2F5F91",
    topColor: "#467CB4",
    sideColor: "#1E4064",
    href: "https://zhongliansupplyindonesia.vercel.app",
    isExternal: true,
  },
  {
    id: "freshway-supermarket",
    label: "FreshMarket (Freshway Supermarket)",
    shortLabel: "FreshMarket",
    category: "Subsidiary & Private Equity",
    sector: "Modern Retail & Fresh Grocery",
    percentage: 65,
    displayPercentage: "65.00%",
    color: "#4375A8",
    topColor: "#5C90C4",
    sideColor: "#2B4F75",
    href: "https://freshwaymarkets.vercel.app",
    isExternal: true,
  },
  {
    id: "idx-adhi",
    label: "PT Adhi Karya (Persero) Tbk (ADHI)",
    shortLabel: "ADHI",
    category: "Public Equity (IDX)",
    sector: "Infrastructure & Construction",
    percentage: 7,
    displayPercentage: "7.00%",
    color: "#5C89B8",
    topColor: "#78A3CE",
    sideColor: "#3D6085",
    href: "#equity-ADHI",
    isExternal: false,
  },
  {
    id: "idx-dewa",
    label: "PT Darma Henwa Tbk (DEWA)",
    shortLabel: "DEWA",
    category: "Public Equity (IDX)",
    sector: "Mining Services & Contracting",
    percentage: 6,
    displayPercentage: "6.00%",
    color: "#779EC6",
    topColor: "#93B7DA",
    sideColor: "#507194",
    href: "#equity-DEWA",
    isExternal: false,
  },
  {
    id: "idx-bren",
    label: "PT Barito Renewables Energy Tbk (BREN)",
    shortLabel: "BREN",
    category: "Public Equity (IDX)",
    sector: "Renewable Energy Utilities",
    percentage: 5,
    displayPercentage: "5.00%",
    color: "#95B4D4",
    topColor: "#AEC8E3",
    sideColor: "#67829E",
    href: "#equity-BREN",
    isExternal: false,
  },
  {
    id: "idx-bumi",
    label: "PT Bumi Resources Tbk (BUMI)",
    shortLabel: "BUMI",
    category: "Public Equity (IDX)",
    sector: "Energy & Natural Resources",
    percentage: 5,
    displayPercentage: "5.00%",
    color: "#B6CBE0",
    topColor: "#CBDCEF",
    sideColor: "#7F94AA",
    href: "#equity-BUMI",
    isExternal: false,
  },
];
