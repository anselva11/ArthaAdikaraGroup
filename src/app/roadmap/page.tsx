import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { RoadmapLineChart } from "@/components/RoadmapLineChart";
import { ROADMAP_PHASES } from "@/data/roadmap";

export const metadata: Metadata = {
  title: "Vision & Growth Roadmap",
  description:
    "Peta Jalan Strategis 10 Tahun (2026–2036) Artha Adikara Group mencakup konsolidasi holding, integrasi rantai pasok, diversifikasi energi, ekspansi regional, dan kesiapan pasar modal.",
};

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        eyebrow="Vision & Growth · 2026–2036"
        title="Peta Jalan Strategis 10 Tahun"
        subtitle="Arah pertumbuhan jangka panjang Artha Adikara Group dalam membangun konsolidasi holding, integrasi rantai pasok lintas anak usaha, transisi energi, ekspansi regional, serta kesiapan pasar modal."
        breadcrumbLabel="Vision & Growth"
      />

      {/* Interactive Line Chart Section */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Strategic Growth Trajectory"
            title="Visualisasi Line Chart Peta Jalan 2026–2036"
            description="Klik atau arahkan kursor pada tiap fase di grafik garis untuk melihat progres indeks kesiapan tata kelola, integrasi ekosistem, serta ekspansi regional."
          />

          <RoadmapLineChart />

          <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-5 flex items-start gap-3 text-xs sm:text-[13px] text-[#64748B]">
            <Info className="w-4 h-4 mt-0.5 text-[#173B65] shrink-0" />
            <p className="leading-relaxed">
              <strong className="text-[#0B1F3A] font-semibold">
                Catatan Metodologi Grafik:
              </strong>{" "}
              Persentase pada line chart (0%–100%) merepresentasikan{" "}
              <em>indeks pencapaian tonggak strategis non-finansial</em> dari
              Fase 1 hingga Fase 5, bukan proyeksi angka pendapatan maupun laba
              rupiah.
            </p>
          </div>
        </div>
      </section>

      {/* Complete 10-Year Strategic Roadmap Table */}
      <section className="bg-[#F1F5F9] py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Matriks Strategis 2026–2036"
            title="Peta Jalan Strategis 10 Tahun (2026–2036)"
            description="Rincian periode, fase strategis, fokus utama & target pencapaian, serta sinergi ekosistem anak usaha dan portofolio saham publik."
          />

          {/* Desktop / Tablet Structured Table */}
          <div className="bg-white border border-[#E2E8F0] rounded-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[820px]">
                <thead>
                  <tr className="bg-[#0B1F3A] text-white text-xs font-semibold uppercase tracking-[0.14em]">
                    <th className="py-4 px-5 border-b border-[#173B65] w-[15%]">
                      Periode
                    </th>
                    <th className="py-4 px-5 border-b border-[#173B65] w-[20%]">
                      Fase Strategis
                    </th>
                    <th className="py-4 px-5 border-b border-[#173B65] w-[37%]">
                      Fokus Utama &amp; Target Pencapaian
                    </th>
                    <th className="py-4 px-5 border-b border-[#173B65] w-[28%]">
                      Sinergi Ekosistem Anak Usaha &amp; Portofolio
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-sm">
                  {ROADMAP_PHASES.map((phase, idx) => (
                    <tr
                      key={phase.id}
                      className={
                        idx % 2 === 0
                          ? "bg-white align-top"
                          : "bg-[#F1F5F9]/55 align-top"
                      }
                    >
                      <td className="py-5 px-5">
                        <span className="inline-block font-mono text-xs font-semibold px-2.5 py-1 bg-[#F1F5F9] text-[#173B65] border border-[#E2E8F0] rounded-sm">
                          {phase.period}
                        </span>
                      </td>
                      <td className="py-5 px-5 font-display font-semibold text-[#0B1F3A]">
                        {phase.strategicPhase}
                      </td>
                      <td className="py-5 px-5 text-[#64748B]">
                        <ul className="space-y-2">
                          {phase.keyFocus.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 leading-relaxed"
                            >
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2F5F91] shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="py-5 px-5 text-[#0B1F3A] leading-relaxed">
                        {phase.ecosystemSynergy}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Related Links CTA */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2F5F91]">
              Portofolio &amp; Alokasi Modal
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A]">
              Tinjau Portofolio Anak Usaha &amp; Investasi Publik
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Pelajari struktur kepemilikan 6 entitas operasional dan posisi
              investasi ekuitas publik (ADHI, DEWA, BREN, BUMI) yang mendukung
              peta jalan 10 tahun grup.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/investments"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-[#0B1F3A] text-white rounded-sm hover:bg-[#173B65] transition-colors"
            >
              <span>Investments</span>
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
