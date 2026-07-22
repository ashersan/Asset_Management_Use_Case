import { Shell } from "../components/Shell";
import { Avatar, Button, Chip, Panel, PhoneFrame } from "../components/ui";

export default function A5() {
  return (
    <Shell sceneId="a5">
      <PhoneFrame>
        <div className="text-center text-[11px] text-slate-400">MERIDIAN Advisor · 9:14 AM</div>

        <Panel tone="hot" className="mt-2">
          <div className="flex items-center gap-2">
            <Avatar initials="MT" />
            <div className="flex-1">
              <b>Michael Thompson</b>
              <div className="text-[11px] text-slate-500">Tax-loss harvest opportunity</div>
            </div>
            <span className="h-2.5 w-2.5 rounded-full bg-green-border" />
          </div>
        </Panel>

        <Panel className="mt-2">
          <b>NVDA drawdown · −12%</b>
          <svg viewBox="0 0 220 70" className="mt-1 h-[70px] w-full">
            <polyline
              points="0,20 40,22 80,24 120,28 160,50 200,55 220,58"
              fill="none"
              stroke="#c33"
              strokeWidth={1.5}
            />
            <polyline
              points="0,30 40,32 80,34 120,36 160,52 200,55 220,56"
              fill="none"
              stroke="#2456a8"
              strokeWidth={1.5}
              strokeDasharray="3,2"
            />
            <text x="4" y="10" fontSize="8" fill="#c33">
              NVDA px
            </text>
            <text x="120" y="18" fontSize="8" fill="#2456a8">
              Michael's position
            </text>
          </svg>
          <div className="text-[11px] text-slate-500">
            Residual NVDA 2.1% of book · unrealised gain $8K (was $21K pre-drop)
          </div>
        </Panel>

        <Panel tone="filled" className="mt-2">
          <b className="text-[11px]">AI recommends</b>
          <div className="text-[12px]">
            Trim MSFT at target · pair with NVDA loss harvest · projected tax offset ≈ <b>$1,300</b>
          </div>
          <div className="mt-1">
            <Chip>Reg BI · informational disclosure</Chip>
          </div>
        </Panel>

        <div className="mt-2 flex gap-1.5">
          <Button variant="primary" className="flex-1 text-center">
            Approve
          </Button>
          <Button variant="gold" className="flex-1 text-center">
            Forward
          </Button>
          <Button className="flex-1 text-center">Details</Button>
        </div>

        <Panel className="mt-2">
          <b className="text-[11px]">Draft client note</b>
          <div className="text-[11px] italic text-slate-600">
            "Michael — a quick tax-efficient adjustment we discussed in June. No action needed on your side."
          </div>
        </Panel>
      </PhoneFrame>
    </Shell>
  );
}
