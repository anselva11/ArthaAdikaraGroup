import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { FinancialReportCard } from "@/components/FinancialReportCard";
import { GOVERNANCE_PILLARS } from "@/data/governance";

export const metadata: Metadata = {
  title: "Corporate Governance",
  description:
    "Corporate governance principles, business ethics, risk management, compliance, transparency, and responsible business practices at Artha Adikara Group.",
};

export default function GovernancePage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate Governance"
        title="Disciplined Oversight, Ethical Conduct & Institutional Accountability"
        subtitle="Artha Adikara Group anchors its diversified holding structure on transparent governance, proactive risk management, and strict regulatory compliance."
        breadcrumbLabel="Corporate Governance"
      />

      {/* Governance Framework Grid */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Six Governance Pillars"
            title="Holding & Subsidiary Governance Standards"
            description="Every operating company within Artha Adikara Group is expected to operate in alignment with these six foundational governance principles."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {GOVERNANCE_PILLARS.map((pillar) => (
              <article
                key={pillar.code}
                className="bg-white border border-[#E2E8F0] rounded-sm p-7 sm:p-8 flex flex-col hover:border-[#2F5F91] transition-colors"
              >
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#F1F5F9]">
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 bg-[#0B1F3A] text-white rounded-sm">
                    PILLAR {pillar.code}
                  </span>
                  <ShieldCheck className="w-5 h-5 text-[#2F5F91]" />
                </div>

                <h2 className="mt-5 font-display text-xl font-semibold text-[#0B1F3A]">
                  {pillar.title}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#2F5F91]">
                  {pillar.subtitle}
                </p>

                <p className="mt-4 text-sm text-[#64748B] leading-relaxed">
                  {pillar.description}
                </p>

                <ul className="mt-6 pt-5 border-t border-[#F1F5F9] space-y-2.5">
                  {pillar.commitments.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#0B1F3A]"
                    >
                      <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#2F5F91] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Report & Disclosures */}
      <section className="bg-[#F1F5F9] py-14 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeader
            eyebrow="Financial Disclosures"
            title="Downloadable Financial Reports & Plans"
            description="Access the official downloadable PDF statements of Artha Adikara Group's 2026 Portfolio Allocation Report and 2027 Annual Budget Plan (RKAP)."
          />
          <FinancialReportCard variant="navy" />
        </div>
      </section>

      {/* Governance Contact CTA */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2F5F91]">
              Institutional Integrity
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A]">
              Governance &amp; Compliance Inquiries
            </h2>
            <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
              Explore our operating subsidiaries and their respective official
              platforms for sector-specific governance and compliance details.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider bg-[#0B1F3A] text-white rounded-sm hover:bg-[#173B65] transition-colors self-start md:self-auto"
          >
            <span>View Subsidiary Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
