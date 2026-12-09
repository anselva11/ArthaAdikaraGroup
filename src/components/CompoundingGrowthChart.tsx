"use client";

import { useState } from "react";
import { TrendingUp } from "lucide-react";
import { COMPOUNDING_DATA } from "@/data/partner";

const SVG_W = 760;
const SVG_H = 340;
const PAD_L = 56;
const PAD_R = 40;
const PAD_T = 30;
const PAD_B = 56;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;
const MAX_VAL = 450;

function getX(idx: number): number {
  return PAD_L + (idx / (COMPOUNDING_DATA.length - 1)) * PLOT_W;
}

function getY(val: number): number {
  return PAD_T + PLOT_H - (val / MAX_VAL) * PLOT_H;
}

const COMPOUND_POLY = COMPOUNDING_DATA.map(
  (d, idx) => `${getX(idx).toFixed(1)},${getY(d.compoundedValue).toFixed(1)}`
).join(" ");

const LINEAR_POLY = COMPOUNDING_DATA.map(
  (d, idx) => `${getX(idx).toFixed(1)},${getY(d.linearBaseline).toFixed(1)}`
).join(" ");

const COMPOUND_AREA = (() => {
  const pts = COMPOUNDING_DATA.map(
    (d, idx) => `${getX(idx).toFixed(1)},${getY(d.compoundedValue).toFixed(1)}`
  ).join(" L ");
  const lastX = getX(COMPOUNDING_DATA.length - 1).toFixed(1);
  const firstX = getX(0).toFixed(1);
  const baseY = (PAD_T + PLOT_H).toFixed(1);
  return `M ${firstX},${baseY} L ${pts} L ${lastX},${baseY} Z`;
})();

export function CompoundingGrowthChart() {
  const [activeIdx, setActiveIdx] = useState<number>(COMPOUNDING_DATA.length - 1);
  const activePoint = COMPOUNDING_DATA[activeIdx];
  const yTicks = [0, 100, 200, 300, 400];

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-sm overflow-hidden">
      {/* Header & Legend */}
      <div className="bg-[#F1F5F9] border-b border-[#E2E8F0] px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F5F91]">
            Illustrative Compounding Curve · 2026–2036
          </p>
          <h3 className="mt-1 font-display text-lg sm:text-xl font-semibold text-[#0B1F3A]">
            Model Pertumbuhan Majemuk (15% CAGR Benchmark, Indeks 2026 = 100)
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#0B1F3A]">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-5 h-0.5 bg-[#0B1F3A]" />
            <span>Reinvestasi Disiplin (15% CAGR)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-5 h-0.5 border-t-2 border-dashed border-[#2F5F91]" />
            <span>Acuan Linear (Tanpa Reinvestasi Majemuk)</span>
          </span>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Line Chart */}
        <div className="lg:col-span-8 w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            role="img"
            aria-label="Illustrative 15% CAGR Compounding Line Chart from 2026 to 2036"
            className="w-full min-w-[520px] h-auto select-none"
          >
            <defs>
              <linearGradient
                id="compound-area-grad"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#0B1F3A" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#0B1F3A" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Y Grid */}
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
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Selected Year Vertical Guide */}
            <line
              x1={getX(activeIdx)}
              y1={PAD_T}
              x2={getX(activeIdx)}
              y2={PAD_T + PLOT_H}
              stroke="#2F5F91"
              strokeDasharray="3 3"
              strokeWidth="1.5"
            />

            {/* Area & Lines */}
            <path d={COMPOUND_AREA} fill="url(#compound-area-grad)" />
            <polyline
              fill="none"
              stroke="#2F5F91"
              strokeWidth="2.2"
              strokeDasharray="6 4"
              points={LINEAR_POLY}
            />
            <polyline
              fill="none"
              stroke="#0B1F3A"
              strokeWidth="3.2"
              points={COMPOUND_POLY}
            />

            {/* Data Points & X Axis Years */}
            {COMPOUNDING_DATA.map((pt, idx) => {
              const x = getX(idx);
              const yC = getY(pt.compoundedValue);
              const yL = getY(pt.linearBaseline);
              const selected = idx === activeIdx;

              return (
                <g
                  key={pt.year}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="cursor-pointer"
                >
                  <rect
                    x={x - 28}
                    y={PAD_T}
                    width={56}
                    height={PLOT_H + 38}
                    fill="transparent"
                  />

                  <circle
                    cx={x}
                    cy={yL}
                    r={selected ? 4.5 : 3}
                    fill="#FFFFFF"
                    stroke="#2F5F91"
                    strokeWidth="2"
                  />

                  <circle
                    cx={x}
                    cy={yC}
                    r={selected ? 6.5 : 4.2}
                    fill={selected ? "#0B1F3A" : "#FFFFFF"}
                    stroke="#0B1F3A"
                    strokeWidth="2.5"
                  />

                  {selected && (
                    <text
                      x={x}
                      y={yC - 13}
                      textAnchor="middle"
                      fill="#0B1F3A"
                      fontSize="11"
                      fontWeight="700"
                    >
                      {pt.compoundedValue}
                    </text>
                  )}

                  <text
                    x={x}
                    y={PAD_T + PLOT_H + 24}
                    textAnchor="middle"
                    fill={selected ? "#0B1F3A" : "#64748B"}
                    fontSize="11"
                    fontWeight={selected ? "700" : "600"}
                  >
                    {pt.year}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive Summary Metrics Card */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-[#0B1F3A] text-white border border-[#173B65] rounded-sm p-6 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-300">
                Tahun Proyeksi {activePoint.year}
              </span>
              <TrendingUp className="w-4 h-4 text-[#2F5F91]" />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#173B65]">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-400">
                  Indeks Majemuk
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-white">
                  {activePoint.compoundedValue}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-400">
                  Kelipatan Modal
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-white">
                  {activePoint.multiple}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#173B65] flex items-center justify-between text-xs text-slate-300">
              <span>Acuan Linear (Tanpa Compounding)</span>
              <span className="font-mono font-semibold text-white">
                {activePoint.linearBaseline}
              </span>
            </div>
          </div>

          <p className="text-xs text-[#64748B] leading-relaxed bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-4">
            <strong className="text-[#0B1F3A]">Catatan Ilustrasi:</strong>{" "}
            Kurva di atas merupakan simulasi matematis patokan{" "}
            <span className="font-semibold text-[#0B1F3A]">15% CAGR</span>{" "}
            (Basis 2026 = 100 hingga 2036 = 404,6 atau ~4,05x) untuk
            mengilustrasikan efek reinvestasi modal jangka panjang, bukan proyeksi
            atau jaminan imbal hasil aktual.
          </p>
        </div>
      </div>
    </div>
  );
}
