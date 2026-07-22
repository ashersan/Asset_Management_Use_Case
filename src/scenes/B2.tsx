import { Shell } from "../components/Shell";
import { Chip, Kpi, Panel, SceneHeader, Avatar, StackedBar } from "../components/ui";

const rebalanceMix = [
  { label: "Core", pct: 15, color: "#c8d8f0" },
  { label: "CA Muni", pct: 20, color: "#e6d99a" },
  { label: "Treasury", pct: 15, color: "#c0e0e6" },
  { label: "Div Eq", pct: 20, color: "#b8d0b4" },
  { label: "DL", pct: 5, color: "#dabde0" },
  { label: "AAPL", pct: 20, color: "#f2c48a" },
  { label: "Cash", pct: 5, color: "#d8d8d8" },
];

export default function B2() {
  return (
    <Shell sceneId="b2">
      <div className="rounded-xl border border-slate-200 bg-paper p-6 shadow-sm">
        <SceneHeader brand="MERIDIAN — Meeting Prep · Susan Chen" meta="Thu Jun 18 · Retirement initial" />

        <Panel tone="filled" className="mt-4 flex items-center gap-3">
          <Avatar initials="SC" size={44} />
          <div className="flex-1">
            <b className="font-hand text-2xl">Susan Chen · 58 · San Francisco</b>
            <div className="text-[11px] text-slate-500">
              $2.0M AUM · widowed 2019 · children financially independent · Chen Consulting LLC
            </div>
          </div>
          <Chip tone="hot">HIGH retention</Chip>
        </Panel>

        <div className="mt-3 flex gap-5">
          <div className="flex flex-1 flex-col gap-2.5">
            <Panel>
              <b>1 · Current portfolio economics</b>
              <div className="mt-1.5 flex gap-1.5">
                <Kpi label="Blended" value="6.5%" />
                <Kpi label="Distrib" value="2.4%" />
                <Kpi label="After-tax" value="1.6%" tone="bad" />
              </div>
              <div className="mt-1 text-[11px] text-slate-500">taxed heavily on growth she can't yet spend</div>
            </Panel>

            <Panel tone="gold">
              <b>2 · Proposed rebalance · income-preservation</b>
              <div className="mt-1.5">
                <StackedBar segments={rebalanceMix} height={20} />
              </div>
              <div className="mt-1.5 flex gap-1.5">
                <Kpi label="Blended" value="5.2%" />
                <Kpi label="Distrib" value="3.6%" />
                <Kpi label="After-tax" value="2.3%" tone="good" />
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                + <b>$13,400/yr</b> real cash-in-hand
              </div>
            </Panel>
          </div>

          <div className="flex flex-1 flex-col gap-2.5">
            <Panel>
              <b>3 · Withdrawal sustainability · target $145K/yr</b>
              <svg viewBox="0 0 260 90" className="mt-1 h-[90px] w-full">
                <line x1="0" y1="70" x2="260" y2="70" stroke="#ccc" />
                <polyline
                  points="0,20 40,22 80,26 120,32 160,42 200,58 220,68 240,80 250,86"
                  fill="none"
                  stroke="#1a1a1a"
                  strokeWidth={1.5}
                />
                <text x="4" y="14" fontSize="8">
                  $2.0M
                </text>
                <text x="205" y="66" fontSize="8" fill="#c33">
                  age 93 · ≈ 0
                </text>
                <text x="4" y="88" fontSize="8">
                  age 63 → 93
                </text>
              </svg>
              <div className="text-[11px] text-slate-500">
                at 5.5% net · sustains to 92 · <b className="text-hot-text">edge of sustainability</b> — raise honestly
              </div>
            </Panel>

            <Panel tone="blue">
              <b>4 · Compliance &amp; retention</b>
              <div className="mt-1 flex flex-wrap gap-1">
                <Chip>Reg BI</Chip>
                <Chip>TAX-01</Chip>
                <Chip>Fiduciary</Chip>
              </div>
              <div className="mt-1.5">
                <Chip tone="gold">📎 Retention Playbook · RP-2024-HNW-COMPETITOR-01 · Internal</Chip>
              </div>
              <div className="mt-1.5 text-[11px] text-slate-500">competitive engagement · retention posture attached</div>
            </Panel>
          </div>
        </div>
      </div>
    </Shell>
  );
}
