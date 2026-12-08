"use client";

import { useState } from "react";
import { ArrowUpRight, Layers, PieChart } from "lucide-react";
import {
  PORTFOLIO_ALLOCATION,
  type PortfolioAllocationItem,
} from "@/data/investments";

interface SliceGeometry {
  item: PortfolioAllocationItem;
  startAngle: number;
  endAngle: number;
  midAngle: number;
  depthOrder: number;
}

const CX = 280;
const CY = 185;
const RX = 210;
const RY = 114;
const IRX = 96;
const IRY = 52;
const DEPTH = 36;

function polarPoint(cx: number, cy: number, rx: number, ry: number, angle: number) {
  return {
    x: cx + rx * Math.cos(angle),
    y: cy + ry * Math.sin(angle),
  };
}

function buildTopDonutPath(startAngle: number, endAngle: number): string {
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
  const oStart = polarPoint(CX, CY, RX, RY, startAngle);
  const oEnd = polarPoint(CX, CY, RX, RY, endAngle);
  const iEnd = polarPoint(CX, CY, IRX, IRY, endAngle);
  const iStart = polarPoint(CX, CY, IRX, IRY, startAngle);

  return [
    `M ${oStart.x.toFixed(2)} ${oStart.y.toFixed(2)}`,
    `A ${RX} ${RY} 0 ${largeArc} 1 ${oEnd.x.toFixed(2)} ${oEnd.y.toFixed(2)}`,
    `L ${iEnd.x.toFixed(2)} ${iEnd.y.toFixed(2)}`,
    `A ${IRX} ${IRY} 0 ${largeArc} 0 ${iStart.x.toFixed(2)} ${iStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function buildCurvedWallPath(
  startAngle: number,
  endAngle: number,
  rx: number,
  ry: number,
  depth: number
): string {
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
  const tStart = polarPoint(CX, CY, rx, ry, startAngle);
  const tEnd = polarPoint(CX, CY, rx, ry, endAngle);
  const bEnd = polarPoint(CX, CY + depth, rx, ry, endAngle);
  const bStart = polarPoint(CX, CY + depth, rx, ry, startAngle);

  return [
    `M ${tStart.x.toFixed(2)} ${tStart.y.toFixed(2)}`,
    `A ${rx} ${ry} 0 ${largeArc} 1 ${tEnd.x.toFixed(2)} ${tEnd.y.toFixed(2)}`,
    `L ${bEnd.x.toFixed(2)} ${bEnd.y.toFixed(2)}`,
    `A ${rx} ${ry} 0 ${largeArc} 0 ${bStart.x.toFixed(2)} ${bStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function buildRadialWallPath(angle: number, depth: number): string {
  const oTop = polarPoint(CX, CY, RX, RY, angle);
  const iTop = polarPoint(CX, CY, IRX, IRY, angle);
  const iBot = polarPoint(CX, CY + depth, IRX, IRY, angle);
  const oBot = polarPoint(CX, CY + depth, RX, RY, angle);

  return [
    `M ${oTop.x.toFixed(2)} ${oTop.y.toFixed(2)}`,
    `L ${iTop.x.toFixed(2)} ${iTop.y.toFixed(2)}`,
    `L ${iBot.x.toFixed(2)} ${iBot.y.toFixed(2)}`,
    `L ${oBot.x.toFixed(2)} ${oBot.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

// Split an angular interval [start, end] at multiples of PI so each sub-arc lies strictly in the upper or lower half
function splitArcAtHorizontalAxis(
  startAngle: number,
  endAngle: number
): Array<{ start: number; end: number; isFront: boolean }> {
  const boundaries: number[] = [startAngle];
  const minK = Math.ceil(startAngle / Math.PI);
  const maxK = Math.floor(endAngle / Math.PI);
  for (let k = minK; k <= maxK; k++) {
    const val = k * Math.PI;
    if (val > startAngle + 0.0001 && val < endAngle - 0.0001) {
      boundaries.push(val);
    }
  }
  boundaries.push(endAngle);

  const segments: Array<{ start: number; end: number; isFront: boolean }> = [];
  for (let i = 0; i < boundaries.length - 1; i++) {
    const s = boundaries[i];
    const e = boundaries[i + 1];
    const mid = (s + e) / 2;
    segments.push({
      start: s,
      end: e,
      isFront: Math.sin(mid) >= 0,
    });
  }
  return segments;
}

const INITIAL_SLICES: SliceGeometry[] = PORTFOLIO_ALLOCATION.reduce<{
  cursor: number;
  items: SliceGeometry[];
}>(
  (acc, item) => {
    const span = (item.percentage / 100) * Math.PI * 2;
    const startAngle = acc.cursor;
    const endAngle = startAngle + span;
    const midAngle = (startAngle + endAngle) / 2;
    return {
      cursor: endAngle,
      items: [
        ...acc.items,
        {
          item,
          startAngle,
          endAngle,
          midAngle,
          depthOrder: Math.sin(midAngle),
        },
      ],
    };
  },
  { cursor: -Math.PI * 0.5, items: [] }
).items;

const ORDERED_SLICES: SliceGeometry[] = [...INITIAL_SLICES].sort(
  (a, b) => a.depthOrder - b.depthOrder
);

export function Portfolio3DChart() {
  const [activeId, setActiveId] = useState<string>(PORTFOLIO_ALLOCATION[0].id);

  const orderedSlices = ORDERED_SLICES;

  const activeItem =
    PORTFOLIO_ALLOCATION.find((i) => i.id === activeId) ??
    PORTFOLIO_ALLOCATION[0];

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-sm overflow-hidden">
      {/* Summary KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0] bg-[#F1F5F9] border-b border-[#E2E8F0]">
        <div className="p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F5F91]">
            Operating Subsidiaries (6 Companies)
          </p>
          <p className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
            77.00%
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Divided equally at 12.83% per operating company
          </p>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F5F91]">
            Public Equities — IDX (4 Issuers)
          </p>
          <p className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
            23.00%
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            ADHI (7%) · DEWA (6%) · BREN (5%) · BUMI (5%)
          </p>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F5F91]">
            Total Portfolio Allocation
          </p>
          <p className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
            100.00%
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            10 Holdings Across Real-Economy &amp; Listed Assets
          </p>
        </div>
      </div>

      {/* Main 3D Chart + Interactive Allocation Breakdown */}
      <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
        {/* Left: 3D Extruded Donut Chart */}
        <div className="xl:col-span-6 flex flex-col items-center">
          <div className="w-full max-w-[560px]">
            <svg
              viewBox="0 0 560 400"
              role="img"
              aria-label="3D Portfolio Investment Allocation Diagram showing ADHI 7%, DEWA 6%, BREN 5%, BUMI 5%, and 77% divided equally across 6 operating companies"
              className="w-full h-auto select-none overflow-visible"
            >
              <defs>
                <radialGradient id="chart-floor-shadow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0B1F3A" stopOpacity="0.24" />
                  <stop offset="70%" stopColor="#0B1F3A" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#0B1F3A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft Ground Shadow under 3D Cylinder */}
              <ellipse
                cx={CX}
                cy={CY + DEPTH + 22}
                rx={RX + 18}
                ry={RY + 10}
                fill="url(#chart-floor-shadow)"
              />

              {/* Back-to-front 3D extruded wedges */}
              {orderedSlices.map((slice) => {
                const isSelected = slice.item.id === activeId;
                const segments = splitArcAtHorizontalAxis(
                  slice.startAngle,
                  slice.endAngle
                );
                const liftY = isSelected ? -12 : 0;

                return (
                  <g
                    key={slice.item.id}
                    onMouseEnter={() => setActiveId(slice.item.id)}
                    onClick={() => setActiveId(slice.item.id)}
                    style={{
                      transform: `translateY(${liftY}px)`,
                      transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
                      cursor: "pointer",
                    }}
                  >
                    {/* Inner hole back walls (visible when arc is in upper half) */}
                    {segments
                      .filter((seg) => !seg.isFront)
                      .map((seg, i) => (
                        <path
                          key={`in-back-${i}`}
                          d={buildCurvedWallPath(
                            seg.start,
                            seg.end,
                            IRX,
                            IRY,
                            DEPTH
                          )}
                          fill={slice.item.sideColor}
                          stroke="rgba(255,255,255,0.12)"
                          strokeWidth="0.6"
                        />
                      ))}

                    {/* Radial cut side walls for clean solid 3D lift */}
                    <path
                      d={buildRadialWallPath(slice.startAngle, DEPTH)}
                      fill={slice.item.sideColor}
                    />
                    <path
                      d={buildRadialWallPath(slice.endAngle, DEPTH)}
                      fill={slice.item.sideColor}
                    />

                    {/* Outer front cylinder wall (visible when arc is in lower half) */}
                    {segments
                      .filter((seg) => seg.isFront)
                      .map((seg, i) => (
                        <path
                          key={`out-front-${i}`}
                          d={buildCurvedWallPath(
                            seg.start,
                            seg.end,
                            RX,
                            RY,
                            DEPTH
                          )}
                          fill={slice.item.sideColor}
                          stroke="rgba(255,255,255,0.16)"
                          strokeWidth="0.7"
                        />
                      ))}

                    {/* Top extruded face */}
                    <path
                      d={buildTopDonutPath(slice.startAngle, slice.endAngle)}
                      fill={slice.item.color}
                      stroke="#FFFFFF"
                      strokeWidth={isSelected ? "2" : "1.2"}
                    />
                  </g>
                );
              })}

              {/* Center 3D Ring Label */}
              <g pointerEvents="none">
                <text
                  x={CX}
                  y={CY - 8}
                  textAnchor="middle"
                  fill="#0B1F3A"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="1.6"
                >
                  {activeItem.shortLabel.toUpperCase()}
                </text>
                <text
                  x={CX}
                  y={CY + 18}
                  textAnchor="middle"
                  fill="#173B65"
                  fontSize="22"
                  fontWeight="700"
                >
                  {activeItem.displayPercentage}
                </text>
              </g>
            </svg>
          </div>

          {/* Active Slice Detail Card */}
          <div className="mt-4 w-full bg-[#0B1F3A] text-white border border-[#173B65] rounded-sm p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
                <PieChart className="w-3.5 h-3.5 text-[#2F5F91]" />
                <span>{activeItem.category}</span>
              </div>
              <h4 className="mt-1 font-display text-lg font-semibold text-white">
                {activeItem.label}
              </h4>
              <p className="text-xs text-slate-300 mt-0.5">{activeItem.sector}</p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-left sm:text-right">
                <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                  Allocation
                </span>
                <span className="font-mono text-2xl font-bold text-white">
                  {activeItem.displayPercentage}
                </span>
              </div>
              {activeItem.isExternal && (
                <a
                  href={activeItem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${activeItem.label}`}
                  className="p-2.5 bg-[#173B65] hover:bg-[#2F5F91] rounded-sm text-white transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right: Interactive Legend & Allocation Table */}
        <div className="xl:col-span-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#173B65]">
              <Layers className="w-4 h-4 text-[#2F5F91]" />
              <span>Portfolio Breakdown (Hover or Click Slice)</span>
            </div>
            <span className="font-mono text-xs font-semibold text-[#0B1F3A]">
              100.00%
            </span>
          </div>

          <div className="space-y-2">
            {PORTFOLIO_ALLOCATION.map((item) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-sm border transition-all flex items-center justify-between gap-3 ${
                    selected
                      ? "bg-[#F1F5F9] border-[#173B65] shadow-xs"
                      : "bg-white border-[#E2E8F0] hover:border-[#2F5F91]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      aria-hidden="true"
                      className="w-3.5 h-3.5 rounded-xs shrink-0 border border-black/10"
                      style={{ backgroundColor: item.color }}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B1F3A] truncate">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-[#64748B] truncate">
                        {item.category} · {item.sector}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden sm:block w-20 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.min(100, item.percentage * 6)}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#0B1F3A] w-16 text-right">
                      {item.displayPercentage}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
