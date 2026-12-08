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
    "3D investment portfolio allocation and strategic holdings of Artha Adikara Group across operating subsidiaries and IDX public equities: ADHI, BREN, BUMI, and DEWA.",
};

export default function InvestmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Strategic Capital & Equity Portfolio"
        title="Portfolio Allocation & Public Market Investments"
        subtitle="Artha Adikara Group allocates holding capital across six operating subsidiaries (77%) and selected listed Indonesian infrastructure and energy equities (23%)."
        breadcrumbLabel="Investments"
      />

      {/* Interactive 3D Portfolio Allocation Diagram */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Portfolio Allocation Diagram"
            title="3D Holding & Equity Allocation Overview"
            description="23% allocated across four IDX-listed equities (ADHI 7%, DEWA 6%, BREN 5%, BUMI 5%), with the remaining 77% divided equally across our six operating subsidiaries (12.83% each)."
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
            title="Public Equity Positions"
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
              The listed companies displayed above (IDX: ADHI 7%, DEWA 6%, BREN
              5%, and BUMI 5%) represent public-market equity allocations and are
              independent public companies—not operating subsidiaries managed by
              Artha Adikara Group. The remaining 77% allocation is distributed
              equally across Agrinusa Industries, Global Expor Indonesia, Hansai
              Shipping Line, Zhonglian Supply Indonesia, Freshway Supermarket,
              and Emerald Energies (77% ÷ 6 ≈ 12.83% per entity).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
