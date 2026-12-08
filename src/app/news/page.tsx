import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { NewsListClient } from "@/components/NewsListClient";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Group announcements, business developments, strategic partnerships, company milestones, and industry insights from Artha Adikara Group.",
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="News & Updates"
        title="Corporate Communications & Industry Insights"
        subtitle="Stay informed on group announcements, business developments, partnerships, milestones, and industry perspectives across Artha Adikara Group."
        breadcrumbLabel="News"
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-5 flex items-start gap-3 text-xs sm:text-sm text-[#64748B]">
            <Info className="w-4 h-4 mt-0.5 text-[#173B65] shrink-0" />
            <p className="leading-relaxed">
              <strong className="text-[#0B1F3A] font-semibold">
                CMS-Ready Newsroom Structure:
              </strong>{" "}
              Articles below are powered by a typed schema in{" "}
              <code className="font-mono text-xs text-[#173B65]">
                src/data/news.ts
              </code>{" "}
              ready to integrate with any headless CMS or editorial workflow.
            </p>
          </div>

          <NewsListClient />
        </div>
      </section>
    </>
  );
}
