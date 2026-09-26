import { motion } from "framer-motion";
import { MagnifyingGlass } from "@phosphor-icons/react";
import DemoWindow from "./DemoWindow";
import { useLoopStep } from "../hooks";

const RANKS = [27, 24, 18, 14, 11, 7, 4, 3]; // weekly position for the target keyword
const DURATIONS = [...RANKS.slice(0, -1).map(() => 750), 3800];

const COMPETITORS = [
  { site: "logisticsdaily.com", title: "10 Warehouse Tools Every SME Needs in 2025" },
  { site: "techreview.asia", title: "Best Warehouse Automation Software, Compared" },
  { site: "vendorhub.io", title: "Warehouse Automation Platforms: Pricing Guide" },
  { site: "opsforum.net", title: "Is warehouse automation worth it? (thread)" },
  { site: "supplychain.news", title: "Why Malaysian SMEs Are Automating Warehouses" },
  { site: "erpguide.com", title: "Warehouse Modules Explained" },
];

const OURS = { site: "client.com.my", title: "Warehouse Automation in Malaysia: A Practical Guide" };

// chart geometry
const W = 220;
const H = 120;
const MAX_RANK = 30;
const x = (i: number) => 8 + (i / (RANKS.length - 1)) * (W - 16);
const y = (r: number) => 8 + ((r - 1) / (MAX_RANK - 1)) * (H - 16);

export default function SerpDemo({ active }: { active: boolean }) {
  const step = useLoopStep(DURATIONS, active);
  const rank = RANKS[step];
  const onPageOne = rank <= 10;

  const results = [...COMPETITORS];
  if (rank <= 5) results.splice(rank - 1, 0, OURS);
  const shown = results.slice(0, 5);

  const pts = RANKS.slice(0, step + 1).map((r, i) => `${x(i)},${y(r)}`).join(" ");

  return (
    <DemoWindow
      title="Content engine, rank tracker"
      status={<span className="text-[12px] tabular-nums text-mut">Week {step + 1} of 8</span>}
    >
      <div className="flex h-full flex-col gap-3 p-3 sm:flex-row sm:p-4">
        {/* Search results */}
        <div className="flex min-h-0 flex-[1.35] flex-col">
          <div className="flex items-center gap-2 rounded-full bg-panel-light px-3.5 py-2">
            <MagnifyingGlass size={14} className="text-dim" aria-hidden />
            <p className="truncate text-[13px] text-fg">warehouse automation malaysia</p>
          </div>
          <div className="mt-2.5 min-h-0 flex-1 space-y-1 overflow-hidden">
            {shown.map((r, i) => {
              const ours = r === OURS;
              return (
                <motion.div
                  layout
                  key={r.site}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className={`rounded-lg px-2.5 py-1.5 ${ours ? "bg-acc/12 ring-1 ring-acc/40" : ""}`}
                >
                  <p className="flex items-center gap-1.5 text-[11px] text-dim">
                    <span className={ours ? "text-acc" : ""}>#{i + 1}</span> {r.site}
                  </p>
                  <p className={`truncate text-[13px] ${ours ? "font-semibold text-fg" : "text-acc/75"}`}>
                    {r.title}
                  </p>
                </motion.div>
              );
            })}
          </div>
          {rank > 5 && (
            <p className="mt-1.5 rounded-lg border border-dashed border-line px-2.5 py-1.5 text-[12px] text-dim">
              {OURS.site} is at #{rank}, page {Math.ceil(rank / 10)}
            </p>
          )}
        </div>

        {/* Rank over time */}
        <div className="flex flex-1 flex-col gap-2.5">
          <div className="rounded-lg bg-ink p-3">
            <div className="flex items-baseline justify-between">
              <p className="text-[12px] text-mut">Position</p>
              <p className={`text-2xl font-extrabold tabular-nums ${onPageOne ? "text-acc" : "text-fg"}`}>#{rank}</p>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="mt-1 w-full" aria-label={`Ranking climbed from 27 to ${rank}`}>
              <rect x="0" y={y(1) - 4} width={W} height={y(10) - y(1) + 8} fill="rgba(56,189,248,0.07)" rx="4" />
              <text x={W - 6} y={y(10) + 1} textAnchor="end" className="fill-acc/70 text-[9px]">
                page 1
              </text>
              {[10, 20].map((r) => (
                <line key={r} x1="0" x2={W} y1={y(r) + 4} y2={y(r) + 4} stroke="#25282d" strokeDasharray="3 4" />
              ))}
              <polyline points={pts} fill="none" stroke="var(--color-acc)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx={x(step)} cy={y(rank)} r="4" fill="var(--color-acc)" />
              <circle cx={x(step)} cy={y(rank)} r="8" fill="var(--color-acc)" opacity="0.25" />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-panel-light/70 p-2.5">
              <p className="text-[11px] text-mut">Articles live</p>
              <p className="text-lg font-bold tabular-nums text-fg">{(step + 1) * 3}</p>
            </div>
            <div className="rounded-lg bg-panel-light/70 p-2.5">
              <p className="text-[11px] text-mut">Passed quality gate</p>
              <p className="text-lg font-bold tabular-nums text-ok">
                {(step + 1) * 3}/{(step + 1) * 3}
              </p>
            </div>
          </div>
        </div>
      </div>
    </DemoWindow>
  );
}
