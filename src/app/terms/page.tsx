import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions of use for the ${SITE_CONFIG.companyName} corporate portal.`,
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Compliance"
        title="Terms & Conditions"
        subtitle={`Terms governing access and informational use of the ${SITE_CONFIG.companyName} corporate website.`}
        breadcrumbLabel="Terms & Conditions"
      />

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-[#64748B] leading-relaxed">
          <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-5 text-xs">
            <strong className="text-[#0B1F3A]">Editable Legal Notice:</strong>{" "}
            Finalize governing jurisdiction, corporate entity registration
            details, and statutory disclosures with legal counsel prior to live
            deployment.
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              1. Informational Purpose
            </h2>
            <p>
              Content published on this portal is provided for general corporate
              information regarding {SITE_CONFIG.companyName} and its
              portfolio of operating companies. Nothing on this site constitutes
              a public securities offering, financial advice, or binding
              commercial commitment.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              2. Subsidiary Independence
            </h2>
            <p>
              Operating subsidiaries referenced on this portal conduct
              independent commercial engagements under their respective legal
              entities and applicable agreements.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              3. Intellectual Property
            </h2>
            <p>
              All corporate names, brand marks, and materials presented on this
              site remain the property of {SITE_CONFIG.companyName} and its
              respective operating companies.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
