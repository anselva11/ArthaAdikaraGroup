"use client";

import { useState } from "react";
import { ArrowUpRight, BarChart3, Layers, PieChart } from "lucide-react";
import {
  PORTFOLIO_ALLOCATION,
  type PortfolioAllocationItem,
} from "@/data/investments";

type ChartViewMode = "columns-3d" | "idx-donut-3d";

// ---------------------------------------------------------------------------
// 3D Isometric Column Geometry (All 10 holdings on 0% - 100% scale)
// ---------------------------------------------------------------------------
const BASE_Y = 305;
const MAX_H = 220;
const BAR_W = 28;
const ISO_DX = 13;
const ISO_DY = -10;
const START_X = 68;
const STEP_X = 48;

// ---------------------------------------------------------------------------
// 3D Extruded Donut Geometry (Public Equities IDX 23% Sleeve Breakdown)
// ---------------------------------------------------------------------------
const CX = 280;
const CY = 185;
const RX = 200;
const RY = 108;
const IRX = 92;
const IRY = 50;
const DEPTH = 36;

interface SliceGeometry {
  item: PortfolioAllocationItem;
  startAngle: number;
  endAngle: number;
  midAngle: number;
  depthOrder: number;
}

const IDX_ITEMS = PORTFOLIO_ALLOCATION.filter(
  (item) => item.category === "Public Equity (IDX)"
);
const IDX_SUBTOTAL = IDX_ITEMS.reduce((sum, item) => sum + item.percentage, 0);

const IDX_SLICES: SliceGeometry[] = IDX_ITEMS.reduce<{
  cursor: number;
  items: SliceGeometry[];
}>(
  (acc, item) => {
    const span = (item.percentage / IDX_SUBTOTAL) * Math.PI * 2;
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

const ORDERED_IDX_SLICES: SliceGeometry[] = [...IDX_SLICES].sort(
  (a, b) => a.depthOrder - b.depthOrder
);

function polarPoint(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  angle: number
) {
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

export function Portfolio3DChart() {
  const [viewMode, setViewMode] = useState<ChartViewMode>("columns-3d");
  const [activeId, setActiveId] = useState<string>(PORTFOLIO_ALLOCATION[0].id);

  const handleModeChange = (mode: ChartViewMode) => {
    setViewMode(mode);
    if (
      mode === "idx-donut-3d" &&
      !IDX_ITEMS.some((item) => item.id === activeId)
    ) {
      setActiveId(IDX_ITEMS[0].id);
    }
  };

  const activeItem =
    PORTFOLIO_ALLOCATION.find((i) => i.id === activeId) ??
    PORTFOLIO_ALLOCATION[0];

  const yTicks = [0, 25, 50, 75, 100];

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-sm overflow-hidden">
      {/* Summary KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0] bg-[#F1F5F9] border-b border-[#E2E8F0]">
        <div className="p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F5F91]">
            Subsidiaries &amp; Private Equity (6 Companies)
          </p>
          <p className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
            65% – 90%
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Hansai 90% · Global Expor / Emerald / Agrinusa 80% · Zhonglian 75% ·
            FreshMarket 65%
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
            Total Portfolio Holdings
          </p>
          <p className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
            10 Entities
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            6 Operating Private Subsidiaries &amp; 4 IDX Listed Equities
          </p>
        </div>
      </div>

      {/* Mode Switcher Bar */}
      <div className="px-6 sm:px-8 pt-6 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="3D diagram visualization mode"
          className="inline-flex bg-[#F1F5F9] p-1 rounded-sm border border-[#E2E8F0]"
        >
          <button
            type="button"
            onClick={() => handleModeChange("columns-3d")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors ${
              viewMode === "columns-3d"
                ? "bg-[#0B1F3A] text-white"
                : "text-[#64748B] hover:text-[#0B1F3A]"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>All Holdings · 3D Columns</span>
          </button>
          <button
            type="button"
            onClick={() => handleModeChange("idx-donut-3d")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors ${
              viewMode === "idx-donut-3d"
                ? "bg-[#0B1F3A] text-white"
                : "text-[#64748B] hover:text-[#0B1F3A]"
            }`}
          >
            <PieChart className="w-3.5 h-3.5" />
            <span>Public Equities · 3D Donut (23%)</span>
          </button>
        </div>
      </div>

      {/* Main 3D Chart + Interactive Breakdown */}
      <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
        {/* Left: Interactive 3D SVG Visualization */}
        <div className="xl:col-span-7 flex flex-col items-center">
          {viewMode === "columns-3d" ? (
            <div className="w-full max-w-[600px]">
              <svg
                viewBox="0 0 580 390"
                role="img"
                aria-label="3D Isometric Column Chart of Subsidiary Ownership (Hansai 90%, Global Expor 80%, Emerald 80%, Agrinusa 80%, Zhonglian 75%, FreshMarket 65%) and IDX Public Equities (ADHI 7%, DEWA 6%, BREN 5%, BUMI 5%)"
                className="w-full h-auto select-none overflow-visible"
              >
                {/* 3D Isometric Floor Pedestal */}
                <polygon
                  points={`46,${BASE_Y + 2} ${START_X + 10 * STEP_X + 6},${BASE_Y + 2} ${START_X + 10 * STEP_X + 6 + ISO_DX + 10},${BASE_Y + 2 + ISO_DY - 4} ${46 + ISO_DX + 10},${BASE_Y + 2 + ISO_DY - 4}`}
                  fill="#F1F5F9"
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />

                {/* Y-Axis Scale Lines */}
                {yTicks.map((tick) => {
                  const y = BASE_Y - (tick / 100) * MAX_H;
                  return (
                    <g key={tick}>
                      <line
                        x1={48}
                        y1={y}
                        x2={START_X + 10 * STEP_X + 14}
                        y2={y}
                        stroke="#E2E8F0"
                        strokeDasharray={tick === 0 ? undefined : "3 3"}
                        strokeWidth="1"
                      />
                      <text
                        x={40}
                        y={y + 4}
                        textAnchor="end"
                        fill="#64748B"
                        fontSize="10"
                        fontWeight="600"
                      >
                        {tick}%
                      </text>
                    </g>
                  );
                })}

                {/* Group Divider Line between Subsidiaries (6) and Public Equities (4) */}
                <line
                  x1={START_X + 5 * STEP_X + BAR_W + 12}
                  y1={BASE_Y - MAX_H - 12}
                  x2={START_X + 5 * STEP_X + BAR_W + 12}
                  y2={BASE_Y + 12}
                  stroke="#CBD5E1"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
                <text
                  x={START_X + 2.5 * STEP_X + BAR_W / 2}
                  y={38}
                  textAnchor="middle"
                  fill="#173B65"
                  fontSize="10"
                  fontWeight="700"
                  letterSpacing="1.2"
                >
                  SUBSIDIARIES &amp; PRIVATE EQUITY
                </text>
                <text
                  x={START_X + 7.5 * STEP_X + BAR_W / 2}
                  y={38}
                  textAnchor="middle"
                  fill="#2F5F91"
                  fontSize="10"
                  fontWeight="700"
                  letterSpacing="1.2"
                >
                  PUBLIC EQUITIES (IDX)
                </text>

                {/* 3D Extruded Isometric Columns */}
                {PORTFOLIO_ALLOCATION.map((item, idx) => {
                  const x = START_X + idx * STEP_X;
                  const h = Math.max(12, (item.percentage / 100) * MAX_H);
                  const topY = BASE_Y - h;
                  const isSelected = item.id === activeId;
                  const liftY = isSelected ? -6 : 0;

                  return (
                    <g
                      key={item.id}
                      onMouseEnter={() => setActiveId(item.id)}
                      onClick={() => setActiveId(item.id)}
                      style={{
                        transform: `translateY(${liftY}px)`,
                        transition:
                          "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                        cursor: "pointer",
                      }}
                    >
                      {/* Front Face */}
                      <rect
                        x={x}
                        y={topY}
                        width={BAR_W}
                        height={h}
                        fill={item.color}
                        stroke={isSelected ? "#0B1F3A" : "rgba(255,255,255,0.25)"}
                        strokeWidth={isSelected ? "1.4" : "0.7"}
                      />

                      {/* Top Face (3D Extruded Parallelogram) */}
                      <polygon
                        points={`${x},${topY} ${x + BAR_W},${topY} ${x + BAR_W + ISO_DX},${topY + ISO_DY} ${x + ISO_DX},${topY + ISO_DY}`}
                        fill={item.topColor}
                        stroke="rgba(255,255,255,0.35)"
                        strokeWidth="0.7"
                      />

                      {/* Right Side Face (Shaded 3D Depth) */}
                      <polygon
                        points={`${x + BAR_W},${topY} ${x + BAR_W + ISO_DX},${topY + ISO_DY} ${x + BAR_W + ISO_DX},${BASE_Y + ISO_DY} ${x + BAR_W},${BASE_Y}`}
                        fill={item.sideColor}
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="0.7"
                      />

                      {/* Percentage Label Above Column */}
                      <text
                        x={x + BAR_W / 2 + ISO_DX / 2}
                        y={topY + ISO_DY - 7}
                        textAnchor="middle"
                        fill={isSelected ? "#0B1F3A" : "#173B65"}
                        fontSize="10.5"
                        fontWeight={isSelected ? "800" : "700"}
                      >
                        {item.percentage}%
                      </text>

                      {/* Angled X-Axis Entity Label */}
                      <text
                        x={x + BAR_W / 2}
                        y={BASE_Y + 18}
                        textAnchor="end"
                        transform={`rotate(-32, ${x + BAR_W / 2}, ${BASE_Y + 18})`}
                        fill={isSelected ? "#0B1F3A" : "#64748B"}
                        fontSize="10.5"
                        fontWeight={isSelected ? "700" : "600"}
                      >
                        {item.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          ) : (
            <div className="w-full max-w-[540px]">
              <svg
                viewBox="0 0 560 390"
                role="img"
                aria-label="3D Extruded Donut Chart of Public Equities (ADHI 7%, DEWA 6%, BREN 5%, BUMI 5%)"
                className="w-full h-auto select-none overflow-visible"
              >
                <defs>
                  <radialGradient id="chart-floor-shadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#0B1F3A" stopOpacity="0.24" />
                    <stop offset="70%" stopColor="#0B1F3A" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#0B1F3A" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <ellipse
                  cx={CX}
                  cy={CY + DEPTH + 22}
                  rx={RX + 18}
                  ry={RY + 10}
                  fill="url(#chart-floor-shadow)"
                />

                {ORDERED_IDX_SLICES.map((slice) => {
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
                        transition:
                          "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
                        cursor: "pointer",
                      }}
                    >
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

                      <path
                        d={buildRadialWallPath(slice.startAngle, DEPTH)}
                        fill={slice.item.sideColor}
                      />
                      <path
                        d={buildRadialWallPath(slice.endAngle, DEPTH)}
                        fill={slice.item.sideColor}
                      />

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

                      <path
                        d={buildTopDonutPath(slice.startAngle, slice.endAngle)}
                        fill={slice.item.color}
                        stroke="#FFFFFF"
                        strokeWidth={isSelected ? "2" : "1.2"}
                      />
                    </g>
                  );
                })}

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
          )}

          {/* Active Entity Highlight Card */}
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
                  {activeItem.category === "Subsidiary & Private Equity"
                    ? "Ownership"
                    : "Allocation"}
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
        <div className="xl:col-span-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#173B65]">
              <Layers className="w-4 h-4 text-[#2F5F91]" />
              <span>Holdings Breakdown</span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#64748B]">
              Hover / Click
            </span>
          </div>

          <div className="space-y-2">
            {(viewMode === "columns-3d" ? PORTFOLIO_ALLOCATION : IDX_ITEMS).map(
              (item) => {
                const selected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-sm border transition-all flex items-center justify-between gap-3 ${
                      selected
                        ? "bg-[#F1F5F9] border-[#173B65] shadow-xs"
                        : "bg-white border-[#E2E8F0] hover:border-[#2F5F91]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-3 h-3 rounded-xs shrink-0 border border-black/10"
                        style={{ backgroundColor: item.color }}
                      />
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-semibold text-[#0B1F3A] truncate">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-[#64748B] truncate">
                          {item.category}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <div className="hidden sm:block w-16 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${item.percentage}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-[#0B1F3A] w-14 text-right">
                        {item.displayPercentage}
                      </span>
                    </div>
                  </button>
                );
              }
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
