import { Shell } from "../components/Shell";
import { Button, Chip, Panel, SceneHeader, SkeletonLine } from "../components/ui";

export default function A4() {
  return (
    <Shell sceneId="a4">
      <div className="mx-auto max-w-[900px] rounded-xl border border-slate-200 bg-paper p-6 shadow-sm">
        <SceneHeader brand="MERIDIAN · Meeting wrap" meta="Thompson · ended 11:02 AM" />

        <div className="mt-4 flex gap-5">
          <div className="flex-[1.3]">
            <Panel>
              <div className="flex justify-between">
                <b>Minutes of meeting</b>
                <Chip tone="ai">AI · draft · editable</Chip>
              </div>
              <SkeletonLine />
              <SkeletonLine />
              <SkeletonLine />
              <SkeletonLine width="80%" />
              <SkeletonLine />
              <SkeletonLine width="60%" />
              <div className="mt-1.5 text-[11px] text-slate-500">250w · Meridian house style · present tense</div>
              <div className="mt-2 flex gap-2">
                <Button variant="primary">Save note</Button>
                <Button>Send to Michael</Button>
              </div>
            </Panel>
          </div>

          <div className="flex flex-1 flex-col gap-2">
            <b className="text-[11px] uppercase tracking-wide text-slate-500">Tasks · 6 proposed</b>
            <Panel>
              <b>1 · Refresh risk profile</b>
              <div className="text-[11px] text-slate-500">
                Owner David · due Jun 22 · <Chip>RBI-01</Chip>
              </div>
            </Panel>
            <Panel>
              <b>2 · Open 3× 529 plans</b>
              <div className="text-[11px] text-slate-500">
                Owner Ops · due Jun 24 · <Chip>529-01</Chip>
              </div>
            </Panel>
            <Panel>
              <b>3 · Execute deployment</b>
              <div className="text-[11px] text-slate-500">
                Owner David · due Jun 26 · <Chip>RBI-02</Chip>
              </div>
            </Panel>
            <Panel>
              <b>4 · Reg BI disclosure pack</b>
              <div className="text-[11px] text-hot-text">Owner Compliance · due Jun 20 ✎ edited</div>
            </Panel>
            <Panel>
              <b>5 · KYC refresh</b>
              <div className="text-[11px] text-slate-500">
                Owner Ops · due Jun 30 · <Chip>KYC-01</Chip>
              </div>
            </Panel>
            <Panel>
              <b>6 · 90-day check-in</b>
              <div className="text-[11px] text-slate-500">Owner David · due Sep 15</div>
            </Panel>
            <Button variant="primary" className="text-center">
              Confirm all
            </Button>
          </div>
        </div>

        <Panel tone="gold" className="mt-4 flex items-center justify-between">
          <div>
            <b>◈ Segment reclassification</b>
            <br />
            <span className="text-[11px] text-slate-600">
              Michael Thompson · <b>Affluent → HNW-Transitioning</b> · unlocks private-markets shelf · review cadence
              semi-annual → quarterly
            </span>
          </div>
          <div className="text-right text-[11px] text-slate-500">
            pending supervisor review
            <br />
            ETA 24h
          </div>
        </Panel>
      </div>
    </Shell>
  );
}
