import type { Metadata } from "next";
import { Info, Landmark } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { InvestmentsGridClient } from "@/components/InvestmentsGridClient";
import { INVESTMENT_PHILOSOPHY } from "@/data/investments";

export const metadata: Metadata = {
  title: "Investments",
  description:
    "Strategic public equity investments of Artha Adikara Group across Indonesian infrastructure and energy issuers: ADHI, BREN, BUMI, and DEWA.",
};

export default function InvestmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Strategic Capital & Equity Portfolio"
        title="Public Market Investments in Indonesia's Real Economy"
        subtitle="Alongside our operating subsidiaries, Artha Adikara Group allocates long-term holding capital into listed Indonesian infrastructure and energy enterprises."
        breadcrumbLabel="Investments"
      />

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

      {/* Active Equity Positions: ADHI, BREN, BUMI, DEWA */}
      <section className="bg-[#F1F5F9] py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Indonesia Stock Exchange (IDX)"
            title="Public Equity Positions"
            description="Selected listed Indonesian equities held within the Group's strategic investment portfolio across infrastructure and energy sectors."
          />

          <InvestmentsGridClient />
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
              The listed companies displayed above (IDX: ADHI, BREN, BUMI, and
              DEWA) represent public-market equity investments held by the Group
              and are independent public companies—not operating subsidiaries
              managed by Artha Adikara Group. Position sizes, acquisition
              tranches, and valuation figures are intentionally omitted from
              public disclosure unless formally published.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
