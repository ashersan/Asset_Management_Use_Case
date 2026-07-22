import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { scenes, sceneById } from "../data/scenes";

export function Shell({ sceneId, children }: { sceneId: string; children: ReactNode }) {
  const scene = sceneById(sceneId);
  const idx = scenes.findIndex((s) => s.id === sceneId);
  const prev = idx > 0 ? scenes[idx - 1] : undefined;
  const next = idx < scenes.length - 1 ? scenes[idx + 1] : undefined;

  return (
    <div className="min-h-screen bg-canvas pb-16">
      <header className="sticky top-0 z-10 border-b border-slate-300 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1100px] items-center gap-4 px-6 py-3">
          <Link to="/" className="font-display text-sm font-bold tracking-wide text-accent">
            MERIDIAN
          </Link>
          <span className="text-slate-300">/</span>
          <span className="rounded bg-ink px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
            {scene.code}
          </span>
          <span className="text-sm font-medium text-slate-700">{scene.title}</span>
          <span className="ml-auto flex items-center gap-2 text-[11px] text-slate-500">
            Track {scene.track} · {scene.client}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1100px] px-6 py-8">{children}</main>

      <footer className="mx-auto flex max-w-[1100px] items-center justify-between px-6 pt-4">
        {prev ? (
          <Link
            to={prev.path}
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[12px] font-medium text-slate-700 hover:bg-slate-50"
          >
            ← {prev.code} {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to={next.path}
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[12px] font-medium text-slate-700 hover:bg-slate-50"
          >
            {next.code} {next.title} →
          </Link>
        ) : (
          <Link
            to="/"
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[12px] font-medium text-slate-700 hover:bg-slate-50"
          >
            ↩ Back to overview
          </Link>
        )}
      </footer>
    </div>
  );
}
