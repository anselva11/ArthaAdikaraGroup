export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  companyName: "ARTHA ADIKARA GROUP",
  shortName: "ARTHA ADIKARA",
  legalEntityPlaceholder: "[PT Artha Adikara Group — Editable Legal Entity Name]",
  tagline: "Building Businesses. Creating Legacies.",
  heroSupportingText:
    "An Indonesian family-owned business group connecting agro-industry, trade, maritime, supply chain, retail and energy industries.",
  positioning: [
    "Indonesian Family-Owned Business Group",
    "Diversified Business Holding",
    "Long-Term Business Development",
    "National Business Expansion",
  ],
  description:
    "Artha Adikara Group is an Indonesian family-owned diversified business holding company committed to long-term stewardship across agro-industrial manufacturing, international trade, maritime shipping, supply chain operations, modern retail, and energy infrastructure.",
  socialPlaceholders: [
    { label: "LinkedIn", href: "#linkedin-placeholder", handle: "[LinkedIn Corporate Page — Editable]" },
    { label: "Corporate Press Room", href: "/news", handle: "Group Announcements & Releases" },
  ],
  copyrightYear: "2026",
} as const;

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Businesses", href: "/businesses" },
  { label: "Investments", href: "/investments" },
  { label: "Vision & Growth", href: "/roadmap" },
  { label: "Partner With Us", href: "/partner-with-us" },
  { label: "Leadership", href: "/leadership" },
  { label: "Corporate Governance", href: "/governance" },
  { label: "Social & Events", href: "/social-impact" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];
