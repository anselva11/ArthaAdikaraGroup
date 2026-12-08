import type { Metadata } from "next";
import { Globe2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { SubsidiaryCard } from "@/components/SubsidiaryCard";
import { EcosystemDiagram } from "@/components/EcosystemDiagram";
import { SUBSIDIARIES } from "@/data/subsidiaries";

export const metadata: Metadata = {
  title: "Our Businesses",
  description:
    "Explore Artha Adikara Group's six operating companies: Agrinusa Industries, Global Expor Indonesia, Hansai Shipping Line, Zhonglian Supply Indonesia, Freshway Supermarket, and Emerald Energies.",
};

export default function BusinessesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Business Portfolio"
        title="Diversified Operating Companies Across Core Real-Economy Sectors"
        subtitle="Artha Adikara Group serves as the central corporate portal connecting six specialized operating companies across agro-industrial manufacturing, international trade, maritime logistics, supply chain warehousing, modern retail, and energy infrastructure."
        breadcrumbLabel="Our Businesses"
      />

      {/* Portal Architecture Notice */}
      <section className="bg-white py-12 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-6 flex flex-col md:flex-row md:items-center gap-4">
            <div className="w-10 h-10 rounded-sm bg-[#0B1F3A] text-white flex items-center justify-center shrink-0">
              <Globe2 className="w-5 h-5" />
            </div>
            <div className="text-sm text-[#64748B] leading-relaxed">
              <strong className="text-[#0B1F3A] font-semibold">
                Central Holding Gateway:
              </strong>{" "}
              Each operating company maintains its own dedicated corporate
              website, commercial team, and service catalog. Selecting{" "}
              <span className="font-semibold text-[#173B65]">
                Explore Company
              </span>{" "}
              opens the subsidiary&apos;s official external website directly.
            </div>
          </div>
        </div>
      </section>

      {/* Subsidiary Cards */}
      <section className="bg-[#F1F5F9] py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Portfolio Companies"
            title="Operating Subsidiaries"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SUBSIDIARIES.map((sub) => (
              <div key={sub.id} className="flex">
                <SubsidiaryCard subsidiary={sub} showFocusAreas={true} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Group Ecosystem Diagram */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Group Ecosystem"
            title="How Our Six Strategic Industries Complement One Another"
            description="Agro-Industrial Manufacturing → International Trade → Shipping & Maritime → Warehousing & Distribution → Modern Retail & Fresh Grocery → Energy & Infrastructure."
          />

          <div className="mt-10">
            <EcosystemDiagram />
          </div>
        </div>
      </section>
    </>
  );
}
