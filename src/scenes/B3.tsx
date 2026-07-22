import { Shell } from "../components/Shell";
import { Panel, SceneHeader, SliderRow } from "../components/ui";

export default function B3() {
  return (
    <Shell sceneId="b3">
      <div className="rounded-xl border border-slate-200 bg-paper p-6 shadow-sm">
        <SceneHeader brand="MERIDIAN — In-meeting · Chen" meta="Reallocation → tax-lot" />

        <Panel className="mt-4">
          <b>Panel 1 · Current vs proposed</b>
          <div className="mt-1.5 flex items-center gap-3">
            <div className="flex-1">
              <div className="text-[11px] text-slate-500">CURRENT</div>
              <div className="mt-1 flex h-[18px] overflow-hidden rounded border border-slate-800/70">
                <div title="Core 42%" style={{ width: "42%", background: "#c8d8f0" }} />
                <div title="Muni 21%" style={{ width: "21%", background: "#e6d99a" }} />
                <div title="Growth 12%" style={{ width: "12%", background: "#b8d0b4" }} />
                <div title="AAPL 20%" style={{ width: "20%", background: "#f2c48a" }} />
                <div title="Cash 5%" style={{ width: "5%", background: "#d8d8d8" }} />
              </div>
              <div className="mt-1 flex flex-wrap gap-x-2 text-[10px] text-slate-500">
                <span>Core 42%</span>
                <span>Muni 21%</span>
                <span>Growth 12%</span>
                <span>AAPL 20%</span>
                <span>Cash 5%</span>
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                After-tax income · <b>$32.2K/yr</b>
              </div>
            </div>
            <div className="self-center font-hand text-2xl text-slate-400">→</div>
            <div className="flex-1">
              <div className="text-[11px] text-slate-500">PROPOSED</div>
              <div className="mt-1 flex h-[18px] overflow-hidden rounded border border-slate-800/70">
                <div title="Core 15%" style={{ width: "15%", background: "#c8d8f0" }} />
                <div title="Muni 20%" style={{ width: "20%", background: "#e6d99a" }} />
                <div title="Treasury 15%" style={{ width: "15%", background: "#c0e0e6" }} />
                <div title="Div Eq 20%" style={{ width: "20%", background: "#b8d0b4" }} />
                <div title="Direct Lending 5%" style={{ width: "5%", background: "#dabde0" }} />
                <div title="AAPL 20%" style={{ width: "20%", background: "#f2c48a" }} />
                <div title="Cash 5%" style={{ width: "5%", background: "#d8d8d8" }} />
              </div>
              <div className="mt-1 flex flex-wrap gap-x-2 text-[10px] text-slate-500">
                <span>Core 15%</span>
                <span>Muni 20%</span>
                <span>Treasury 15%</span>
                <span>Div Eq 20%</span>
                <span>DL 5%</span>
                <span>AAPL 20%</span>
                <span>Cash 5%</span>
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                After-tax income · <b className="text-green-text">$45.8K/yr · +$13.6K</b>
              </div>
            </div>
          </div>
        </Panel>

        <Panel tone="gold" className="mt-3.5">
          <b>Panel 2 · AAPL tax-lot · legacy David's holding</b>
          <div className="mt-1.5 grid grid-cols-4 gap-2">
            <div className="rounded-md border border-slate-200 bg-white p-2.5">
              <div className="text-[11px] text-slate-500">Position</div>
              <b>$390,000</b>
              <div className="text-[11px] text-slate-500">
                Cost basis $22K · gain <b>$368K</b>
              </div>
            </div>
            <div className="rounded-md border border-slate-200 bg-white p-2.5">
              <div className="text-[11px] text-slate-500">Full unwind today</div>
              <b className="text-hot-text">tax ≈ $122K</b>
              <div className="text-[11px] text-slate-500">Fed LTCG + CA + NIIT</div>
            </div>
            <div className="rounded-md border border-slate-200 bg-white p-2.5">
              <div className="text-[11px] text-slate-500">5y staged · DAF $25K/yr</div>
              <b>tax ≈ $80K</b>
              <div className="text-[11px] text-slate-500">deferral value $42K</div>
            </div>
            <div className="rounded-md border border-green-border/40 bg-green-bg p-2.5">
              <div className="text-[11px] text-slate-600">+ memorial hold 20%</div>
              <b className="text-green-text">tax ≈ $62K</b>
              <div className="text-[11px] text-slate-600">memorial $78K retained</div>
            </div>
          </div>

          <div className="mt-3">
            <b className="text-[11px]">5-year staged unwind</b>
            <div className="mt-1 flex h-[60px] items-end gap-1">
              {[80, 70, 60, 50, 40, 35].map((h, i) => (
                <div
                  key={i}
                  className="relative flex-1 border border-slate-800/70"
                  style={{ height: `${h}%`, background: i === 5 ? "#f2c48a" : "#c8d8f0" }}
                >
                  {(i === 0 || i === 5) && (
                    <span className="absolute -top-3.5 left-0 text-[9px] text-slate-500">
                      {i === 0 ? "Y1" : "memorial"}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 rounded-md border border-dashed border-slate-400 bg-white p-1.5">
            <SliderRow label="Keep as memorial" pct={20} displayValue="20%" color="#a87400" />
          </div>
          <div className="mt-1 text-[11px] italic text-slate-500">
            "Susan asked to keep 20% — position was David's" → AI recalculates in place
          </div>
        </Panel>
      </div>
    </Shell>
  );
}
