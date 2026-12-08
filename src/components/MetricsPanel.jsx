// Descriptive statistics about the text. They don't feed the AI score, which comes from the
// detection model alone.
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
      label: "Passages Scored",
      value: `${metrics.passages_scored}`,
      hint: "Model passes over the text",
    },
  ];

  return (
    <div
      className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-stone-200 bg-stone-200 sm:grid-cols-4"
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
