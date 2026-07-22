import { Shell } from "../components/Shell";
import { Avatar, Button, Chip, Panel, SceneHeader, Timeline } from "../components/ui";

export default function A1() {
  return (
    <Shell sceneId="a1">
      <div className="rounded-xl border border-slate-200 bg-paper p-6 shadow-sm">
        <SceneHeader brand="MERIDIAN — Advisor Workbench" meta="David Sullivan · RM-014 · Mon Jun 15, 8:12 AM CT" />

        <div className="mt-4 flex gap-5">
          {/* Day planner */}
          <div className="flex w-[260px] shrink-0 flex-col gap-3">
            <Panel>
              <b>Today</b>
              <div className="text-[10px] text-slate-500">Mon Jun 15, 2026</div>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11px] text-slate-600">
                <li>9:30 · Anderson family review</li>
                <li>11:00 · Kwon rollover call</li>
                <li>2:00 · Rossi prospecting</li>
              </ul>
            </Panel>
            <Panel>
              <b>My book</b>
              <div className="text-[11px] text-slate-500">42 clients · $187M AUM</div>
            </Panel>
            <Panel>
              <b>Filters</b>
              <div className="mt-1.5 flex flex-wrap gap-1">
                <Chip>All</Chip>
                <Chip tone="hot">HIGH</Chip>
                <Chip>Retention</Chip>
                <Chip>Life event</Chip>
              </div>
            </Panel>
          </div>

          {/* Opportunity feed */}
          <div className="flex flex-1 flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <h3 className="m-0 font-display text-lg font-bold tracking-tight">Opportunities · ranked by AI</h3>
              <span className="text-[11px] text-slate-500">3 new · sorted by priority</span>
            </div>

            <Panel tone="hot">
              <div className="flex items-center gap-3">
                <Avatar initials="MT" />
                <div className="flex-1">
                  <div className="font-hand text-xl font-bold leading-none">Michael Thompson</div>
                  <div className="text-[11px] text-slate-500">Client MER-04421 · Affluent · Chicago IL · age 42</div>
                </div>
                <Chip tone="hot">HIGH PRIORITY</Chip>
                <Chip tone="gold">◈ INHERITANCE DETECTED</Chip>
              </div>

              <div className="mt-2 flex flex-wrap gap-1">
                <Chip>public records</Chip>
                <Chip>court filings</Chip>
                <Chip>CRM history</Chip>
                <Chip tone="ai">confidence 100%</Chip>
              </div>

              <Panel className="mt-2">
                <b>AI summary</b>
                <div className="mt-1 text-[12px] leading-relaxed text-slate-700">
                  Father John H. Thompson passed May 22, 2026 per Chicago Tribune obituary. Cook County probate case
                  2026P004488 names Michael as co-executor. Prior CRM note (May 2025) flagged father unwell. Estimated
                  inheritance ≈ $3.0M ($2.0M cash · $600K brokerage · $400K real estate share).
                </div>
              </Panel>

              <b className="mt-3 block text-[11px] uppercase tracking-wide text-slate-500">Signal timeline</b>
              <Timeline
                points={[
                  { label: "May '25 · father unwell note", pct: 5 },
                  { label: "Jun 2 · obituary", pct: 60, highlight: true },
                  { label: "Jun 5 · probate filing", pct: 78, highlight: true },
                  { label: "today", pct: 96 },
                ]}
              />

              <div className="mt-4 flex gap-2">
                <Panel className="flex-1">
                  <b className="text-[11px]">Draft outreach A · compassionate</b>
                  <div className="mt-1 text-[11px] italic text-slate-600">
                    "Michael — thinking of you and Sarah this month. When you're ready, I'd like to sit down…"
                  </div>
                </Panel>
                <Panel className="flex-1">
                  <b className="text-[11px]">Draft outreach B · practical</b>
                  <div className="mt-1 text-[11px] italic text-slate-600">
                    "Michael — a few things I'd like to walk through when the estate work quiets down…"
                  </div>
                </Panel>
              </div>

              <div className="mt-2.5 flex gap-1.5">
                <Button variant="primary">Prepare for meeting →</Button>
                <Button>Copy draft A</Button>
                <Button>Edit</Button>
                <Button>Defer</Button>
              </div>
            </Panel>

            <Panel>
              <div className="flex items-center gap-3">
                <Avatar initials="LP" />
                <div className="flex-1">
                  <b>Linda Patel</b> <span className="text-[11px] text-slate-500">· rollover uplift signal</span>
                </div>
                <Chip>MED</Chip>
              </div>
            </Panel>
            <Panel>
              <div className="flex items-center gap-3">
                <Avatar initials="GR" />
                <div className="flex-1">
                  <b>Gary Reyes</b> <span className="text-[11px] text-slate-500">· concentration alert 8 mo</span>
                </div>
                <Chip>MED</Chip>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </Shell>
  );
}
