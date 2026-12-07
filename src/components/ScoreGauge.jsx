export function getScoreTheme(score) {
  if (score >= 65) {
    return {
      bar: "bg-rose-600",
      text: "text-rose-700",
      badge: "bg-rose-50 text-rose-700 border-rose-200",
    };
  }
  if (score >= 38) {
    return {
      bar: "bg-amber-500",
      text: "text-amber-700",
      badge: "bg-amber-50 text-amber-800 border-amber-200",
    };
  }
  return {
    bar: "bg-emerald-600",
    text: "text-emerald-700",
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
  };
}

export default function ScoreGauge({ title, score, verdict, delta = null }) {
  const safeScore = Math.max(0, Math.min(100, Number(score) || 0));
  const theme = getScoreTheme(safeScore);

  return (
    <div className="rounded-lg border border-stone-200 bg-[#FDFCF9] p-3.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
          {title}
        </span>
        {delta !== null && (
          <span
            className={`font-mono text-xs font-semibold tabular-nums ${
              delta < 0
                ? "text-emerald-700"
                : delta > 0
                ? "text-rose-700"
                : "text-zinc-500"
            }`}
          >
            {delta > 0 ? `+${delta.toFixed(1)}` : delta.toFixed(1)} pts
          </span>
        )}
      </div>

      <div className="mt-2 flex items-baseline justify-between gap-3">
        <span className={`font-mono text-2xl font-semibold tabular-nums ${theme.text}`}>
          {Math.round(safeScore)}%
        </span>
        <span
          className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-medium ${theme.badge}`}
        >
          {verdict}
        </span>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${theme.bar}`}
          style={{ width: `${safeScore}%` }}
        />
      </div>
    </div>
  );
}
