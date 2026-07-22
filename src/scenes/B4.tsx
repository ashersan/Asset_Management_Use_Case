import { Shell } from "../components/Shell";
import { Chip, Panel, SceneHeader, SkeletonLine } from "../components/ui";

export default function B4() {
  return (
    <Shell sceneId="b4">
      <div className="mx-auto max-w-[900px] rounded-xl border border-slate-200 bg-paper p-6 shadow-sm">
        <SceneHeader brand="MERIDIAN · Meeting wrap" meta="Chen · ended 11:45 AM" />

        <Panel tone="green" className="mt-4 flex items-center justify-between">
          <div>
            <b>🛡 Retention flag · HIGH → MEDIUM</b>
            <div className="text-[11px] text-slate-600">
              CRM lifecycle re-scored on meeting outcome · <b>SLA met day 4</b> · playbook steps 1-3 executed
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Chip tone="hot" className="line-through">
              HIGH
            </Chip>
            <span className="font-hand text-xl text-slate-500">→</span>
            <Chip tone="green">MEDIUM</Chip>
          </div>
        </Panel>

        <div className="mt-4 flex gap-5">
          <div className="flex-[1.2]">
            <Panel>
              <div className="flex justify-between">
                <b>MoM · Chen retirement session</b>
                <Chip tone="ai">AI draft</Chip>
              </div>
              <SkeletonLine />
              <SkeletonLine />
              <SkeletonLine width="75%" />
              <SkeletonLine />
              <SkeletonLine width="50%" />
            </Panel>
            <Panel className="mt-2">
              <b className="text-[11px]">Retention playbook · audit trail</b>
              <ul className="mt-1 space-y-1 pl-4 text-[11px] text-slate-600">
                <li>✓ Step 1 · flag received day 0</li>
                <li>✓ Step 2 · meeting booked day 1</li>
                <li>✓ Step 3 · rebalance proposed &amp; accepted day 4</li>
                <li>◯ Step 4 · 30-day follow-up scheduled</li>
              </ul>
            </Panel>
          </div>

          <div className="flex flex-1 flex-col gap-2">
            <b className="text-[11px] uppercase tracking-wide text-slate-500">Tasks · 7 proposed</b>
            <Panel>
              <b>1 · Phased reallocation · 4 weeks</b>
            </Panel>
            <Panel tone="gold">
              <b>2 · AAPL Tranche 1 sale</b>
              <div className="text-[11px] text-slate-600">
                📅 October · <b>market-timing hint</b> attached
              </div>
            </Panel>
            <Panel>
              <b>3 · Open Meridian DAF</b>
            </Panel>
            <Panel>
              <b>4 · Refresh risk profile</b>
            </Panel>
            <Panel>
              <b>5 · Reg BI disclosure pack</b>
              <div className="mt-1 flex gap-1">
                <Chip>RBI-01</Chip>
                <Chip>TAX-01</Chip>
              </div>
            </Panel>
            <Panel>
              <b>6 · 30-day follow-up</b>
            </Panel>
            <Panel>
              <b>7 · Log retention · SLA met</b>
            </Panel>
          </div>
        </div>
      </div>
    </Shell>
  );
}
