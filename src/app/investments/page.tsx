import type { Metadata } from "next";
import { Info, Landmark } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { Portfolio3DChart } from "@/components/Portfolio3DChart";
import { InvestmentsGridClient } from "@/components/InvestmentsGridClient";
import { FinancialReportCard } from "@/components/FinancialReportCard";
import { INVESTMENT_PHILOSOPHY } from "@/data/investments";

export const metadata: Metadata = {
  title: "Investments",
  description:
    "3D investment portfolio and subsidiary ownership overview of Artha Adikara Group across six private operating companies and IDX public equities: ADHI, BREN, BUMI, and DEWA.",
};

export default function InvestmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Strategic Capital & Equity Portfolio"
        title="Subsidiary Ownership & Public Market Investments"
        subtitle="Artha Adikara Group maintains majority ownership stakes across six operating subsidiaries alongside a 23.00% public equity portfolio across listed Indonesian infrastructure and energy issuers."
        breadcrumbLabel="Investments"
      />

      {/* Interactive 3D Portfolio Allocation Diagram & Downloadable 2026 PDF */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Portfolio Allocation Diagram"
            title="3D Ownership & Equity Allocation Overview"
            description="Subsidiary equity stakes (Hansai Shipping Line 90%, PT Global Expor Indonesia 80%, Emerald Energies 80%, Agrinusa Industries 80%, Zhonglian Supply 75%, FreshMarket 65%) and IDX Public Equities (ADHI 7%, DEWA 6%, BREN 5%, BUMI 5%)."
          />

          <Portfolio3DChart />

          <div className="pt-2">
            <FinancialReportCard variant="navy" />
          </div>
        </div>
      </section>

      {/* Active Equity Positions: ADHI, DEWA, BREN, BUMI */}
      <section className="bg-[#F1F5F9] py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Indonesia Stock Exchange (IDX)"
            title="Public Equity Positions (23.00%)"
            description="Listed Indonesian equities held within the Group's strategic investment portfolio across infrastructure and energy sectors."
          />

          <InvestmentsGridClient />
        </div>
      </section>

      {/* Investment Philosophy */}
      <section className="bg-white py-16 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Capital Stewardship"
            title="Investment Approach"
            description="Our capital allocation strategy complements our operating business portfolio by backing foundational Indonesian infrastructure, renewable utilities, and energy enterprises."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {INVESTMENT_PHILOSOPHY.map((pillar) => (
              <div
                key={pillar.code}
                className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold px-2 py-1 bg-white border border-[#E2E8F0] text-[#173B65] rounded-sm">
                    {pillar.code}
                  </span>
                  <Landmark className="w-4 h-4 text-[#2F5F91]" />
                </div>
                <h2 className="mt-4 font-display text-lg font-semibold text-[#0B1F3A]">
                  {pillar.title}
                </h2>
                <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency & Governance Distinction Notice */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-6 flex items-start gap-3 text-xs sm:text-sm text-[#64748B]">
            <Info className="w-4 h-4 mt-0.5 text-[#173B65] shrink-0" />
            <p className="leading-relaxed">
              <strong className="text-[#0B1F3A] font-semibold">
                Portfolio Disclosure Notice:
              </strong>{" "}
              Subsidiaries &amp; Private Equity figures reflect Artha Adikara
              Group&apos;s equity ownership stakes in each operating company
              (Hansai Shipping Line 90.00%, PT Global Expor Indonesia 80.00%,
              Emerald Energies 80.00%, Agrinusa Industries 80.00%, Zhonglian
              Supply 75.00%, and FreshMarket 65.00%). Public Equities (IDX: ADHI
              7.00%, DEWA 6.00%, BREN 5.00%, and BUMI 5.00%, subtotal 23.00%)
              are independent listed companies and not operating subsidiaries
              managed by the Group.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
