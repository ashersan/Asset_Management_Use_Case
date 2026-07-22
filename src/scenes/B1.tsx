import { Shell } from "../components/Shell";
import { Avatar, Button, Chip, Panel, SceneHeader, SkeletonLine, Timeline } from "../components/ui";

export default function B1() {
  return (
    <Shell sceneId="b1">
      <div className="rounded-xl border border-slate-200 bg-paper p-6 shadow-sm">
        <SceneHeader brand="MERIDIAN — Advisor Workbench" meta="Rebecca Martinez · RM-022 · Mon Jun 15, 9:47 AM PT" />

        <div className="mt-4 flex gap-5">
          <div className="flex w-[240px] shrink-0 flex-col gap-3">
            <Panel>
              <b>Today</b>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11px] text-slate-600">
                <li>10:30 · Rao review</li>
                <li>1:00 · Nguyen call</li>
              </ul>
            </Panel>
            <Panel>
              <b>Retention queue</b>
              <div className="mt-1">
                <Chip tone="hot">1 HIGH · SLA 5d</Chip>
              </div>
            </Panel>
          </div>

          <div className="flex-1">
            <h3 className="m-0 mb-2 font-display text-lg font-bold tracking-tight">Opportunities</h3>

            <Panel tone="hot">
              <div className="flex items-center gap-3">
                <Avatar initials="SC" />
                <div className="flex-1">
                  <div className="font-hand text-xl font-bold leading-none">Susan Chen</div>
                  <div className="text-[11px] text-slate-500">
                    MER-01822 · HNW · 58 · San Francisco · $2.0M AUM · 11y tenure
                  </div>
                </div>
                <Chip tone="hot">HIGH PRIORITY</Chip>
                <Chip tone="gold">◈ RETENTION RISK · HIGH</Chip>
              </div>

              <div className="mt-1.5 flex flex-wrap gap-1">
                <Chip tone="ai">Retirement 91% · 18–24mo window</Chip>
                <Chip>Response SLA · 5 business days</Chip>
              </div>

              <b className="mt-2.5 block text-[11px] uppercase tracking-wide text-slate-500">Signal timeline</b>
              <Timeline
                points={[
                  { label: "Feb '26 · cash ↑ $100K", pct: 8 },
                  { label: 'Mar · "step down" note', pct: 32 },
                  { label: "consult cadence ↓", pct: 52 },
                  { label: "age-63 milestone", pct: 72 },
                  { label: "Jun 14 · ⚠ fisherinvestments.com ×3", pct: 94, highlight: true },
                ]}
              />

              <Panel tone="gold" className="mt-3.5">
                <div className="flex items-center gap-2">
                  <div className="flex h-[18px] w-[18px] items-center justify-center rounded bg-gold-border text-[11px] font-bold text-white">
                    F
                  </div>
                  <b>Competitor signal · fisherinvestments.com</b>
                  <span className="ml-auto text-[11px] text-slate-500">
                    3 visits · 14 min avg · retirement-portfolio pages · matched-IP
                  </span>
                </div>
                <div className="mt-1 text-[11px] text-slate-500">redacted URL preview · Meridian marketing analytics</div>
              </Panel>

              <Panel className="mt-2">
                <b className="text-[11px]">AI case brief · 4 paragraphs</b>
                <SkeletonLine />
                <SkeletonLine />
                <SkeletonLine width="75%" />
                <div className="mt-1 text-[11px] text-slate-500">
                  covers: relationship state · competitive threat · 2019 widowhood context · recommended tone
                </div>
              </Panel>

              <div className="mt-2 flex gap-1.5">
                <Button variant="primary">Prepare for meeting →</Button>
                <Button variant="gold">Attach retention playbook</Button>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </Shell>
  );
}
