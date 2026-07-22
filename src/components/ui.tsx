import type { ReactNode } from "react";

export function Panel({
  children,
  tone = "default",
  className = "",
}: {
  children: ReactNode;
  tone?: "default" | "filled" | "hot" | "gold" | "green" | "blue";
  className?: string;
}) {
  const tones: Record<string, string> = {
    default: "bg-white border-slate-200",
    filled: "bg-[#faf6e8] border-[#e8dfc0]",
    hot: "bg-hot-bg border-hot-border/40",
    gold: "bg-gold-bg border-gold-border/40",
    green: "bg-green-bg border-green-border/40",
    blue: "bg-blue-bg border-blue-border/40",
  };
  return (
    <div className={`rounded-lg border p-3.5 ${tones[tone]} ${className}`}>
      {children}
    </div>
  );
}

export function Chip({
  children,
  tone = "default",
  className = "",
}: {
  children: ReactNode;
  tone?: "default" | "hot" | "gold" | "green" | "blue" | "ai";
  className?: string;
}) {
  const tones: Record<string, string> = {
    default: "bg-white border-slate-300 text-slate-700",
    hot: "bg-hot-bg border-hot-border/50 text-hot-text",
    gold: "bg-gold-bg border-gold-border/50 text-gold-text",
    green: "bg-green-bg border-green-border/50 text-green-text",
    blue: "bg-blue-bg border-blue-border/50 text-blue-text",
    ai: "bg-ai-bg border-ai-border/50 text-ai-text",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Avatar({
  initials,
  size = 32,
}: {
  initials: string;
  size?: number;
}) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full border-[1.5px] border-slate-800/80 bg-[#d4c9a8] font-bold text-slate-800"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </div>
  );
}

export function Button({
  children,
  variant = "default",
  className = "",
}: {
  children: ReactNode;
  variant?: "default" | "primary" | "gold" | "ghost";
  className?: string;
}) {
  const variants: Record<string, string> = {
    default:
      "bg-white border border-slate-300 text-slate-800 hover:bg-slate-50",
    primary: "bg-ink text-white hover:bg-slate-800",
    gold: "bg-gold-bg border border-gold-border/50 text-gold-text hover:brightness-95",
    ghost: "bg-transparent border border-slate-300 text-slate-600 hover:bg-slate-50",
  };
  return (
    <button
      type="button"
      className={`cursor-pointer rounded-md px-3 py-1.5 text-[12px] font-medium transition ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export function Kpi({ label, value, tone = "default" }: { label: string; value: string; tone?: "default" | "good" | "bad" }) {
  const toneClass =
    tone === "good" ? "text-green-text" : tone === "bad" ? "text-hot-text" : "text-ink";
  return (
    <div className="min-w-[76px] rounded-md border border-slate-300 bg-white px-2.5 py-1.5">
      <div className="font-sans text-[9px] font-medium uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div className={`font-display text-lg font-bold leading-tight ${toneClass}`}>{value}</div>
    </div>
  );
}

export type BarSegment = { label: string; pct: number; color: string; showLabel?: boolean };

export function StackedBar({ segments, height = 22 }: { segments: BarSegment[]; height?: number }) {
  return (
    <div
      className="flex overflow-hidden rounded border border-slate-800/80 bg-white"
      style={{ height }}
    >
      {segments.map((s, i) => (
        <div
          key={i}
          title={`${s.label} · ${s.pct}%`}
          className="flex items-center justify-center overflow-hidden whitespace-nowrap border-r border-slate-800/50 text-[9px] last:border-r-0"
          style={{ width: `${s.pct}%`, background: s.color }}
        >
          {s.showLabel !== false && s.pct >= 7 ? `${s.label} ${s.pct}%` : ""}
        </div>
      ))}
    </div>
  );
}

export function SliderRow({
  label,
  pct,
  displayValue,
  color = "#1a1a1a",
}: {
  label: string;
  pct: number;
  displayValue: string;
  color?: string;
}) {
  return (
    <div className="flex items-center gap-2 text-[11px]">
      <span className="w-[120px] shrink-0 text-slate-700">{label}</span>
      <div className="relative h-1 flex-1 rounded-full bg-slate-200">
        <div
          className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full"
          style={{ left: `${pct}%`, background: color }}
        />
      </div>
      <span className="w-10 shrink-0 text-right font-medium" style={{ color }}>
        {displayValue}
      </span>
    </div>
  );
}

export type TimelinePoint = { label: string; pct: number; highlight?: boolean };

export function Timeline({ points }: { points: TimelinePoint[] }) {
  return (
    <div className="relative mt-2 h-11 border-t border-dashed border-slate-300">
      {points.map((p, i) => (
        <div key={i} className="absolute top-0" style={{ left: `${p.pct}%` }}>
          <div
            className={`-mt-[5px] -ml-[5px] h-2.5 w-2.5 rounded-full ${
              p.highlight ? "bg-gold-border" : "bg-slate-800"
            }`}
          />
          <div className="mt-2 -translate-x-1/2 whitespace-nowrap text-[9px] text-slate-600">
            {p.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export function SceneHeader({ brand, meta }: { brand: string; meta: string }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-300 pb-2 text-[11px] text-slate-500">
      <span className="font-display text-sm font-bold tracking-wide text-accent">{brand}</span>
      <span>{meta}</span>
    </div>
  );
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-[300px] rounded-[32px] bg-ink p-2.5 shadow-lg">
      <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-slate-700" />
      <div className="min-h-[520px] rounded-[22px] bg-paper p-3.5">{children}</div>
    </div>
  );
}

export function SkeletonLine({ width = "100%" }: { width?: string }) {
  return (
    <div
      className="mt-1.5 h-3 rounded"
      style={{
        width,
        background:
          "repeating-linear-gradient(135deg,#eee,#eee 4px,#fff 4px,#fff 8px)",
        border: "1px dashed #ccc",
      }}
    />
  );
}
