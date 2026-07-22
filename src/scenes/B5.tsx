import { Shell } from "../components/Shell";
import { Avatar, Button, Kpi, Panel, PhoneFrame } from "../components/ui";

export default function B5() {
  return (
    <Shell sceneId="b5">
      <PhoneFrame>
        <div className="text-center text-[11px] text-slate-400">MERIDIAN Advisor · Oct 14 · 7:32 AM</div>

        <Panel tone="blue" className="mt-2">
          <b className="text-[11px]">MARKET EVENT</b>
          <div className="text-[13px]">
            <b>CPI hot · 10Y Treasury +22 bps</b>
          </div>
          <svg viewBox="0 0 240 40" className="mt-1 h-10 w-full">
            <polyline
              points="0,30 60,28 120,26 140,20 200,10 240,8"
              fill="none"
              stroke="#2456a8"
              strokeWidth={1.5}
            />
            <text x="4" y="10" fontSize="8" fill="#2456a8">
              10Y curve
            </text>
          </svg>
          <div className="text-[11px] text-slate-500">
            affected clients · <b>27</b> · income-heavy
          </div>
        </Panel>

        <Panel tone="hot" className="mt-2">
          <div className="flex items-center gap-2">
            <Avatar initials="SC" />
            <div className="flex-1">
              <b>Susan Chen</b>
              <div className="text-[11px] text-slate-500">Treasury ladder + muni exposure</div>
            </div>
          </div>
          <div className="mt-1.5 text-[11px] text-slate-500">
            Mark-to-market · <b className="text-hot-text">−1.4% · −$8,600</b>
          </div>
        </Panel>

        <Panel tone="filled" className="mt-2">
          <b className="text-[11px]">Re-ladder proposal</b>
          <div className="mt-1 flex gap-2">
            <Kpi label="Current 1-7Y" value="4.3%" />
            <Kpi label="Proposed 7-10Y" value="4.7%" tone="good" />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">not a sell rec · re-benchmark ladder</div>
        </Panel>

        <Panel className="mt-2">
          <b className="text-[11px]">Proactive outreach · 2 sentences</b>
          <div className="text-[11px] italic text-slate-600">
            "Susan — a quick note: CPI came in hot and rates moved. Your portfolio's small dip is expected and we're
            evaluating a ladder extension."
          </div>
          <div className="mt-1.5 flex gap-1.5">
            <Button>Edit</Button>
            <Button variant="primary">Send</Button>
          </div>
        </Panel>

        <div className="mt-2 flex gap-1.5">
          <Button variant="primary" className="flex-1 text-center">
            Approve analysis
          </Button>
          <Button className="flex-1 text-center">Delegate FI desk</Button>
        </div>
      </PhoneFrame>
    </Shell>
  );
}
