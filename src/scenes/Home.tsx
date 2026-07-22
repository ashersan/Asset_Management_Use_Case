import { Link } from "react-router-dom";
import { scenes } from "../data/scenes";

const tracks = [
  {
    id: "A" as const,
    title: "Track A · Inheritance",
    client: "Michael Thompson",
    blurb:
      "An affluent 42-year-old Chicago client inherits ≈$3.0M. Meridian's AI surfaces the probate signal, preps the advisor for the meeting, plans deployment and 529 funding, then wraps the meeting and reclassifies the segment.",
  },
  {
    id: "B" as const,
    title: "Track B · Retention",
    client: "Susan Chen",
    blurb:
      "An HNW 58-year-old San Francisco client nears retirement while browsing a competitor. Meridian flags the retention risk, preps an income-focused meeting, reallocates around a legacy AAPL position, and closes the loop.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-canvas">
      <header className="border-b border-slate-300 bg-paper">
        <div className="mx-auto max-w-[1100px] px-6 py-10">
          <div className="font-display text-sm font-bold tracking-wide text-accent">MERIDIAN</div>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">Advisor Workbench — wireframes</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            AI-assisted relationship-management prototype, built from the Meridian Wireframes design doc. Ten scenes
            across two client journeys — click through each track in order, or jump to any scene.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-[1100px] px-6 py-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {tracks.map((track) => (
            <div key={track.id} className="rounded-xl border border-slate-200 bg-paper p-5 shadow-sm">
              <div className="font-display text-lg font-bold">{track.title}</div>
              <div className="text-[12px] font-medium text-slate-500">{track.client}</div>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{track.blurb}</p>
              <ol className="mt-4 space-y-1.5">
                {scenes
                  .filter((s) => s.track === track.id)
                  .map((s) => (
                    <li key={s.id}>
                      <Link
                        to={s.path}
                        className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-slate-700 hover:bg-slate-50"
                      >
                        <span className="rounded bg-ink px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                          {s.code}
                        </span>
                        {s.title}
                      </Link>
                    </li>
                  ))}
              </ol>
              <Link
                to={scenes.find((s) => s.track === track.id)!.path}
                className="mt-4 inline-block rounded-md bg-ink px-3 py-1.5 text-[12px] font-medium text-white hover:bg-slate-800"
              >
                Start Track {track.id} →
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
