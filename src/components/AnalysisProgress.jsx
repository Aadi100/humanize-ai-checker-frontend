import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { describeProgress } from "../progress";

function useElapsedSeconds(startedAt) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  return Math.max(0, Math.floor((now - startedAt) / 1000));
}

function StepIcon({ status }) {
  if (status === "done") {
    return (
      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
        <Check className="h-2.5 w-2.5" strokeWidth={3} />
      </span>
    );
  }
  if (status === "active") {
    return <Loader2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-700 motion-safe:animate-spin" aria-hidden="true" />;
  }
  return <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full border border-stone-300" aria-hidden="true" />;
}

/** Live status of a running check or rewrite: what the server is doing right now, step by step. */
export default function AnalysisProgress({ state }) {
  const seconds = useElapsedSeconds(state.startedAt);
  const { headline, percent, steps } = describeProgress(state);

  return (
    <div className="rounded-lg border border-stone-200 bg-[#FDFCF9] p-4">
      <div className="flex items-start justify-between gap-3">
        <p role="status" aria-live="polite" className="text-sm font-medium text-zinc-800">
          {headline}
        </p>
        <span aria-hidden="true" className="shrink-0 font-mono text-xs tabular-nums text-zinc-500">
          {seconds}s
        </span>
      </div>

      {state.kind === "check" && (
        <div className="mt-3">
          <div
            className="h-1.5 overflow-hidden rounded-full bg-stone-200"
            role="progressbar"
            aria-label="Analysis progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent ?? undefined}
          >
            <div
              className={`h-full rounded-full bg-zinc-800 transition-[width] duration-300 ${
                percent === null ? "w-1/3 motion-safe:animate-pulse" : ""
              }`}
              style={percent === null ? undefined : { width: `${Math.max(percent, 4)}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-zinc-500">
            The detection model reads your text passage by passage. Longer texts take longer.
          </p>
        </div>
      )}

      {steps.length > 0 && (
        <ol className="mt-3 space-y-2.5">
          {steps.map((step) => (
            <li key={step.id} className="flex items-start gap-2.5">
              <StepIcon status={step.status} />
              <div className="min-w-0">
                <p className={`text-xs ${step.status === "pending" ? "text-zinc-400" : "text-zinc-800"}`}>
                  {step.label}
                </p>
                {step.detail && <p className="mt-0.5 text-[11px] text-zinc-500">{step.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      )}

      {state.preview && (
        <div className="mt-4 border-t border-stone-200 pt-3">
          <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            Best version so far · {Math.round(state.preview.score)}% AI · still improving
          </p>
          <p className="mt-2 max-h-52 overflow-y-auto whitespace-pre-wrap rounded-md border border-stone-200 bg-white p-3 text-[13px] leading-relaxed text-zinc-700">
            {state.preview.text}
          </p>
        </div>
      )}
    </div>
  );
}
