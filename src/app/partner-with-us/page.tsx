import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { CompoundingGrowthChart } from "@/components/CompoundingGrowthChart";
import {
  ADIKARA_ADVANTAGES,
  ENGAGEMENT_STEPS,
  PARTNERSHIP_CRITERIA,
  PARTNERSHIP_PATHWAYS,
  PARTNER_HERO,
} from "@/data/partner";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Building enduring partnerships through perpetual capital with PT Artha Adikara Group across strategic co-investment, majority acquisition, and trade alliances.",
};

export default function PartnerWithUsPage() {
  return (
    <>
      {/* 1. HERO STATEMENT — Deep navy with thin blue/silver-white accent hairline & serif typography */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden border-b border-[#173B65]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/40 via-[#102B4C]/65 to-[#0B1F3A]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs text-slate-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li className="text-white font-medium">Partner With Us</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-300">
              {PARTNER_HERO.eyebrow}
            </p>

            {/* Thin corporate blue & silver-white accent hairline (strictly navy/blue/white palette) */}
            <div
              aria-hidden="true"
              className="mt-4 mb-7 flex items-center gap-1.5"
            >
              <span className="h-[1px] w-20 bg-slate-200/80" />
              <span className="h-[1px] w-10 bg-[#2F5F91]" />
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.015em] leading-[1.12] text-white">
              {PARTNER_HERO.title}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
              {PARTNER_HERO.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE ADIKARA ADVANTAGE — 3 symmetrical columns with Roman numerals I, II, III */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The Adikara Advantage"
            title="Tiga Pilar Keunggulan Bermitra Dengan Kami"
            description="Pendekatan kepemilikan jangka panjang yang memadukan modal permanen, integrasi rantai pasok nyata, dan komitmen mayoritas."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {ADIKARA_ADVANTAGES.map((adv) => (
              <article
                key={adv.numeral}
                className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-7 sm:p-8 flex flex-col hover:border-[#2F5F91] transition-colors"
              >
                <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
                  <span className="font-serif text-2xl font-bold text-[#0B1F3A]">
                    {adv.numeral}.
                  </span>
                  <span className="h-[2px] w-8 bg-[#2F5F91]" />
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold text-[#0B1F3A]">
                  {adv.title}
                </h2>
                <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                  {adv.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PARTNERSHIP PATHWAYS — 3 horizontal cards */}
      <section className="bg-[#F1F5F9] py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Partnership Pathways"
            title="Skema Kemitraan yang Jelas & Terstruktur"
            description="Tiga jalur kerja sama yang dirancang sesuai profil mitra, mulai dari proyek ekspansi strategis hingga alih kelola jangka panjang."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {PARTNERSHIP_PATHWAYS.map((pathway) => (
              <article
                key={pathway.number}
                className="bg-white border border-[#E2E8F0] rounded-sm p-7 sm:p-8 flex flex-col hover:border-[#2F5F91] transition-colors"
              >
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#F1F5F9]">
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 bg-[#0B1F3A] text-white rounded-sm">
                    JALUR {pathway.number}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2F5F91]">
                    {pathway.profile}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold text-[#0B1F3A]">
                  {pathway.title}
                </h2>
                <p className="mt-3 text-sm text-[#64748B] leading-relaxed flex-1">
                  {pathway.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ILLUSTRATIVE GROWTH MODEL — 2026–2036 (15% CAGR Benchmark) Line Chart */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Illustrative Growth Model"
            title="Ilustrasi Pertumbuhan Majemuk 10 Tahun (2026–2036)"
            description="Menunjukkan bagaimana modal yang diinvestasikan kembali secara disiplin di bawah pengelolaan induk dapat bertumbuh secara majemuk pada patokan 15% CAGR."
            actionLabel="Lihat Peta Jalan 10 Tahun"
            actionHref="/roadmap"
          />

          <CompoundingGrowthChart />
        </div>
      </section>

      {/* 5. INVESTMENT & PARTNERSHIP CRITERIA — 4-point clean checklist */}
      <section className="bg-[#0B1F3A] text-white py-16 sm:py-20 border-b border-[#173B65]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            theme="dark"
            eyebrow="Investment & Partnership Criteria"
            title="Kriteria Seleksi Kemitraan & Investasi"
            description="Menyaring setiap proposal agar hanya entitas dengan fundamental sehat, keunggulan operasional, tata kelola berintegritas, dan potensi sinergi ekosistem yang melangkah ke tahap peninjauan."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {PARTNERSHIP_CRITERIA.map((item) => (
              <div
                key={item.code}
                className="bg-[#102B4C] border border-[#173B65] rounded-sm p-6 sm:p-7 flex items-start gap-4 hover:border-[#2F5F91] transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 mt-1 text-[#2F5F91] shrink-0" />
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-slate-400">
                      {item.code}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 4-STEP ENGAGEMENT PROCESS — Horizontal numbered flow (01 - 04) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Engagement Process"
            title="Alur Kemitraan 4 Tahap"
            description="Proses evaluasi yang sistematis, rahasia, dan terukur sejak pengajuan awal hingga integrasi struktur."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {ENGAGEMENT_STEPS.map((item, idx) => {
              const isLast = idx === ENGAGEMENT_STEPS.length - 1;
              return (
                <div
                  key={item.step}
                  className="relative flex flex-col lg:flex-row items-stretch gap-3"
                >
                  <div className="flex-1 bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-6 flex flex-col">
                    <span className="font-mono text-xs font-semibold px-2.5 py-1 bg-[#0B1F3A] text-white rounded-sm self-start">
                      TAHAP {item.step}
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[#0B1F3A]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex items-center justify-center shrink-0 text-[#2F5F91]"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 pt-8 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-[#64748B]">
              Pelajari ekosistem 6 anak usaha operasional serta portofolio pasar
              modal PT Artha Adikara Group.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/businesses"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-[#0B1F3A] text-white rounded-sm hover:bg-[#173B65] transition-colors"
              >
                <span>Our Businesses</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/investments"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider border border-[#E2E8F0] text-[#0B1F3A] rounded-sm hover:border-[#2F5F91] transition-colors"
              >
                <span>Investments</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
