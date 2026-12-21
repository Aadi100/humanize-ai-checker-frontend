// Turns the server's progress events (see backend/app/streaming.py) into what the loader shows.
// Pure functions, no React, so they can be tested on their own.
//
// Events from /api/check/stream:    analyzing · scoring {done,total}
// Events from /api/humanize/stream: writing {total} · original_scored {score} ·
//   writing_more {total} · candidate_written {done,total} · candidate_failed · candidate_scored {done,total,score} ·
//   picked {voice,score,tried,total,skipped} · analyzing_winner · refining {round,of,score} ·
//   refined {round,score,kept} · preview {text,score,voice} (best version found so far)

export function initialProgress(kind, now = Date.now()) {
  return {
    kind, // "check" | "humanize"
    startedAt: now,
    // check
    scoring: null, // {done, total} texts the model has scored
    // humanize
    total: 3,
    written: 0,
    failed: 0,
    scored: 0,
    originalScore: null,
    bestScore: null,
    picked: null, // {voice, score, tried, skipped}
    preview: null, // {text, score}: the best version so far, shown while the rest still runs
    finalizing: false,
    refine: null, // {round, of, score, active, kept, result}
  };
}

export function reduceProgress(state, event) {
  if (!state) return state;
  switch (event.stage) {
    case "scoring":
      return { ...state, scoring: { done: event.done, total: event.total } };
    case "writing":
      return { ...state, total: event.total };
    case "writing_more": // none of the first versions was clearly human: a second batch is written
      return { ...state, total: event.total };
    case "preview":
      return { ...state, preview: { text: event.text, score: event.score } };
    case "original_scored":
      return { ...state, originalScore: event.score };
    case "candidate_written":
      return { ...state, written: event.done, total: event.total };
    case "candidate_failed":
      return { ...state, failed: state.failed + 1 };
    case "candidate_scored":
      return {
        ...state,
        scored: event.done,
        bestScore: state.bestScore === null ? event.score : Math.min(state.bestScore, event.score),
      };
    case "picked":
      return {
        ...state,
        picked: { voice: event.voice, score: event.score, tried: event.tried, skipped: event.skipped || 0 },
      };
    case "analyzing_winner":
      return { ...state, finalizing: true };
    case "refining":
      return { ...state, refine: { round: event.round, of: event.of, score: event.score, active: true } };
    case "refined":
      return {
        ...state,
        refine: { ...(state.refine || { of: event.round }), round: event.round, active: false, kept: event.kept, result: event.score },
      };
    default:
      return state; // "analyzing" and anything newer than this page
  }
}

const pct = (n) => `${Math.round(n)}%`;

/** What to show now: a headline, a 0-100 bar value (or null when it can't be known), and steps. */
export function describeProgress(state) {
  if (state.kind === "check") {
    const s = state.scoring;
    if (s && s.total > 0) {
      return {
        headline: `Analyzing passage ${Math.min(s.done + 1, s.total)} of ${s.total}…`,
        percent: Math.round((s.done / s.total) * 100),
        steps: [],
      };
    }
    return { headline: "Preparing your text…", percent: null, steps: [] };
  }

  const { total, written, scored, picked, refine, originalScore, bestScore, failed } = state;

  let headline;
  if (refine?.active) headline = `Polishing flagged passages (round ${refine.round} of ${refine.of})…`;
  else if (picked || state.finalizing) headline = "Preparing your result…";
  else if (total > 3 && written <= 3) headline = `No version was clearly human yet, writing ${total - 3} more…`;
  else if (scored > 0) headline = `Comparing versions (${scored} of ${total} scored)…`;
  else if (written > 0) headline = `Writing versions (${written} of ${total} ready)…`;
  else headline = `Writing ${total} versions in different voices…`;

  const steps = [
    {
      id: "original",
      label: "Scoring your original text",
      status: originalScore !== null ? "done" : "active",
      detail: originalScore !== null ? `${pct(originalScore)} AI` : "",
    },
    {
      id: "writing",
      label: `Writing ${total} versions in different voices`,
      status: picked || written >= total ? "done" : "active",
      detail: `${written} of ${total} ready${failed ? ` · ${failed} failed` : ""}`,
    },
    {
      id: "scoring",
      label: "Scoring each version with the detector",
      status: picked ? "done" : written > 0 ? "active" : "pending",
      detail: picked
        ? picked.skipped > 0
          ? `One version scored ${pct(picked.score)} AI, so the other ${picked.skipped} weren't needed`
          : `Best version: ${pct(picked.score)} AI`
        : scored > 0
          ? `${scored} of ${total} scored · best so far ${pct(bestScore)}`
          : "",
    },
    {
      id: "finalizing",
      label: "Building the sentence-by-sentence view",
      status: refine ? "done" : state.finalizing ? "active" : "pending",
      detail: "",
    },
  ];

  if (refine) {
    steps.push({
      id: "refining",
      label: `Polishing flagged passages (round ${refine.round} of ${refine.of})`,
      status: refine.active ? "active" : "done",
      detail: refine.active
        ? `Now at ${pct(refine.score)} AI`
        : refine.kept
          ? `Improved to ${pct(refine.result)} AI`
          : "No better than before, kept the previous version",
    });
  }

  return { headline, percent: null, steps };
}
