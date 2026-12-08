"use client";

import { useState } from "react";
import { CheckCircle2, TrendingUp } from "lucide-react";
import {
  PUBLIC_EQUITY_HOLDINGS,
  type InvestmentSector,
} from "@/data/investments";

const FILTERS: Array<"All" | InvestmentSector> = [
  "All",
  "Infrastructure",
  "Energy",
];

export function InvestmentsGridClient() {
  const [selectedSector, setSelectedSector] = useState<
    "All" | InvestmentSector
  >("All");

  const filteredHoldings =
    selectedSector === "All"
      ? PUBLIC_EQUITY_HOLDINGS
      : PUBLIC_EQUITY_HOLDINGS.filter((h) => h.sector === selectedSector);

  return (
    <div className="space-y-8">
      {/* Sector Filter Controls */}
      <div
        role="tablist"
        aria-label="Filter public equity investments by sector"
        className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#E2E8F0]"
      >
        {FILTERS.map((sector) => {
          const active = selectedSector === sector;
          const count =
            sector === "All"
              ? PUBLIC_EQUITY_HOLDINGS.length
              : PUBLIC_EQUITY_HOLDINGS.filter((h) => h.sector === sector).length;

          return (
            <button
              key={sector}
              type="button"
              onClick={() => setSelectedSector(sector)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm border transition-colors ${
                active
                  ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                  : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#2F5F91] hover:text-[#0B1F3A]"
              }`}
            >
              {sector === "All"
                ? `All Positions (${count})`
                : `${sector} (${count})`}
            </button>
          );
        })}
      </div>

      {/* Equity Position Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {filteredHoldings.map((item) => (
          <article
            id={`equity-${item.ticker}`}
            key={item.ticker}
            className="bg-white border border-[#E2E8F0] rounded-sm overflow-hidden flex flex-col hover:border-[#2F5F91] transition-colors"
          >
            {/* Dark Navy Ticker Header Band */}
            <div className="bg-[#0B1F3A] text-white px-6 py-5 flex items-center justify-between gap-4 border-b border-[#173B65]">
              <div className="flex items-center gap-4">
                <div className="px-3.5 py-2 bg-[#102B4C] border border-[#2F5F91] rounded-sm font-mono text-lg font-bold tracking-[0.08em] text-white">
                  {item.ticker}
                </div>
                <div>
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-slate-300">
                    {item.exchange} : {item.ticker}
                  </span>
                  <span className="block text-xs font-medium text-slate-200 mt-0.5">
                    {item.sector}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2.5 py-1 font-mono text-xs font-bold bg-white text-[#0B1F3A] rounded-sm">
                  {item.allocationPercent}%
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] bg-[#173B65] text-white border border-[#2F5F91]/60 rounded-sm">
                  <TrendingUp className="w-3 h-3" />
                  <span>Invested</span>
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F5F91]">
                  {item.subsector}
                </span>
                <span className="text-[11px] font-medium text-[#64748B]">
                  {item.alignmentPillar}
                </span>
              </div>

              <h3 className="mt-2 font-display text-xl font-semibold text-[#0B1F3A]">
                {item.companyName}
              </h3>

              <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                {item.overview}
              </p>

              <div className="mt-auto pt-5 mt-5 border-t border-[#F1F5F9]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#173B65] mb-3">
                  Strategic Investment Alignment
                </p>
                <ul className="space-y-2">
                  {item.strategicRationale.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#0B1F3A]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-[#2F5F91] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
