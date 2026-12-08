"use client";

import { ArrowDown, ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { ECOSYSTEM_FLOW } from "@/data/subsidiaries";
import { FadeIn } from "./MotionPrimitives";

export function EcosystemDiagram() {
  return (
    <div className="space-y-8">
      {/* Holding Anchor Bar */}
      <FadeIn>
        <div className="bg-[#0B1F3A] text-white border border-[#173B65] rounded-sm p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
              Holding Stewardship Anchor
            </p>
            <h3 className="mt-1 font-display text-lg sm:text-xl font-semibold tracking-tight text-white">
              ARTHA ADIKARA GROUP — Strategic Oversight &amp; Capital Stewardship
            </h3>
          </div>
          <span className="inline-flex items-center px-3 py-1.5 text-xs font-medium bg-[#102B4C] border border-[#2F5F91]/50 text-slate-200 rounded-sm self-start md:self-auto">
            Five Independent Operating Pillars
          </span>
        </div>
      </FadeIn>

      {/* Visual Directional Ecosystem Flow */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-3 items-stretch">
        {ECOSYSTEM_FLOW.map((node, idx) => {
          const isLast = idx === ECOSYSTEM_FLOW.length - 1;
          return (
            <div
              key={node.step}
              className="relative flex flex-col lg:flex-row items-stretch gap-3"
            >
              <div className="flex-1 flex flex-col bg-white border border-[#E2E8F0] rounded-sm p-6 hover:border-[#2F5F91] transition-colors">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#F1F5F9]">
                  <span className="font-mono text-xs font-semibold px-2 py-1 bg-[#F1F5F9] text-[#173B65] rounded-sm">
                    SECTOR {node.step}
                  </span>
                  <a
                    href={node.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${node.company}`}
                    className="text-[#64748B] hover:text-[#0B1F3A] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <h4 className="mt-4 font-display text-lg font-semibold text-[#0B1F3A]">
                  {node.sector}
                </h4>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F5F91]">
                  {node.company}
                </p>

                <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                  {node.summary}
                </p>

                <div className="mt-auto pt-4 border-t border-[#F1F5F9]">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#173B65]">
                    Complementary Value Chain Role
                  </p>
                  <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                    {node.complementaryLink}
                  </p>
                </div>
              </div>

              {!isLast && (
                <>
                  {/* Desktop horizontal arrow */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex items-center justify-center shrink-0 text-[#2F5F91]"
                  >
                    <div className="w-7 h-7 rounded-sm bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                  {/* Mobile/tablet vertical arrow */}
                  <div
                    aria-hidden="true"
                    className="flex lg:hidden items-center justify-center py-1 text-[#2F5F91]"
                  >
                    <div className="w-7 h-7 rounded-sm bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center">
                      <ArrowDown className="w-4 h-4" />
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Explicit Transparency / Non-Integration Clarification */}
      <div className="flex items-start gap-3 bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm px-5 py-4 text-xs sm:text-[13px] text-[#64748B]">
        <Info className="w-4 h-4 mt-0.5 text-[#173B65] shrink-0" />
        <p className="leading-relaxed">
          <strong className="text-[#0B1F3A] font-semibold">
            Operational Independence Notice:
          </strong>{" "}
          This diagram illustrates how the Group&apos;s five strategic industry
          verticals complement one another across the broader agro-industrial,
          trade, maritime, warehousing, and energy landscape. Each subsidiary
          operates as an independent corporate entity with dedicated commercial
          engagements and governance.
        </p>
      </div>
    </div>
  );
}
