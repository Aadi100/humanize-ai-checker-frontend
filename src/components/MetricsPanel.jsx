export default function MetricsPanel({ metrics }) {
  if (!metrics) return null;

  const cells = [
    {
      label: "Burstiness",
      value: `${metrics.burstiness}%`,
      hint: "Sentence variation",
    },
    {
      label: "Avg Length",
      value: `${metrics.avg_sentence_length}w`,
      hint: `${metrics.sentence_count} sent · ${metrics.word_count} words`,
    },
    {
      label: "Lexical Variety",
      value: `${metrics.vocabulary_richness}%`,
      hint: "Unique vocabulary",
    },
    {
      label: "AI Clichés",
      value: `${metrics.cliche_count}`,
      hint:
        metrics.matched_cliches.length > 0
          ? metrics.matched_cliches.slice(0, 3).join(", ")
          : "None detected",
    },
  ];

  if (metrics.ml_ai_probability !== null && metrics.ml_ai_probability !== undefined) {
    cells.push({
      label: "Deep Scan",
      value: `${metrics.ml_ai_probability}%`,
      hint: "Neural probability",
    });
  }

  return (
    <div
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-stone-200 bg-stone-200 ${
        cells.length === 5 ? "sm:grid-cols-5" : "sm:grid-cols-4"
      }`}
    >
      {cells.map((cell) => (
        <div key={cell.label} className="min-w-0 bg-[#FDFCF9] p-3 last:odd:col-span-2 sm:last:odd:col-span-1">
          <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            {cell.label}
          </p>
          <p className="mt-1 font-mono text-base font-semibold tabular-nums text-zinc-900">
            {cell.value}
          </p>
          <p className="mt-0.5 truncate text-[11px] text-zinc-500" title={cell.hint}>
            {cell.hint}
          </p>
        </div>
      ))}
    </div>
  );
}
