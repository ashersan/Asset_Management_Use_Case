import { Shell } from "../components/Shell";
import { Panel, SceneHeader } from "../components/ui";

const children = [
  { name: "Emma", age: "15 · 3y", target: "$150,000", path: "$124,142", points: "0,18 40,14 80,10 120,4" },
  { name: "Jacob", age: "12 · 6y", target: "$150,000", path: "$102,798", points: "0,18 30,14 60,10 90,7 120,4" },
  { name: "Olivia", age: "8 · 10y", target: "$150,000", path: "$79,946", points: "0,18 20,14 40,11 60,9 80,7 100,5 120,4" },
];

export default function A3_5() {
  return (
    <Shell sceneId="a3-5">
      <div className="mx-auto max-w-[720px] rounded-xl border border-slate-200 bg-paper p-6 shadow-sm">
        <SceneHeader brand="MERIDIAN · 529 planner" meta="Thompson children · target $150K each" />

        <Panel className="mt-4">
          <b>Funding path</b>
          <div className="mt-1.5 flex gap-4 text-[12px]">
            <label className="flex items-center gap-1.5">
              <input type="radio" name="funding" defaultChecked /> A · Lump sum today
            </label>
            <label className="flex items-center gap-1.5">
              <input type="radio" name="funding" /> B · Annual from cash flow
            </label>
            <label className="flex items-center gap-1.5">
              <input type="radio" name="funding" /> C · Hybrid
            </label>
          </div>
        </Panel>

        <div className="mt-3 overflow-hidden rounded-lg border border-slate-800/80">
          <div className="grid grid-cols-[60px_90px_100px_1fr_100px] gap-2 border-b border-slate-800/80 bg-[#faf6e8] px-3 py-2 text-[11px] font-bold">
            <div>Child</div>
            <div>Age · yrs</div>
            <div>Target</div>
            <div>Growth curve (6.5%)</div>
            <div>Path A · today</div>
          </div>
          {children.map((c, i) => (
            <div
              key={c.name}
              className={`grid grid-cols-[60px_90px_100px_1fr_100px] items-center gap-2 px-3 py-2 ${
                i < children.length - 1 ? "border-b border-dashed border-slate-300" : ""
              }`}
            >
              <div>{c.name}</div>
              <div>{c.age}</div>
              <div>{c.target}</div>
              <div>
                <svg viewBox="0 0 120 20" className="h-5 w-[120px]">
                  <polyline points={c.points} fill="none" stroke="#333" strokeWidth={1} />
                </svg>
              </div>
              <div>
                <b>{c.path}</b>
              </div>
            </div>
          ))}
          <div className="grid grid-cols-[60px_90px_100px_1fr_100px] gap-2 border-t border-slate-800/80 bg-[#faf6e8] px-3 py-2 font-bold">
            <div>Total</div>
            <div />
            <div>$450,000</div>
            <div />
            <div>$306,886</div>
          </div>
        </div>

        <div className="mt-3 flex gap-3">
          <Panel tone="gold" className="flex-1">
            <b>IL BrightStart · MER-521</b>
            <div className="mt-1 text-[11px] text-slate-600">
              $10K/parent/yr deductible → $20K joint · IL rate 4.95% → ≈ <b>$990 tax saving/yr</b>
            </div>
          </Panel>
          <Panel tone="blue" className="flex-1">
            <b>Compliance · 529-01</b>
            <div className="mt-1 text-[11px] text-slate-600">
              ✓ residency IL · ✓ in-state deduction applies · ✓ IRS contribution cap checked
            </div>
          </Panel>
        </div>
      </div>
    </Shell>
  );
}
