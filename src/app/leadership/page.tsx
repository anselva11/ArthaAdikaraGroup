import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { ExecutiveProfileCard } from "@/components/ExecutiveProfileCard";
import { EXECUTIVE_PROFILES, LEADERSHIP_TIERS } from "@/data/leadership";

export const metadata: Metadata = {
  title: "Leadership & Management",
  description:
    "Executive leadership structure of Artha Adikara Group including Group President Director, Board of Directors, Group Management, and Subsidiary Leadership.",
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership & Management"
        title="Executive Stewardship & Subsidiary Leadership Structure"
        subtitle="Structured governance linking holding-level executive oversight with dedicated leadership across our five operating subsidiaries."
        breadcrumbLabel="Leadership"
      />

      {/* Editable Placeholder Notice */}
      <section className="bg-white pt-12 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-5 flex items-start gap-3 text-xs sm:text-sm text-[#64748B]">
            <Info className="w-4 h-4 mt-0.5 text-[#173B65] shrink-0" />
            <p className="leading-relaxed">
              <strong className="text-[#0B1F3A] font-semibold">
                Executive Directory:
              </strong>{" "}
              Additional Board and Subsidiary Leadership slots below use
              structured editable placeholders that can be updated directly in{" "}
              <code className="font-mono text-xs text-[#173B65]">
                src/data/leadership.ts
              </code>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Render Each Leadership Tier */}
      {LEADERSHIP_TIERS.map((tier, index) => {
        const profiles = EXECUTIVE_PROFILES.filter((p) => p.tier === tier.id);
        const isFeatured = tier.id === "president-director";
        const bgClass = index % 2 === 0 ? "bg-white" : "bg-[#F1F5F9]";

        return (
          <section
            key={tier.id}
            className={`${bgClass} py-14 sm:py-16 border-b border-[#E2E8F0]`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader
                eyebrow={`Tier 0${index + 1}`}
                title={tier.label}
                description={tier.description}
              />

              <div
                className={`mt-10 grid gap-6 ${
                  isFeatured
                    ? "grid-cols-1"
                    : "grid-cols-1 md:grid-cols-2"
                }`}
              >
                {profiles.map((profile) => (
                  <ExecutiveProfileCard
                    key={profile.id}
                    profile={profile}
                    featured={isFeatured}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
