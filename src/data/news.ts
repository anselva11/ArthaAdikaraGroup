export type NewsCategory =
  | "Group Announcements"
  | "Business Developments"
  | "New Partnerships"
  | "Company Milestones"
  | "Industry Insights";

export interface NewsArticle {
  slug: string;
  title: string;
  category: NewsCategory;
  publishedLabel: string;
  entity: string;
  readTime: string;
  summary: string;
  content: string[];
  isEditableTemplate?: boolean;
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  "Group Announcements",
  "Business Developments",
  "New Partnerships",
  "Company Milestones",
  "Industry Insights",
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "artha-adikara-group-central-corporate-portal-launch",
    title: "Artha Adikara Group Introduces Centralized Corporate Holding Portal",
    category: "Group Announcements",
    publishedLabel: "[Corporate Release — Editable Date]",
    entity: "Artha Adikara Group",
    readTime: "3 min read",
    isEditableTemplate: true,
    summary:
      "The Group unveils a unified corporate holding platform connecting stakeholders to its six operating subsidiaries across agro-industry, trade, maritime shipping, supply chain warehousing, modern retail, and energy infrastructure.",
    content: [
      "Artha Adikara Group has established a centralized digital corporate portal designed to communicate the Group's long-term holding philosophy, governance framework, and portfolio architecture.",
      "Rather than replacing the dedicated platforms of its operating companies, the Group portal functions as an institutional gateway linking institutional partners, prospective clients, and stakeholders to Agrinusa Industries, Global Expor Indonesia, Hansai Shipping Line, Zhonglian Supply Indonesia, Freshway Supermarket, and Emerald Energies.",
      "This CMS-ready newsroom section can be updated directly from src/data/news.ts or connected to a headless CMS endpoint without structural code changes.",
    ],
  },
  {
    slug: "strengthening-industrial-warehousing-and-port-connectivity",
    title: "Advancing Warehousing & Port Logistics Readiness Across Key Trade Corridors",
    category: "Business Developments",
    publishedLabel: "[Business Update — Editable Date]",
    entity: "Zhonglian Supply Indonesia & Hansai Shipping Line",
    readTime: "4 min read",
    isEditableTemplate: true,
    summary:
      "An editorial overview of how structured warehousing capacity and reliable maritime logistics support resilient Indonesian B2B supply chains.",
    content: [
      "Growing cross-border trade volumes place increasing importance on reliable maritime schedules and well-managed inland storage infrastructure.",
      "Within the Artha Adikara Group portfolio, Hansai Shipping Line addresses ocean freight and intermodal port movement while Zhonglian Supply Indonesia focuses on dry and temperature-controlled industrial warehousing.",
      "[Editable CMS body paragraph: Insert verified operational announcements, facility updates, or capacity milestones when confirmed.]",
    ],
  },
  {
    slug: "strategic-partnership-framework-for-regional-expansion",
    title: "Partnership Framework for Long-Term Industrial & Trade Cooperation",
    category: "New Partnerships",
    publishedLabel: "[Partnership Notice — Editable Date]",
    entity: "Artha Adikara Group",
    readTime: "3 min read",
    isEditableTemplate: true,
    summary:
      "Artha Adikara Group outlines its structured approach to institutional co-investment, supplier alliances, and international trade partnerships.",
    content: [
      "Strategic partnerships remain a cornerstone of Artha Adikara Group's mission to build competitive businesses through integrity and responsible growth.",
      "The Group welcomes dialogue with domestic and international counterparties seeking long-term alignment in export sourcing, maritime logistics, industrial storage, and energy infrastructure.",
      "[Editable CMS body paragraph: Replace with confirmed joint venture announcements, MOU signings, or strategic supplier agreements as published.]",
    ],
  },
  {
    slug: "portfolio-governance-and-subsidiary-stewardship-milestone",
    title: "Formalizing Group Governance Standards Across Six Strategic Sectors",
    category: "Company Milestones",
    publishedLabel: "[Corporate Milestone — Editable Date]",
    entity: "Artha Adikara Group",
    readTime: "4 min read",
    isEditableTemplate: true,
    summary:
      "Reinforcing unified risk management, compliance accountability, and ethical business standards across all operating subsidiaries.",
    content: [
      "As a diversified Indonesian family-owned holding company, Artha Adikara Group balances entrepreneurial subsidiary agility with disciplined institutional governance.",
      "Our six-pillar governance framework—covering corporate governance principles, business ethics, risk management, compliance, transparency, and responsible business practices—provides a consistent foundation across all operating companies.",
      "[Editable CMS body paragraph: Add verified milestone dates, corporate restructuring updates, or annual review highlights here.]",
    ],
  },
  {
    slug: "indonesia-trade-maritime-and-energy-infrastructure-outlook",
    title: "Perspective: Connecting Export Trade, Maritime Logistics & Energy Infrastructure in Indonesia",
    category: "Industry Insights",
    publishedLabel: "[Industry Brief — Editable Date]",
    entity: "Group Strategy & Research",
    readTime: "5 min read",
    isEditableTemplate: true,
    summary:
      "Why Indonesia's industrial competitiveness increasingly depends on dependable export supply chains, maritime connectivity, modern warehousing, and resilient power systems.",
    content: [
      "Indonesia's position as an archipelagic economy and global commodity producer creates structural demand across six interconnected sectors: agro-industrial processing, export-grade sourcing, ocean shipping, industrial warehousing, modern fresh retail, and reliable electrical infrastructure.",
      "Agrinusa Industries, Global Expor Indonesia, Hansai Shipping Line, Zhonglian Supply Indonesia, Freshway Supermarket, and Emerald Energies each operate as independent specialists in their respective domains while collectively reflecting the core physical pillars of real-economy commerce.",
      "[Editable CMS body paragraph: Expand with market commentary, executive op-eds, or sector research notes.]",
    ],
  },
];
