import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Mail,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";
import { SubsidiaryCard } from "@/components/SubsidiaryCard";
import { EcosystemDiagram } from "@/components/EcosystemDiagram";
import { FinancialReportCard } from "@/components/FinancialReportCard";
import { SITE_CONFIG } from "@/data/site-config";
import { SUBSIDIARIES } from "@/data/subsidiaries";
import { ABOUT_DATA } from "@/data/about";
import { GOVERNANCE_PILLARS } from "@/data/governance";
import { NEWS_ARTICLES } from "@/data/news";
import { PUBLIC_EQUITY_HOLDINGS } from "@/data/investments";

export default function HomePage() {
  const featuredNews = NEWS_ARTICLES.slice(0, 3);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-corporate.jpg"
            alt="International maritime port terminal and industrial logistics infrastructure"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/95 via-[#0B1F3A]/85 to-[#102B4C]/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-transparent to-[#0B1F3A]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 bg-[#102B4C]/90 border border-[#2F5F91]/60 rounded-sm text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              <span>Indonesian Family-Owned Diversified Holding</span>
            </div>

            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.025em] leading-[1.08] text-white">
              Building Businesses.{" "}
              <span className="block text-slate-200 mt-1">
                Creating Legacies.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-[19px] text-slate-200 leading-relaxed max-w-2xl">
              {SITE_CONFIG.heroSupportingText}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/businesses"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] bg-white text-[#0B1F3A] rounded-sm hover:bg-[#F1F5F9] transition-colors"
              >
                <span>Explore Our Businesses</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] bg-[#102B4C]/80 text-white border border-white/30 rounded-sm hover:bg-[#173B65] hover:border-white/50 transition-colors"
              >
                <span>About the Group</span>
              </Link>
            </div>
          </div>

          {/* Brand Positioning Bar */}
          <div className="mt-16 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SITE_CONFIG.positioning.map((pillar, idx) => (
              <div
                key={pillar}
                className="flex items-center gap-3 text-xs sm:text-[13px] text-slate-200"
              >
                <span className="font-mono text-[11px] font-semibold text-slate-400">
                  0{idx + 1}
                </span>
                <span className="h-3.5 w-[1px] bg-[#2F5F91]" />
                <span className="font-medium">{pillar}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT THE GROUP EXECUTIVE OVERVIEW */}
      <section className="bg-white py-20 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <FadeIn className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow={ABOUT_DATA.overview.eyebrow}
                title={ABOUT_DATA.overview.headline}
              />
              <div className="space-y-4 text-[15px] text-[#64748B] leading-relaxed">
                {ABOUT_DATA.overview.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-[#0B1F3A] text-white rounded-sm hover:bg-[#173B65] transition-colors"
                >
                  <span>Group Philosophy &amp; Strategy</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/leadership"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider border border-[#E2E8F0] text-[#0B1F3A] rounded-sm hover:border-[#2F5F91] transition-colors"
                >
                  <span>Leadership Structure</span>
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-6 grid grid-cols-1 gap-5">
              <div className="bg-[#0B1F3A] text-white border border-[#173B65] rounded-sm p-7">
                <div className="flex items-center gap-3 text-slate-300">
                  <Compass className="w-5 h-5 text-[#2F5F91]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                    Corporate Vision
                  </span>
                </div>
                <p className="mt-4 font-display text-lg sm:text-xl font-medium leading-relaxed text-white">
                  &ldquo;{ABOUT_DATA.vision}&rdquo;
                </p>
              </div>

              <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-7">
                <div className="flex items-center gap-3 text-[#173B65]">
                  <Target className="w-5 h-5 text-[#2F5F91]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                    Corporate Mission
                  </span>
                </div>
                <p className="mt-4 font-display text-lg sm:text-xl font-medium leading-relaxed text-[#0B1F3A]">
                  &ldquo;{ABOUT_DATA.mission}&rdquo;
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 3. OUR BUSINESS PORTFOLIO */}
      <section
        id="portfolio"
        className="bg-[#F1F5F9] py-20 sm:py-24 border-b border-[#E2E8F0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Business Portfolio"
            title="Six Operating Companies Across Strategic Industries"
            description="Artha Adikara Group serves as the central holding portal connecting six independently operated subsidiaries in agro-industrial manufacturing, international trade, maritime shipping, supply chain warehousing, modern retail, and energy infrastructure."
            actionLabel="View Portfolio Overview"
            actionHref="/businesses"
          />

          <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {SUBSIDIARIES.map((sub) => (
              <StaggerItem key={sub.id} className="flex">
                <SubsidiaryCard subsidiary={sub} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. GROUP ECOSYSTEM */}
      <section className="bg-white py-20 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Group Ecosystem"
            title="Complementary Real-Economy Sectors"
            description="From value-added agro-industrial processing and export commodities to ocean shipping, structured warehousing, fresh retail, and industrial power infrastructure, our operating businesses span six critical links of industrial commerce."
          />

          <div className="mt-12">
            <EcosystemDiagram />
          </div>
        </div>
      </section>

      {/* 4B. STRATEGIC PUBLIC EQUITY INVESTMENTS */}
      <section className="bg-[#F1F5F9] py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Strategic Investments"
            title="Public Equity Positions on the Indonesia Stock Exchange"
            description="Complementing our operating subsidiaries, Artha Adikara Group holds strategic equity investments in listed Indonesian infrastructure and energy companies."
            actionLabel="Explore Investments"
            actionHref="/investments"
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PUBLIC_EQUITY_HOLDINGS.map((holding) => (
              <Link
                key={holding.ticker}
                href="/investments"
                className="group bg-white border border-[#E2E8F0] rounded-sm p-6 flex flex-col justify-between gap-4 hover:border-[#2F5F91] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 font-mono text-sm font-bold tracking-wider bg-[#0B1F3A] text-white rounded-sm">
                      {holding.ticker}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-wider text-[#2F5F91]">
                      <TrendingUp className="w-3 h-3" />
                      <span>{holding.sector}</span>
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[#0B1F3A] group-hover:text-[#173B65] transition-colors">
                    {holding.companyName}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#64748B]">
                    {holding.subsector}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-semibold text-[#173B65]">
                  <span>IDX: {holding.ticker} · {holding.allocationPercent}%</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <FinancialReportCard variant="navy" />
          </div>
        </div>
      </section>

      {/* 5. CORPORATE GOVERNANCE & LEADERSHIP HIGHLIGHT */}
      <section className="bg-[#0B1F3A] text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            theme="dark"
            eyebrow="Corporate Governance & Stewardship"
            title="Institutional Discipline & Responsible Business Conduct"
            description="Long-term family ownership requires structured governance, transparent accountability, and consistent ethical standards across every operating company."
            actionLabel="Explore Governance Framework"
            actionHref="/governance"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GOVERNANCE_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="bg-[#102B4C] border border-[#173B65] rounded-sm p-6 hover:border-[#2F5F91] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-slate-300">
                    {pillar.code}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-[#2F5F91]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#173B65] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-slate-300">
              Review our holding-level Board structure and subsidiary executive
              leadership framework.
            </p>
            <Link
              href="/leadership"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-white text-[#0B1F3A] rounded-sm hover:bg-[#F1F5F9] transition-colors self-start sm:self-auto"
            >
              <span>View Leadership &amp; Management</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. NEWS & UPDATES PREVIEW */}
      <section className="bg-white py-20 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="News & Updates"
            title="Group Announcements & Corporate Perspectives"
            description="CMS-ready corporate communications covering group announcements, business developments, strategic partnerships, and industry insights."
            actionLabel="All News & Updates"
            actionHref="/news"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredNews.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col bg-white border border-[#E2E8F0] rounded-sm p-6 hover:border-[#2F5F91] transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] bg-[#F1F5F9] text-[#173B65] rounded-sm">
                    {article.category}
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">
                    {article.readTime}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0B1F3A] leading-snug">
                  <Link
                    href={`/news/${article.slug}`}
                    className="hover:text-[#173B65] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm text-[#64748B] leading-relaxed flex-1">
                  {article.summary}
                </p>
                <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">{article.entity}</span>
                  <Link
                    href={`/news/${article.slug}`}
                    className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#173B65] hover:text-[#0B1F3A]"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CORPORATE INQUIRY & SUBSIDIARY DIRECTORY CALLOUT */}
      <section className="bg-[#F1F5F9] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#102B4C] text-white border border-[#173B65] rounded-sm p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                <Building2 className="w-4 h-4 text-[#2F5F91]" />
                <span>Corporate Gateway &amp; Subsidiary Directory</span>
              </div>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-white">
                Connect with Artha Adikara Group
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                Explore our subsidiary directory or connect directly with our
                six operating companies across agro-industrial manufacturing,
                international trade, maritime shipping, supply chain
                warehousing, modern retail, and energy infrastructure.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-white text-[#0B1F3A] rounded-sm hover:bg-[#F1F5F9] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Subsidiary Directory</span>
              </Link>
              <Link
                href="/businesses"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider border border-white/25 text-white rounded-sm hover:bg-[#173B65] transition-colors"
              >
                <span>Our Businesses</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
