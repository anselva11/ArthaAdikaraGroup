export const ABOUT_DATA = {
  overview: {
    eyebrow: "Corporate Overview",
    headline: "Stewardship Across Indonesia's Strategic Real-Economy Sectors",
    paragraphs: [
      "Artha Adikara Group is an Indonesian family-owned diversified business holding company established to build enduring enterprises across foundational industries: agro-industrial manufacturing, international trade, maritime shipping, supply chain warehousing, modern retail, and energy infrastructure.",
      "Guided by disciplined capital stewardship and generational continuity, the Group serves as the central institutional anchor for its operating companies—supporting sound governance, strategic partnerships, and measured national expansion without compromising the operational focus of each subsidiary.",
    ],
  },
  background: {
    eyebrow: "Company Background",
    headline: "Rooted in Family Stewardship, Structured for Institutional Scale",
    paragraphs: [
      "As a family-owned holding group, Artha Adikara Group approaches business building from a multi-generational horizon rather than short-term cycles. Each operating company within the portfolio addresses a tangible need in Indonesia's domestic and export economy.",
      "Rather than centralizing day-to-day operational execution, the holding company provides strategic alignment, governance oversight, and long-term capital discipline—allowing each subsidiary to maintain dedicated management, specialized expertise, and its own market identity.",
    ],
    editableHistoryNote:
      "[Founding milestone timeline and historical corporate milestones can be populated in src/data/about.ts as verified records are finalized.]",
  },
  vision:
    "To build a sustainable and respected Indonesian business group with strong foundations across strategic industries.",
  mission:
    "To develop competitive businesses through integrity, innovation, strategic partnerships and responsible growth.",
  values: [
    {
      code: "01",
      title: "Integrity & Trust",
      description:
        "Conducting every commercial engagement, governance decision, and partnership with transparency, accountability, and ethical consistency.",
    },
    {
      code: "02",
      title: "Long-Term Stewardship",
      description:
        "Prioritizing durable asset quality, institutional resilience, and multi-generational continuity over short-term gains.",
    },
    {
      code: "03",
      title: "Operational Discipline",
      description:
        "Supporting practical, well-governed businesses built on reliable execution, risk awareness, and clear accountability.",
    },
    {
      code: "04",
      title: "Strategic Partnership",
      description:
        "Cultivating mutually beneficial relationships with domestic enterprises, international counterparties, and institutional stakeholders.",
    },
  ],
  familyPhilosophy: {
    eyebrow: "Family Business Philosophy",
    title: "Continuity Across Generations, Responsibility to Stakeholders",
    points: [
      {
        heading: "Patient Capital Horizon",
        text: "Investment decisions are evaluated across multi-year industry cycles, allowing operating companies to build enduring infrastructure and market trust.",
      },
      {
        heading: "Professionalized Subsidiary Management",
        text: "Family ownership is paired with structured corporate governance, clear reporting lines, and dedicated leadership across operating entities.",
      },
      {
        heading: "Reputational Stewardship",
        text: "The Group name represents a commitment to reliability—ensuring commitments made to partners, clients, and communities are honored.",
      },
    ],
  },
  longTermStrategy: {
    eyebrow: "Long-Term Development Strategy",
    title: "Measured Growth Across Complementary Real-Economy Pillars",
    pillars: [
      {
        number: "I",
        title: "Strengthening Core Subsidiaries",
        description:
          "Deepening capabilities, asset quality, and commercial reach within international trade, maritime logistics, warehousing, and energy infrastructure.",
      },
      {
        number: "II",
        title: "National Business Expansion",
        description:
          "Expanding industrial footprints across strategic Indonesian commercial and logistics corridors in alignment with national infrastructure needs.",
      },
      {
        number: "III",
        title: "Institutional Governance & Partnerships",
        description:
          "Maintaining rigorous risk management and compliance standards to support co-investment, banking relationships, and cross-border alliances.",
      },
    ],
  },
} as const;
