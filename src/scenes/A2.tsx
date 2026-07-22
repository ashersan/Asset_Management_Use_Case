import { Shell } from "../components/Shell";
import { Avatar, Button, Chip, Panel, SceneHeader, SkeletonLine } from "../components/ui";

export default function A2() {
  return (
    <Shell sceneId="a2">
      <div className="rounded-xl border border-slate-200 bg-paper p-6 shadow-sm">
        <SceneHeader
          brand="MERIDIAN — Meeting Prep · Michael Thompson"
          meta="Wed Jun 17 · 10:00 AM · Inheritance initial"
        />

        <div className="mt-4 flex gap-5">
          <div className="flex flex-1 flex-col gap-3">
            <Panel tone="filled" className="flex items-center gap-3">
              <Avatar initials="MT" size={44} />
              <div className="flex-1">
                <b className="font-hand text-2xl">Michael Thompson · 42 · Chicago IL</b>
                <div className="text-[11px] text-slate-500">
                  Inheritance ≈ $3.0M · 3 children (Emma 15, Jacob 12, Olivia 8) · IL resident
                </div>
              </div>
              <div className="text-[11px] text-slate-500">Meridian tenure 4y · RM David Sullivan</div>
            </Panel>

            <Panel>
              <div className="flex justify-between">
                <b>1 · Client Situation</b>
                <Chip tone="ai">AI · Meeting Prep</Chip>
              </div>
              <SkeletonLine />
              <SkeletonLine />
              <SkeletonLine width="70%" />
            </Panel>

            <Panel>
              <div className="flex justify-between">
                <b>2 · Decision Options</b>
                <Chip tone="ai">AI · Cross-Sell</Chip>
              </div>
              <div className="mt-2 flex gap-2">
                <Panel className="flex-1">
                  <b>Conservative</b>
                  <div className="text-[11px] text-slate-500">blended 4.8%</div>
                  <div className="text-[11px] text-slate-500">5y AUM $3.35M</div>
                  <div className="text-[11px] text-slate-500">concentration 10%</div>
                </Panel>
                <Panel tone="gold" className="flex-1">
                  <b>Balanced ★</b>
                  <div className="text-[11px] text-slate-500">blended 5.6%</div>
                  <div className="text-[11px] text-slate-500">5y AUM $3.58M</div>
                  <div className="text-[11px] text-slate-500">concentration 13%</div>
                </Panel>
                <Panel className="flex-1">
                  <b>Growth</b>
                  <div className="text-[11px] text-slate-500">blended 6.8%</div>
                  <div className="text-[11px] text-slate-500">5y AUM $3.82M</div>
                  <div className="text-[11px] text-slate-500">concentration 19%</div>
                </Panel>
              </div>
              <div className="mt-1.5 text-[11px] text-slate-500">↳ drag a mix to scratchpad</div>
            </Panel>

            <Panel>
              <div className="flex justify-between">
                <b>3 · Conversation Flow</b>
                <Chip tone="ai">AI · Research</Chip>
              </div>
              <div className="mt-1 text-[12px]">
                <b>Opening:</b> <i>"Michael, first — how are you and Sarah holding up?"</i>{" "}
                <button className="rounded border border-slate-300 px-1 text-[9px] text-slate-500">edit</button>
              </div>
              <div className="mt-1.5 text-[12px]">
                <b>Ask:</b>
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  <li>How is the estate work progressing?</li>
                  <li>Any near-term uses for the cash?</li>
                  <li>How do you want to talk to Sarah about this?</li>
                </ul>
              </div>
              <div className="mt-1.5 text-[12px]">
                <b>Be ready for:</b> <Chip>"leave it in cash"</Chip> <Chip>"don't want to rebalance tech"</Chip>
              </div>
            </Panel>

            <Panel tone="blue">
              <div className="flex justify-between">
                <b>4 · Compliance guardrail</b>
                <Chip>Reg BI · fiduciary</Chip>
              </div>
              <div className="mt-1 flex flex-wrap gap-1">
                <Chip>RBI-01 Care</Chip>
                <Chip>RBI-02 Disclosure</Chip>
                <Chip>CONC-01 Concentration</Chip>
              </div>
              <div className="mt-1.5 text-[11px] text-slate-500">
                Disclosure PDFs auto-attached · risk profile refresh required before execute
              </div>
            </Panel>
          </div>

          {/* Right rail */}
          <div className="flex w-[220px] shrink-0 flex-col gap-2.5">
            <Panel>
              <b className="text-[11px]">Scratchpad</b>
              <SkeletonLine width="100%" />
              <div className="mt-1 text-[11px] text-slate-500">Balanced dragged →</div>
            </Panel>
            <Panel>
              <b className="text-[11px]">Edits</b>
              <ul className="mt-1 list-disc pl-4 text-[11px] text-slate-500">
                <li>opening line edited</li>
              </ul>
            </Panel>
            <Panel>
              <b className="text-[11px]">Tokens used</b>
              <div className="mt-1 h-3 overflow-hidden rounded-full border border-slate-300 bg-white">
                <div className="h-full w-[35%] bg-blue-200" />
              </div>
              <div className="mt-1 text-[11px] text-slate-500">illustrative</div>
            </Panel>
            <Button variant="primary" className="text-center">
              Save &amp; bring to meeting
            </Button>
          </div>
        </div>
      </div>
    </Shell>
  );
}
