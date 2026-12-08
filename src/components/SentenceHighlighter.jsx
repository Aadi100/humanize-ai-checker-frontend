import { useState } from "react";

const MARKUP_STYLES = {
  high: "bg-rose-100/75 text-zinc-900 underline decoration-rose-500/70 decoration-2 underline-offset-4 hover:bg-rose-100",
  medium: "bg-amber-100/70 text-zinc-900 underline decoration-amber-500/70 decoration-2 underline-offset-4 hover:bg-amber-100",
  low: "bg-emerald-50/70 text-zinc-900 underline decoration-emerald-600/35 decoration-1 underline-offset-4 hover:bg-emerald-100/60",
};

const PILL_STYLES = {
  high: "bg-rose-50 text-rose-800 border-rose-200",
  medium: "bg-amber-50 text-amber-800 border-amber-200",
  low: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

const LABEL_NOTES = {
  high: "The detection model rates the passage around this sentence as likely AI-written.",
  medium: "Mixed signal: this passage could be edited AI text or very formulaic human writing.",
  low: "The detection model rates the passage around this sentence as likely human-written.",
};

export default function SentenceHighlighter({ sentences }) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (!sentences || sentences.length === 0) {
    return (
      <p className="text-sm text-zinc-500">No sentences analyzed yet.</p>
    );
  }

  const safeIdx = selectedIdx < sentences.length ? selectedIdx : 0;
  const activeSentence = sentences[safeIdx] || null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
        <span>Click any sentence to see its score.</span>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-500" /> High AI
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" /> Mixed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-600" /> Natural
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-stone-200 bg-[#FDFCF9] p-4 text-[15px] leading-[1.85]">
        {sentences.map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            title={`AI signal: ${item.ai_score}%`}
            className={`mr-1.5 inline cursor-pointer rounded-xs px-1 py-0.5 text-left transition-colors ${
              MARKUP_STYLES[item.label] || MARKUP_STYLES.low
            } ${safeIdx === idx ? "ring-1 ring-zinc-900" : ""}`}
          >
            {item.text}
          </button>
        ))}
      </div>

      {activeSentence && (
        <div className="rounded-lg border border-stone-200 bg-stone-50/70 p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-zinc-800">
              Sentence #{safeIdx + 1}
            </span>
            <span
              className={`rounded border px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums ${
                PILL_STYLES[activeSentence.label]
              }`}
            >
              {activeSentence.ai_score}% AI signal
            </span>
          </div>
          <p className="mt-1.5 text-zinc-600">
            {LABEL_NOTES[activeSentence.label] || LABEL_NOTES.low} Sentences are scored together with
            their neighbours, because one sentence on its own is too short for the model to judge.
          </p>
        </div>
      )}
    </div>
  );
}
