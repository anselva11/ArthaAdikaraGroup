import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SUBSIDIARIES } from "@/data/subsidiaries";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Direct subsidiary website directory and corporate contact gateway for Artha Adikara Group.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Subsidiary Directory & Corporate Gateway"
        subtitle="Connect directly with Artha Adikara Group's five operating companies via their official platforms."
        breadcrumbLabel="Contact"
      />

      {/* Subsidiary Direct Websites */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2F5F91]">
              Subsidiary Directory
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A]">
              Direct Subsidiary Websites
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              For sector-specific product, shipping, warehousing, or engineering
              inquiries, you may connect directly with each operating company.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {SUBSIDIARIES.map((sub) => (
              <a
                key={sub.id}
                href={sub.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-5 flex flex-col justify-between gap-4 hover:border-[#2F5F91] hover:bg-white transition-colors"
              >
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#2F5F91]">
                    {sub.industry}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-[#0B1F3A]">
                    {sub.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#173B65] group-hover:text-[#0B1F3A]">
                  <span>Visit Website</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
