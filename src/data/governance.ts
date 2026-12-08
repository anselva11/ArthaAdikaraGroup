export interface GovernancePillar {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  commitments: string[];
}

export const GOVERNANCE_PILLARS: GovernancePillar[] = [
  {
    code: "01",
    title: "Corporate Governance Principles",
    subtitle: "Structured Oversight & Subsidiary Accountability",
    description:
      "Artha Adikara Group anchors its diversified portfolio on clear delineation between shareholder stewardship, holding-company oversight, and subsidiary executive management.",
    commitments: [
      "Defined board mandates and formal delegation of authority across entities",
      "Periodic operational, financial, and strategic performance reviews",
      "Separation of holding-level capital oversight and subsidiary execution",
    ],
  },
  {
    code: "02",
    title: "Business Ethics",
    subtitle: "Zero Tolerance for Misconduct",
    description:
      "All directors, officers, and employees across the Group are expected to uphold honest commercial conduct, fair dealing with counterparties, and zero tolerance for bribery or conflicts of interest.",
    commitments: [
      "Anti-bribery, anti-corruption, and conflict-of-interest standards",
      "Ethical procurement and transparent vendor selection practices",
      "Protection of confidential commercial and partner information",
    ],
  },
  {
    code: "03",
    title: "Risk Management",
    subtitle: "Proactive Enterprise Risk Discipline",
    description:
      "Operating across trade, maritime, energy, and warehousing requires disciplined risk identification across operational, financial, counterparty, and regulatory dimensions.",
    commitments: [
      "Structured assessment of commercial, credit, and supply-chain risks",
      "Prudent capital structure and liquidity contingency planning",
      "Operational safety and business continuity preparedness at operating sites",
    ],
  },
  {
    code: "04",
    title: "Compliance",
    subtitle: "Adherence to Indonesian & Cross-Border Regulation",
    description:
      "Each operating company maintains responsibility for full compliance with Indonesian statutory requirements as well as applicable international trade, maritime, and environmental rules.",
    commitments: [
      "Statutory corporate licensing, tax, and labor compliance",
      "Export, customs, and maritime regulatory adherence",
      "Regular internal policy reviews to reflect evolving standards",
    ],
  },
  {
    code: "05",
    title: "Transparency",
    subtitle: "Clarity for Partners, Lenders & Stakeholders",
    description:
      "We believe institutional credibility is earned through accurate documentation, dependable reporting, and straightforward communication with institutional partners.",
    commitments: [
      "Consistent internal financial reporting and audit readiness",
      "Clear corporate entity representation across subsidiaries",
      "Accurate disclosure of company scope without misrepresentation",
    ],
  },
  {
    code: "06",
    title: "Responsible Business Practices",
    subtitle: "Long-Term Value for Industry & Communities",
    description:
      "As an Indonesian family-owned business group, we prioritize workplace safety, environmental stewardship, and constructive local economic participation.",
    commitments: [
      "Occupational health and safety focus across industrial and port operations",
      "Support for cleaner power infrastructure and efficient supply chains",
      "Respectful, long-horizon engagement with local communities and workforces",
    ],
  },
];
