import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy framework for ${SITE_CONFIG.companyName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Compliance"
        title="Privacy Policy"
        subtitle={`Corporate data protection and privacy notice template for ${SITE_CONFIG.companyName}.`}
        breadcrumbLabel="Privacy Policy"
      />

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-[#64748B] leading-relaxed">
          <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-5 text-xs">
            <strong className="text-[#0B1F3A]">Editable Legal Notice:</strong>{" "}
            Review and adapt this policy template with qualified Indonesian
            legal counsel prior to production publication.
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              1. Scope of This Notice
            </h2>
            <p>
              {SITE_CONFIG.companyName} (&ldquo;the Group&rdquo;) respects the
              privacy of visitors, institutional partners, and prospective
              applicants interacting with this corporate portal.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              2. Information Submitted Voluntarily
            </h2>
            <p>
              Information communicated voluntarily through corporate
              correspondence—such as your name, corporate email, organization,
              and inquiry details—is used solely to review and route your
              request to the appropriate holding or subsidiary team.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              3. External Subsidiary Websites
            </h2>
            <p>
              This corporate portal links to the dedicated websites of Agrinusa
              Industries, Global Expor Indonesia, Hansai Shipping Line,
              Zhonglian Supply Indonesia, Freshway Supermarket, and Emerald
              Energies. Each external website operates under its own privacy
              terms.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              4. Subsidiary Channels
            </h2>
            <p>
              For inquiries related to a specific operating company, please
              refer to the official website of the relevant subsidiary listed in
              our portfolio directory.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
