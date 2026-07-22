import { Shell } from "../components/Shell";
import { Kpi, Panel, SceneHeader, SliderRow, StackedBar } from "../components/ui";

const mix = [
  { label: "Core SMA", pct: 22, color: "#c8d8f0" },
  { label: "Muni", pct: 18, color: "#e6d99a" },
  { label: "Growth Eq", pct: 14, color: "#b8d0b4" },
  { label: "Int'l", pct: 10, color: "#d0b4b4" },
  { label: "Priv Cr", pct: 10, color: "#dabde0" },
  { label: "REIT", pct: 8, color: "#f2c48a" },
  { label: "Treasury", pct: 8, color: "#c0e0e6" },
  { label: "HY", pct: 5, color: "#e0d4c8" },
  { label: "Cash", pct: 3, color: "#d8d8d8" },
  { label: "TIPS", pct: 2, color: "#f0c0c0" },
];

export default function A3() {
  return (
    <Shell sceneId="a3">
      <div className="rounded-xl border border-slate-200 bg-paper p-6 shadow-sm">
        <SceneHeader brand="MERIDIAN — In-meeting · Thompson" meta="Deployment · $2.6M deployable" />

        <div className="mt-4 flex gap-5">
          {/* Left: splitter */}
          <Panel className="flex-[1.4]">
            <b>Deployment mix · Balanced</b>
            <div className="mt-2">
              <StackedBar segments={mix} />
            </div>
            <div className="mt-1 text-[11px] text-slate-500">
              hover any segment → rationale, source cell, expected return
            </div>

            <div className="mt-3 grid grid-cols-2 gap-x-3.5 gap-y-2">
              <SliderRow label="Core Balanced SMA" pct={45} displayValue="22%" />
              <SliderRow label="CA/IL Muni" pct={38} displayValue="18%" />
              <SliderRow label="Growth Equity" pct={30} displayValue="14%" />
              <SliderRow label="Int'l Developed" pct={22} displayValue="10%" />
              <SliderRow label="US Direct Lending ↓" pct={12} displayValue="5%" color="#c33" />
              <SliderRow label="Private REIT" pct={20} displayValue="8%" />
              <SliderRow label="Treasury ladder ↑" pct={26} displayValue="13%" color="#2a7a35" />
              <SliderRow label="Cash / MM" pct={10} displayValue="3%" />
            </div>
            <div className="mt-1.5 text-[11px] text-hot-text">
              ✎ Michael: "conservative on private credit — 5%" → cash+treasury sleeve auto-grew
            </div>
          </Panel>

          {/* Right KPIs + thesis */}
          <div className="flex flex-1 flex-col gap-2.5">
            <div className="flex gap-1.5">
              <Kpi label="Blended" value="5.6%" />
              <Kpi label="Distrib" value="4.0%" />
              <Kpi label="After-tax" value="2.6%" />
            </div>
            <Panel>
              <b className="text-[11px]">5-year AUM projection</b>
              <svg viewBox="0 0 240 60" className="mt-1 h-[60px] w-full">
                <polyline
                  points="0,50 40,44 80,38 120,30 160,22 200,16 240,12"
                  fill="none"
                  stroke="#1a1a1a"
                  strokeWidth={1.5}
                />
                <text x="4" y="10" fontSize="8">
                  $3.58M
                </text>
                <text x="4" y="58" fontSize="8">
                  $2.85M
                </text>
              </svg>
              <div className="text-[11px] text-slate-500">baseline · post-slider tweak → $3.52M</div>
            </Panel>
            <Panel tone="filled">
              <div className="flex justify-between">
                <b className="text-[11px]">AI thesis</b>
                <button className="rounded border border-slate-300 px-1.5 py-0.5 text-[9px] text-slate-500">
                  ↻ Regenerate
                </button>
              </div>
              <div className="mt-1 text-[12px] italic leading-relaxed text-slate-700">
                "Balanced fits Michael because IL residency makes the muni sleeve federally tax-free, three young
                children make the 529 setup timely, and the 2022 risk profile needs a refresh before we execute. The
                mix takes tech concentration from 51% to 13% naturally without a forced sale."
              </div>
              <div className="mt-1 text-[11px] text-slate-500">↳ hover any number → source workbook cell</div>
            </Panel>
            <Panel>
              <b className="text-[11px]">Concentration</b>
              <div className="mt-1 flex items-center gap-2">
                <div className="flex-1">
                  <div className="h-3.5 overflow-hidden rounded border border-slate-800/70 bg-white">
                    <div className="h-full w-[51%] bg-[#f2b8b8]" />
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-500">tech 51%</div>
                </div>
                <span className="pb-3.5 text-[11px] text-slate-400">→</span>
                <div className="flex-1">
                  <div className="h-3.5 overflow-hidden rounded border border-slate-800/70 bg-white">
                    <div className="h-full w-[13%] bg-[#b8e6c0]" />
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-500">tech 13%</div>
                </div>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </Shell>
  );
}
