import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Target } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { FadeIn } from "@/components/MotionPrimitives";
import { ABOUT_DATA } from "@/data/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Corporate overview, vision, mission, corporate values, family business philosophy, and long-term development strategy of Artha Adikara Group.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Group"
        title="Long-Term Stewardship Across Strategic Indonesian Industries"
        subtitle="An Indonesian family-owned diversified business holding committed to building durable, well-governed enterprises across trade, maritime, energy, and supply chain sectors."
        breadcrumbLabel="About Us"
      />

      {/* Corporate Overview & Background */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <FadeIn className="lg:col-span-6 space-y-5">
            <SectionHeader
              eyebrow={ABOUT_DATA.overview.eyebrow}
              title={ABOUT_DATA.overview.headline}
            />
            {ABOUT_DATA.overview.paragraphs.map((p) => (
              <p key={p} className="text-[15px] text-[#64748B] leading-relaxed">
                {p}
              </p>
            ))}
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-6 space-y-5">
            <SectionHeader
              eyebrow={ABOUT_DATA.background.eyebrow}
              title={ABOUT_DATA.background.headline}
            />
            {ABOUT_DATA.background.paragraphs.map((p) => (
              <p key={p} className="text-[15px] text-[#64748B] leading-relaxed">
                {p}
              </p>
            ))}
            <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-4 text-xs text-[#64748B] italic">
              {ABOUT_DATA.background.editableHistoryNote}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F1F5F9] py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Mandate & Direction"
            title="Vision & Mission"
            description="Every capital allocation and subsidiary governance decision is anchored by our group-wide vision and mission."
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#0B1F3A] text-white border border-[#173B65] rounded-sm p-8 sm:p-10">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
                <Compass className="w-4 h-4 text-[#2F5F91]" />
                <span>Our Vision</span>
              </div>
              <p className="mt-5 font-display text-xl sm:text-2xl font-medium leading-relaxed text-white">
                &ldquo;{ABOUT_DATA.vision}&rdquo;
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-sm p-8 sm:p-10">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#173B65]">
                <Target className="w-4 h-4 text-[#2F5F91]" />
                <span>Our Mission</span>
              </div>
              <p className="mt-5 font-display text-xl sm:text-2xl font-medium leading-relaxed text-[#0B1F3A]">
                &ldquo;{ABOUT_DATA.mission}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Values */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Corporate Values"
            title="Core Principles Guiding Our Enterprises"
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_DATA.values.map((val) => (
              <div
                key={val.code}
                className="bg-white border border-[#E2E8F0] rounded-sm p-6 hover:border-[#2F5F91] transition-colors"
              >
                <span className="font-mono text-xs font-semibold px-2 py-1 bg-[#F1F5F9] text-[#173B65] rounded-sm">
                  {val.code}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0B1F3A]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Family Business Philosophy */}
      <section className="bg-[#0B1F3A] text-white py-16 sm:py-20 border-b border-[#173B65]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            theme="dark"
            eyebrow={ABOUT_DATA.familyPhilosophy.eyebrow}
            title={ABOUT_DATA.familyPhilosophy.title}
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {ABOUT_DATA.familyPhilosophy.points.map((point) => (
              <div
                key={point.heading}
                className="bg-[#102B4C] border border-[#173B65] rounded-sm p-7"
              >
                <h3 className="font-display text-lg font-semibold text-white">
                  {point.heading}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {point.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Long-Term Development Strategy */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={ABOUT_DATA.longTermStrategy.eyebrow}
            title={ABOUT_DATA.longTermStrategy.title}
            actionLabel="Explore Our Businesses"
            actionHref="/businesses"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {ABOUT_DATA.longTermStrategy.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-7 flex flex-col"
              >
                <span className="font-mono text-xs font-semibold text-[#2F5F91] tracking-widest">
                  PILLAR {pillar.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#0B1F3A]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4 justify-start">
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-[#0B1F3A] text-white rounded-sm hover:bg-[#173B65] transition-colors"
            >
              <span>Vision &amp; Growth Roadmap (2026–2036)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/governance"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider border border-[#E2E8F0] text-[#0B1F3A] rounded-sm hover:border-[#2F5F91] transition-colors"
            >
              <span>Review Corporate Governance</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
