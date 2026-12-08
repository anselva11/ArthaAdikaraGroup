import { Download, FileText } from "lucide-react";

interface FinancialReportCardProps {
  variant?: "light" | "navy";
}

export function FinancialReportCard({
  variant = "navy",
}: FinancialReportCardProps) {
  const isNavy = variant === "navy";

  return (
    <div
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
              Financial Report · 2026
            </span>
            <span
              className={`font-mono text-xs ${
                isNavy ? "text-slate-300" : "text-[#64748B]"
              }`}
            >
              PDF · 125 KB
            </span>
          </div>

          <h3
            className={`font-display text-lg sm:text-xl font-semibold ${
              isNavy ? "text-white" : "text-[#0B1F3A]"
            }`}
          >
            PT Artha Adikara Group — Financial &amp; Portfolio Allocation Report
            (2026)
          </h3>

          <p
            className={`text-sm leading-relaxed ${
              isNavy ? "text-slate-300" : "text-[#64748B]"
            }`}
          >
            Official 2026 report detailing Subsidiaries &amp; Private Equity
            ownership (Hansai Shipping Line 90%, Global Expor Indonesia 80%,
            Emerald Energies 80%, Agrinusa Industries 80%, Zhonglian Supply
            75%, FreshMarket 65%) and IDX Public Equities (23.00% across ADHI,
            DEWA, BREN, and BUMI).
          </p>
        </div>
      </div>

      <div className="shrink-0">
        <a
          href="/documents/laporan-2026.pdf"
          download="PT-Artha-Adikara-Group-Laporan-2026.pdf"
          className={`inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors ${
            isNavy
              ? "bg-white text-[#0B1F3A] hover:bg-[#F1F5F9]"
              : "bg-[#0B1F3A] text-white hover:bg-[#173B65]"
          }`}
        >
          <Download className="w-4 h-4" />
          <span>Download Financial Report (PDF)</span>
        </a>
      </div>
    </div>
  );
}
