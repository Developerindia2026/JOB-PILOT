"use client";

import { useState } from "react";

/* ==========================================================================
   Lightweight single-series charts (no chart library).
   - One validated brand hue (#7c6bff) on the dark surface
   - Hover/focus tooltip on every mark, crosshair on the line chart
   - A "View data" table under each chart for accessibility
   ========================================================================== */

type Point = { label: string; value: number };

const CHART = "#7c6bff";

/* ---------- Shown instead of a chart when there is nothing to plot ---------- */
function NoData() {
  return <p className="grid h-56 place-items-center text-sm text-slate-500">No data yet</p>;
}

/* ---------- Data table fallback ---------- */
function DataTable({ data, unit = "" }: { data: Point[]; unit?: string }) {
  return (
    <details className="mt-4 text-xs text-slate-400">
      <summary className="cursor-pointer hover:text-white">View data</summary>
      <table className="mt-2 w-full">
        <tbody className="divide-y divide-white/5">
          {data.map((d) => (
            <tr key={d.label}>
              <td className="py-1.5">{d.label}</td>
              <td className="py-1.5 text-right text-slate-200">
                {d.value}
                {unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

/* ---------- Tooltip bubble (value leads, label follows) ---------- */
function Tip({ point, unit }: { point: Point; unit: string }) {
  return (
    <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 rounded-lg border border-white/10 bg-ink-950 px-2.5 py-1.5 text-center whitespace-nowrap shadow-xl">
      <span className="block text-sm font-bold text-white">
        {point.value}
        {unit}
      </span>
      <span className="block text-[11px] text-slate-400">{point.label}</span>
    </span>
  );
}

/* ---------- Vertical bar chart ---------- */
export function BarChart({ data, unit = "" }: { data: Point[]; unit?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value)) || 1;
  const ticks = [max, Math.round(max / 2), 0];
  if (data.length === 0) return <NoData />;

  return (
    <div>
      <div className="flex h-56 gap-3">
        {/* Y axis labels */}
        <div className="flex flex-col justify-between pb-6 text-right text-[11px] text-slate-500">
          {ticks.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="relative flex-1">
          {/* Recessive gridlines */}
          <div className="absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between">
            {ticks.map((t) => (
              <span key={t} className="border-t border-white/5" />
            ))}
          </div>
          <div className="absolute inset-x-0 top-0 bottom-0 flex items-end gap-0.5">
            {data.map((d, i) => (
              <div
                key={d.label}
                tabIndex={0}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="relative flex h-full min-w-0 flex-1 flex-col justify-end outline-none"
                aria-label={`${d.label}: ${d.value}${unit}`}
              >
                {active === i && <Tip point={d} unit={unit} />}
                <div className="flex h-[calc(100%-1.5rem)] items-end justify-center">
                  <div
                    className="w-full max-w-10 rounded-t-[4px] transition-[filter] hover:brightness-125"
                    style={{ height: `${(d.value / max) * 100}%`, background: CHART, filter: active === i ? "brightness(1.25)" : undefined }}
                  />
                </div>
                {/* Every other label on phones so they never collide */}
                <span className={`mt-2 h-4 truncate text-center text-[11px] text-slate-500 ${i % 2 ? "max-sm:invisible" : ""}`}>{d.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <DataTable data={data} unit={unit} />
    </div>
  );
}

/* ---------- Line chart with crosshair ---------- */
export function LineChart({ data, unit = "" }: { data: Point[]; unit?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value)) || 1;
  const x = (i: number) => (i / (data.length - 1 || 1)) * 100;
  const y = (v: number) => 100 - (v / max) * 100;
  const path = data.map((d, i) => `${x(i)},${y(d.value)}`).join(" ");
  if (data.length === 0) return <NoData />;

  return (
    <div>
      <div className="flex h-56 gap-3">
        <div className="flex flex-col justify-between pb-6 text-right text-[11px] text-slate-500">
          <span>
            {max}
            {unit}
          </span>
          <span>0{unit}</span>
        </div>
        <div className="relative flex-1 pb-6">
          <div className="relative h-full">
            <span className="absolute inset-x-0 top-0 border-t border-white/5" />
            <span className="absolute inset-x-0 bottom-0 border-t border-white/10" />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
              <polyline points={path} fill="none" stroke={CHART} strokeWidth={2} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            </svg>

            {/* Crosshair + marker for the hovered point */}
            {active !== null && (
              <>
                <span className="absolute inset-y-0 w-px bg-white/20" style={{ left: `${x(active)}%` }} />
                <span
                  className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink-900"
                  style={{ left: `${x(active)}%`, top: `${y(data[active].value)}%`, background: CHART }}
                />
                <span className="absolute" style={{ left: `${x(active)}%`, top: `${y(data[active].value)}%` }}>
                  <Tip point={data[active]} unit={unit} />
                </span>
              </>
            )}

            {/* Invisible hit columns — the pointer only needs to find the X */}
            <div className="absolute inset-0" onPointerLeave={() => setActive(null)}>
              {data.map((d, i) => (
                <div
                  key={d.label}
                  tabIndex={0}
                  aria-label={`${d.label}: ${d.value}${unit}`}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="absolute inset-y-0 outline-none"
                  // Each hit zone is centred on its point and spans half the gap to each neighbour
                  style={{ left: `${x(i) - 50 / (data.length - 1)}%`, width: `${100 / (data.length - 1)}%` }}
                />
              ))}
            </div>
          </div>
          {/* X labels: first, middle, last */}
          <div className="absolute inset-x-0 bottom-0 flex justify-between text-[11px] text-slate-500">
            <span>{data[0].label}</span>
            <span>{data[Math.floor(data.length / 2)].label}</span>
            <span>{data[data.length - 1].label}</span>
          </div>
        </div>
      </div>
      <DataTable data={data} unit={unit} />
    </div>
  );
}

/* ---------- Horizontal bar chart (direct value labels) ---------- */
export function HBarChart({ data, unit = "" }: { data: Point[]; unit?: string }) {
  const max = Math.max(...data.map((d) => d.value)) || 1;
  if (data.length === 0) return <NoData />;
  return (
    <div>
      <ul className="space-y-3">
        {data.map((d) => (
          <li key={d.label} className="grid grid-cols-[6.5rem_1fr_3rem] items-center gap-3 text-sm" title={`${d.label}: ${d.value}${unit}`}>
            <span className="truncate text-slate-300">{d.label}</span>
            <span className="h-2.5 rounded-r-[4px] bg-white/5">
              <span className="block h-full rounded-r-[4px] transition hover:brightness-125" style={{ width: `${(d.value / max) * 100}%`, background: CHART }} />
            </span>
            <span className="text-right font-semibold text-white">
              {d.value}
              {unit}
            </span>
          </li>
        ))}
      </ul>
      <DataTable data={data} unit={unit} />
    </div>
  );
}
