import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  HeartHandshake,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import {
  FLAGSHIP_PARTNER,
  PHILANTHROPIC_PHILOSOPHY,
  PHILANTHROPY_GOVERNANCE,
  SOCIAL_HERO,
  SOCIAL_PILLARS,
  SPONSORED_EVENTS,
} from "@/data/social-impact";

export const metadata: Metadata = {
  title: "Charity, Social & Sponsorship",
  description:
    "Stewardship Beyond Capital: Program sosial dan filantropi PT Artha Adikara Group bersama kasihsetia.idn, rehabilitasi mangrove, penghijauan, bantuan sosial, dan sponsorship acara.",
};

export default function SocialImpactPage() {
  return (
    <>
      {/* 1. HERO BANNER — Deep Navy (#0B192C) with thin blue/silver-white accent hairline & serif typography */}
      <section className="relative bg-[#0B192C] text-white overflow-hidden border-b border-[#173B65]">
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
          className="absolute inset-0 bg-gradient-to-b from-[#0B192C]/40 via-[#102B4C]/60 to-[#0B192C]"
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
              <li className="text-white font-medium">Social &amp; Events</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-300">
              {SOCIAL_HERO.eyebrow}
            </p>

            {/* Thin blue & silver-white accent hairline (consistent Navy & White brand palette) */}
            <div
              aria-hidden="true"
              className="mt-4 mb-7 flex items-center gap-1.5"
            >
              <span className="h-[1px] w-20 bg-slate-200/85" />
              <span className="h-[1px] w-10 bg-[#2F5F91]" />
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.015em] leading-[1.12] text-white">
              {SOCIAL_HERO.headlineEn}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
              {SOCIAL_HERO.subtitleEn}
            </p>

            <div className="mt-6 pt-6 border-t border-white/15 max-w-3xl">
              <p className="font-serif text-xl sm:text-2xl font-medium text-slate-100">
                {SOCIAL_HERO.headlineId}
              </p>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                {SOCIAL_HERO.subtitleId}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PHILANTHROPIC PHILOSOPHY — 2 Symmetrical Columns */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={PHILANTHROPIC_PHILOSOPHY.eyebrow}
            title={PHILANTHROPIC_PHILOSOPHY.title}
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-7 sm:p-9 flex flex-col justify-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F5F91] mb-3">
                Komitmen Induk Holding
              </p>
              <p className="text-[15px] sm:text-base text-[#0B1F3A] leading-relaxed">
                {PHILANTHROPIC_PHILOSOPHY.narrative}
              </p>
            </div>

            <blockquote className="bg-[#0B1F3A] text-white border border-[#173B65] rounded-sm p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div>
                <Quote className="w-6 h-6 text-[#2F5F91] mb-4" />
                <p className="font-serif text-lg sm:text-xl leading-relaxed text-slate-100 italic">
                  &ldquo;{PHILANTHROPIC_PHILOSOPHY.principleQuote}&rdquo;
                </p>
              </div>
              <footer className="pt-4 border-t border-[#173B65] text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                {PHILANTHROPIC_PHILOSOPHY.principleSource}
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* 3. FLAGSHIP FOUNDATION PARTNER — kasihsetia.idn Featured Spotlight */}
      <section className="bg-[#F1F5F9] py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow={FLAGSHIP_PARTNER.eyebrow}
            title={FLAGSHIP_PARTNER.name}
          />

          <div className="bg-white border border-[#E2E8F0] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 bg-white p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
              <div className="relative w-56 h-56 sm:w-64 sm:h-64">
                <Image
                  src={FLAGSHIP_PARTNER.logoPath}
                  alt="Logo Yayasan Yatim Piatu kasihsetia.idn"
                  fill
                  sizes="256px"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-center space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#2F5F91]">
                <HeartHandshake className="w-4 h-4" />
                <span>{FLAGSHIP_PARTNER.shortName}</span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                {FLAGSHIP_PARTNER.name}
              </h3>

              <p className="text-[15px] text-[#64748B] leading-relaxed">
                {FLAGSHIP_PARTNER.description}
              </p>

              <div className="pt-4 border-t border-[#F1F5F9] grid grid-cols-1 sm:grid-cols-3 gap-3">
                {FLAGSHIP_PARTNER.focusPrograms.map((prog) => (
                  <div
                    key={prog}
                    className="flex items-start gap-2 bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-3 text-xs font-medium text-[#0B1F3A]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-[#2F5F91] shrink-0" />
                    <span>{prog}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3 CORE SOCIAL & ENVIRONMENTAL PILLARS */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="3 Core Social & Environmental Pillars"
            title="Pilar Program Sosial & Pelestarian Lingkungan"
            description="Implementasi lapangan mencakup kesejahteraan & pendidikan anak yatim piatu, rehabilitasi pesisir & penghijauan darat, serta bantuan kebutuhan pokok masyarakat."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {SOCIAL_PILLARS.map((pillar) => (
              <article
                key={pillar.numeral}
                className="bg-white border border-[#E2E8F0] rounded-sm overflow-hidden flex flex-col hover:border-[#2F5F91] transition-colors"
              >
                {/* Field Photo(s) */}
                {pillar.images.length === 1 ? (
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] ${
                      pillar.images[0].isLogo ? "bg-white p-4" : "bg-[#102B4C]"
                    }`}
                  >
                    <Image
                      src={pillar.images[0].src}
                      alt={pillar.images[0].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className={
                        pillar.images[0].isLogo
                          ? "object-contain p-3"
                          : "object-cover"
                      }
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 aspect-[16/10] w-full border-b border-[#E2E8F0] bg-[#102B4C]">
                    {pillar.images.map((img) => (
                      <div
                        key={img.src}
                        className="relative h-full w-full overflow-hidden border-r last:border-r-0 border-white/20"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="(max-width: 1024px) 50vw, 18vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9]">
                    <span className="font-serif text-xl font-bold text-[#0B1F3A]">
                      Pilar {pillar.numeral}
                    </span>
                    <span className="h-[2px] w-7 bg-[#2F5F91]" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-[#0B1F3A]">
                    {pillar.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed flex-1">
                    {pillar.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex flex-wrap gap-2">
                    {pillar.images.map((img) => (
                      <span
                        key={img.caption}
                        className="text-[11px] font-medium px-2.5 py-1 bg-[#F1F5F9] text-[#173B65] rounded-sm"
                      >
                        {img.caption}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GOVERNANCE & TRANSPARENCY (Tata Kelola Filantropi) */}
      <section className="bg-[#0B1F3A] text-white py-16 sm:py-20 border-b border-[#173B65]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            theme="dark"
            eyebrow="Governance & Transparency"
            title="Tata Kelola & Akuntabilitas Filantropi"
            description="Tiga prinsip utama akuntabilitas penyaluran dana sosial serta keterlibatan seluruh anak usaha PT Artha Adikara Group."
          />

          <div className="bg-[#102B4C] border border-[#173B65] rounded-sm overflow-hidden">
            <div className="divide-y divide-[#173B65]">
              {PHILANTHROPY_GOVERNANCE.map((row) => (
                <div
                  key={row.code}
                  className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
                >
                  <div className="lg:col-span-4 flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold px-2.5 py-1 bg-[#0B1F3A] border border-[#2F5F91] text-white rounded-sm">
                      {row.code}
                    </span>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#2F5F91] shrink-0" />
                      <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                        {row.indicator}
                      </h3>
                    </div>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                      {row.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. EVENT SPONSORSHIPS & COMMUNITY INITIATIVES (konser1, konser 2, event forum, acara) */}
      <section className="bg-[#F1F5F9] py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="Event Sponsorships & Community Initiatives"
            title="Dukungan Acara, Forum Bisnis & Festival Komunitas"
            description="Partisipasi aktif PT Artha Adikara Group sebagai sponsor utama dan mitra strategis pada festival musik, forum bisnis global, serta turnamen amal komunitas."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SPONSORED_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className="group bg-white border border-[#E2E8F0] rounded-sm overflow-hidden flex flex-col hover:border-[#2F5F91] transition-colors"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1F3A] border-b border-[#E2E8F0]">
                  <Image
                    src={ev.imagePath}
                    alt={ev.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F5F91]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{ev.category}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold text-[#0B1F3A]">
                    {ev.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#173B65]">
                    {ev.subtitle}
                  </p>

                  <p className="mt-3 text-sm text-[#64748B] leading-relaxed flex-1">
                    {ev.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Related Navigation CTA */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2F5F91]">
              Ekspansi Berkelanjutan &amp; Kemitraan
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A]">
              Jelajahi Ekosistem Anak Usaha &amp; Peluang Kemitraan
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Ketahui bagaimana enam entitas usaha kami menopang pertumbuhan
              berkelanjutan dan inisiatif sosial di Indonesia.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/partner-with-us"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-[#0B1F3A] text-white rounded-sm hover:bg-[#173B65] transition-colors"
            >
              <span>Partner With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/businesses"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider border border-[#E2E8F0] text-[#0B1F3A] rounded-sm hover:border-[#2F5F91] transition-colors"
            >
              <span>Our Businesses</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
