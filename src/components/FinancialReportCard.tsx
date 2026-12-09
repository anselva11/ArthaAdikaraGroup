import { Download, FileText } from "lucide-react";

interface FinancialDocument {
  id: string;
  badge: string;
  meta: string;
  title: string;
  description: string;
  href: string;
  downloadName: string;
  ctaLabel: string;
}

const FINANCIAL_DOCUMENTS: FinancialDocument[] = [
  {
    id: "report-2026",
    badge: "Financial Report · 2026",
    meta: "PDF · 125 KB",
    title:
      "PT Artha Adikara Group — Financial & Portfolio Allocation Report (2026)",
    description:
      "Official 2026 report detailing Subsidiaries & Private Equity ownership (Hansai Shipping Line 90%, Global Expor Indonesia 80%, Emerald Energies 80%, Agrinusa Industries 80%, Zhonglian Supply 75%, FreshMarket 65%) and IDX Public Equities (23.00% across ADHI, DEWA, BREN, and BUMI).",
    href: "/documents/laporan-2026.pdf",
    downloadName: "PT-Artha-Adikara-Group-Laporan-2026.pdf",
    ctaLabel: "Download Financial Report (PDF)",
  },
  {
    id: "plan-2027",
    badge: "Financial Plan · 2027",
    meta: "PDF · 187 KB",
    title:
      "PT Artha Adikara Group — Financial Plan & Annual Budget (RKAP 2027)",
    description:
      "Official 2027 Annual Budget Plan (RKAP 2027) detailing total allocation of IDR 10.00 Billion across Strategic Operational & Philanthropy Pillars (80.00% / IDR 8.00 Billion across Hansai Shipping Line, Global Expor & Zhonglian, Emerald Energies, Agrinusa, FreshMarket, and kasihsetia.idn) and IDX Public Equity Reserve & Corporate Governance (20.00% / IDR 2.00 Billion).",
    href: "/documents/laporan-plan-2027.pdf",
    downloadName: "PT-Artha-Adikara-Group-Financial-Plan-2027.pdf",
    ctaLabel: "Download Financial Plan 2027 (PDF)",
  },
];

interface FinancialReportCardProps {
  variant?: "light" | "navy";
}

export function FinancialReportCard({
  variant = "navy",
}: FinancialReportCardProps) {
  const isNavy = variant === "navy";

  return (
    <div className="space-y-4">
      {FINANCIAL_DOCUMENTS.map((doc) => (
        <div
          key={doc.id}
          className={`rounded-sm border p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 ${
            isNavy
              ? "bg-[#0B1F3A] text-white border-[#173B65]"
              : "bg-white text-[#0B1F3A] border-[#E2E8F0]"
          }`}
        >
          <div className="flex items-start gap-4 sm:gap-5 max-w-2xl">
            <div
              className={`w-12 h-12 rounded-sm flex items-center justify-center shrink-0 border ${
                isNavy
                  ? "bg-[#102B4C] border-[#2F5F91] text-white"
                  : "bg-[#F1F5F9] border-[#E2E8F0] text-[#173B65]"
              }`}
            >
              <FileText className="w-6 h-6" />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] rounded-sm ${
                    isNavy
                      ? "bg-[#173B65] text-white border border-[#2F5F91]/60"
                      : "bg-[#F1F5F9] text-[#173B65]"
                  }`}
                >
                  {doc.badge}
                </span>
                <span
                  className={`font-mono text-xs ${
                    isNavy ? "text-slate-300" : "text-[#64748B]"
                  }`}
                >
                  {doc.meta}
                </span>
              </div>

              <h3
                className={`font-display text-lg sm:text-xl font-semibold ${
                  isNavy ? "text-white" : "text-[#0B1F3A]"
                }`}
              >
                {doc.title}
              </h3>

              <p
                className={`text-sm leading-relaxed ${
                  isNavy ? "text-slate-300" : "text-[#64748B]"
                }`}
              >
                {doc.description}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <a
              href={doc.href}
              download={doc.downloadName}
              className={`inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors ${
                isNavy
                  ? "bg-white text-[#0B1F3A] hover:bg-[#F1F5F9]"
                  : "bg-[#0B1F3A] text-white hover:bg-[#173B65]"
              }`}
            >
              <Download className="w-4 h-4" />
              <span>{doc.ctaLabel}</span>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
