"use client";

import { useState } from "react";
import { CheckCircle2, Compass, Layers } from "lucide-react";
import { ROADMAP_PHASES } from "@/data/roadmap";

const SVG_W = 760;
const SVG_H = 340;
const PAD_L = 56;
const PAD_R = 44;
const PAD_T = 32;
const PAD_B = 64;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;

function getX(index: number): number {
  return PAD_L + (index / (ROADMAP_PHASES.length - 1)) * PLOT_W;
}

function getY(score: number): number {
  return PAD_T + PLOT_H - (score / 100) * PLOT_H;
}

function buildPolyline(scores: number[]): string {
  return scores.map((s, idx) => `${getX(idx).toFixed(1)},${getY(s).toFixed(1)}`).join(" ");
}

function buildAreaPath(scores: number[]): string {
  const points = scores
    .map((s, idx) => `${getX(idx).toFixed(1)},${getY(s).toFixed(1)}`)
    .join(" L ");
  const lastX = getX(scores.length - 1).toFixed(1);
  const firstX = getX(0).toFixed(1);
  const baseY = (PAD_T + PLOT_H).toFixed(1);
  return `M ${firstX},${baseY} L ${points} L ${lastX},${baseY} Z`;
}

const GOVERNANCE_SCORES = ROADMAP_PHASES.map((p) => p.governanceIndex);
const INTEGRATION_SCORES = ROADMAP_PHASES.map((p) => p.integrationIndex);
const REGIONAL_SCORES = ROADMAP_PHASES.map((p) => p.regionalExpansionIndex);

export function RoadmapLineChart() {
  const [activePhaseIdx, setActivePhaseIdx] = useState<number>(0);
  const activePhase = ROADMAP_PHASES[activePhaseIdx];

  const yTicks = [0, 25, 50, 75, 100];

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-sm overflow-hidden">
      {/* Legend & Chart Header */}
      <div className="bg-[#F1F5F9] border-b border-[#E2E8F0] px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F5F91]">
            10-Year Strategic Trajectory (2026–2036)
          </p>
          <h3 className="mt-1 font-display text-lg sm:text-xl font-semibold text-[#0B1F3A]">
            Kurva Perkembangan Fase Strategis &amp; Kesiapan Ekosistem
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#0B1F3A]">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-5 h-0.5 bg-[#0B1F3A]" />
            <span>Tata Kelola &amp; Pasar Modal</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-5 h-0.5 bg-[#173B65]" />
            <span>Integrasi Ekosistem</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-5 h-0.5 border-t-2 border-dashed border-[#2F5F91]" />
            <span>Ekspansi Regional &amp; ESG</span>
          </span>
        </div>
      </div>

      {/* SVG Line Chart */}
      <div className="p-6 sm:p-8">
        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            role="img"
            aria-label="10-Year Strategic Roadmap Line Chart 2026 to 2036 across five phases"
            className="w-full min-w-[540px] h-auto select-none"
          >
            <defs>
              <linearGradient id="roadmap-area-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#173B65" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#173B65" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid Lines & Y-Axis Labels */}
            {yTicks.map((tick) => {
              const y = getY(tick);
              return (
                <g key={tick}>
                  <line
                    x1={PAD_L}
                    y1={y}
                    x2={SVG_W - PAD_R}
                    y2={y}
                    stroke="#E2E8F0"
                    strokeDasharray={tick === 0 ? undefined : "4 4"}
                    strokeWidth="1"
                  />
                  <text
                    x={PAD_L - 12}
                    y={y + 4}
                    textAnchor="end"
                    fill="#64748B"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {tick}%
                  </text>
                </g>
              );
            })}

            {/* Vertical Phase Marker Lines */}
            {ROADMAP_PHASES.map((phase, idx) => {
              const x = getX(idx);
              const isSelected = idx === activePhaseIdx;
              return (
                <line
                  key={`vline-${phase.id}`}
                  x1={x}
                  y1={PAD_T}
                  x2={x}
                  y2={PAD_T + PLOT_H}
                  stroke={isSelected ? "#2F5F91" : "#F1F5F9"}
                  strokeWidth={isSelected ? "1.5" : "1"}
                />
              );
            })}

            {/* Shaded Area Under Primary Curve */}
            <path
              d={buildAreaPath(GOVERNANCE_SCORES)}
              fill="url(#roadmap-area-grad)"
            />

            {/* Line 3: Regional & ESG (Dashed Accent Blue) */}
            <polyline
              fill="none"
              stroke="#2F5F91"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              points={buildPolyline(REGIONAL_SCORES)}
            />

            {/* Line 2: Ecosystem Integration (Corporate Blue) */}
            <polyline
              fill="none"
              stroke="#173B65"
              strokeWidth="2.8"
              points={buildPolyline(INTEGRATION_SCORES)}
            />

            {/* Line 1: Holding Governance & Capital Readiness (Primary Navy) */}
            <polyline
              fill="none"
              stroke="#0B1F3A"
              strokeWidth="3.2"
              points={buildPolyline(GOVERNANCE_SCORES)}
            />

            {/* Interactive Nodes & X-Axis Phase Labels */}
            {ROADMAP_PHASES.map((phase, idx) => {
              const x = getX(idx);
              const yGov = getY(phase.governanceIndex);
              const yInt = getY(phase.integrationIndex);
              const yReg = getY(phase.regionalExpansionIndex);
              const isSelected = idx === activePhaseIdx;

              return (
                <g
                  key={phase.id}
                  onMouseEnter={() => setActivePhaseIdx(idx)}
                  onClick={() => setActivePhaseIdx(idx)}
                  className="cursor-pointer"
                >
                  {/* Wide invisible hit target for easy hovering/clicking */}
                  <rect
                    x={x - 42}
                    y={PAD_T}
                    width={84}
                    height={PLOT_H + 48}
                    fill="transparent"
                  />

                  {/* Regional Node */}
                  <circle
                    cx={x}
                    cy={yReg}
                    r={isSelected ? 5.5 : 4}
                    fill="#FFFFFF"
                    stroke="#2F5F91"
                    strokeWidth="2.5"
                  />

                  {/* Integration Node */}
                  <circle
                    cx={x}
                    cy={yInt}
                    r={isSelected ? 5.5 : 4}
                    fill="#FFFFFF"
                    stroke="#173B65"
                    strokeWidth="2.5"
                  />

                  {/* Governance Node */}
                  <circle
                    cx={x}
                    cy={yGov}
                    r={isSelected ? 7 : 5}
                    fill={isSelected ? "#0B1F3A" : "#FFFFFF"}
                    stroke="#0B1F3A"
                    strokeWidth="2.5"
                  />

                  {/* Phase X-Axis Labels */}
                  <text
                    x={x}
                    y={PAD_T + PLOT_H + 24}
                    textAnchor="middle"
                    fill={isSelected ? "#0B1F3A" : "#64748B"}
                    fontSize="11"
                    fontWeight="700"
                  >
                    {phase.shortPeriod}
                  </text>
                  <text
                    x={x}
                    y={PAD_T + PLOT_H + 40}
                    textAnchor="middle"
                    fill={isSelected ? "#2F5F91" : "#64748B"}
                    fontSize="10"
                    fontWeight="600"
                  >
                    Fase {phase.phaseNumber}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive Phase Selector Pills */}
        <div className="mt-4 pt-5 border-t border-[#E2E8F0] grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {ROADMAP_PHASES.map((phase, idx) => {
            const active = idx === activePhaseIdx;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setActivePhaseIdx(idx)}
                className={`text-left p-3 rounded-sm border transition-colors ${
                  active
                    ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                    : "bg-[#F1F5F9] text-[#0B1F3A] border-[#E2E8F0] hover:border-[#2F5F91]"
                }`}
              >
                <span
                  className={`block font-mono text-[10px] font-semibold uppercase tracking-wider ${
                    active ? "text-slate-300" : "text-[#2F5F91]"
                  }`}
                >
                  Fase 0{phase.phaseNumber} · {phase.shortPeriod}
                </span>
                <span className="mt-1 block text-xs font-semibold leading-snug">
                  {phase.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail Spotlight */}
        <div className="mt-6 bg-[#0B1F3A] text-white border border-[#173B65] rounded-sm p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
              <Compass className="w-3.5 h-3.5 text-[#2F5F91]" />
              <span>{activePhase.period}</span>
            </div>
            <h4 className="font-display text-xl font-semibold text-white">
              {activePhase.strategicPhase}
            </h4>
            <ul className="pt-2 space-y-2">
              {activePhase.keyFocus.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#2F5F91] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#102B4C] border border-[#173B65] rounded-sm p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
                <Layers className="w-3.5 h-3.5 text-[#2F5F91]" />
                <span>Sinergi Ekosistem Anak Usaha &amp; Portofolio</span>
              </div>
              <p className="mt-3 text-sm text-slate-200 leading-relaxed">
                {activePhase.ecosystemSynergy}
              </p>
            </div>

            <div className="pt-4 border-t border-[#173B65] grid grid-cols-3 gap-2 text-center">
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                  Tata Kelola
                </span>
                <span className="font-mono text-base font-bold text-white">
                  {activePhase.governanceIndex}%
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                  Integrasi
                </span>
                <span className="font-mono text-base font-bold text-white">
                  {activePhase.integrationIndex}%
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                  Regional
                </span>
                <span className="font-mono text-base font-bold text-white">
                  {activePhase.regionalExpansionIndex}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
