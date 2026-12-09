import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { ExecutiveProfileCard } from "@/components/ExecutiveProfileCard";
import { EXECUTIVE_PROFILES, LEADERSHIP_TIERS } from "@/data/leadership";

export const metadata: Metadata = {
  title: "Leadership & Management",
  description:
    "Executive leadership structure of Artha Adikara Group including Group President Director and Board of Directors.",
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership & Management"
        title="Executive Stewardship & Board Leadership"
        subtitle="Structured holding governance led by the Group President Director and Board of Directors across Artha Adikara Group."
        breadcrumbLabel="Leadership"
      />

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
                  isFeatured ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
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
