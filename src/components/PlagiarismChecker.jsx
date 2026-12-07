import { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ExternalLink,
  FileText,
  Globe,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { checkPlagiarism } from "../api/client";
import { CHIP_BTN, ICON_BTN, PRIMARY_BTN, SEG_BTN, revealOnSmallScreens } from "../ui";

const MAX_CHARS = 15000;
const MAX_REFERENCE_CHARS = 100000;
const MAX_REFERENCES = 3;
const ACCEPTED_FILES = ".txt,.md,.markdown,text/plain,text/markdown";

const SAMPLE_ESSAY = `Photosynthesis is the process through which green plants use sunlight to make food from carbon dioxide and water. Plants are basically solar panels with leaves, which I find kind of amazing.

Typically it involves the green pigment chlorophyll and produces oxygen as a by-product. The light-dependent reactions happen inside the thylakoid membranes. When I grew tomatoes last summer, the plants in the shady corner barely grew at all.`;

const SAMPLE_REFERENCE = `Photosynthesis is the process by which green plants and certain other organisms use sunlight to synthesize foods from carbon dioxide and water. Photosynthesis in plants generally involves the green pigment chlorophyll and generates oxygen as a by-product. The light-dependent reactions take place in the thylakoid membranes of the chloroplast.`;

// Full class strings so Tailwind can see them at build time.
const SOURCE_PALETTE = [
  {
    dot: "bg-sky-500",
    exact: "bg-sky-200/80 decoration-sky-600",
    near: "bg-sky-100/80 decoration-sky-400",
    partial: "decoration-sky-500",
  },
  {
    dot: "bg-violet-500",
    exact: "bg-violet-200/80 decoration-violet-600",
    near: "bg-violet-100/80 decoration-violet-400",
    partial: "decoration-violet-500",
  },
  {
    dot: "bg-orange-500",
    exact: "bg-orange-200/80 decoration-orange-600",
    near: "bg-orange-100/80 decoration-orange-400",
    partial: "decoration-orange-500",
  },
  {
    dot: "bg-teal-500",
    exact: "bg-teal-200/80 decoration-teal-600",
    near: "bg-teal-100/80 decoration-teal-400",
    partial: "decoration-teal-500",
  },
  {
    dot: "bg-fuchsia-500",
    exact: "bg-fuchsia-200/80 decoration-fuchsia-600",
    near: "bg-fuchsia-100/80 decoration-fuchsia-400",
    partial: "decoration-fuchsia-500",
  },
  {
    dot: "bg-lime-600",
    exact: "bg-lime-200/80 decoration-lime-700",
    near: "bg-lime-100/80 decoration-lime-500",
    partial: "decoration-lime-600",
  },
];

const MATCH_LABELS = {
  exact: "Exact match",
  near: "Near-exact match",
  partial: "Partial overlap",
  none: "No match found",
};

let referenceSeq = 0;
function newReference(name = "", text = "") {
  referenceSeq += 1;
  return { key: referenceSeq, name, text };
}

function isSafeUrl(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url);
}

function similarityTheme(percent) {
  if (percent >= 40) {
    return { text: "text-rose-700", bar: "bg-rose-600", badge: "bg-rose-50 text-rose-700 border-rose-200" };
  }
  if (percent >= 15) {
    return { text: "text-amber-700", bar: "bg-amber-500", badge: "bg-amber-50 text-amber-800 border-amber-200" };
  }
  return { text: "text-emerald-700", bar: "bg-emerald-600", badge: "bg-emerald-50 text-emerald-800 border-emerald-200" };
}

function SourceLink({ source, className = "" }) {
  if (source?.type === "web" && isSafeUrl(source.url)) {
    return (
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className={`inline-flex min-w-0 items-center gap-1 text-zinc-800 underline decoration-stone-300 underline-offset-2 hover:decoration-zinc-700 ${className}`}
        title={source.url}
      >
        <span className="truncate">{source.name}</span>
        <ExternalLink className="h-3 w-3 shrink-0 text-zinc-400" />
      </a>
    );
  }
  return (
    <span className={`inline-flex min-w-0 items-center gap-1 text-zinc-800 ${className}`}>
      <FileText className="h-3 w-3 shrink-0 text-zinc-400" />
      <span className="truncate">{source?.name || "Reference"}</span>
    </span>
  );
}

function MatchHighlighter({ result, sourceStyles, sourcesById, selectedIdx, onSelect }) {
  const paragraphs = useMemo(() => {
    const groups = [];
    for (const sentence of result.sentences) {
      if (!groups[sentence.paragraph]) groups[sentence.paragraph] = [];
      groups[sentence.paragraph].push(sentence);
    }
    return groups.filter(Boolean);
  }, [result]);

  const active = result.sentences[selectedIdx] || null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
        <span>Click a highlighted sentence to see where it matches.</span>
        <div className="flex items-center gap-3">
          <span className="rounded-xs bg-stone-300/80 px-1.5 underline decoration-zinc-700 decoration-2 underline-offset-2">
            Exact
          </span>
          <span className="rounded-xs bg-stone-200/70 px-1.5 underline decoration-zinc-400 decoration-2 underline-offset-2">
            Near
          </span>
          <span className="px-1.5 underline decoration-zinc-500 decoration-dotted decoration-2 underline-offset-2">
            Partial
          </span>
        </div>
      </div>

      <div className="space-y-3 rounded-lg border border-stone-200 bg-[#FDFCF9] p-4 text-[15px] leading-[1.85]">
        {paragraphs.map((group, pIdx) => (
          <p key={pIdx}>
            {group.map((sentence) => {
              const flagged = sentence.match_type !== "none";
              const style = flagged ? sourceStyles[sentence.matches[0]?.source_id] || SOURCE_PALETTE[0] : null;
              let markup = "text-zinc-700";
              if (flagged && sentence.match_type === "partial") {
                markup = `text-zinc-900 underline decoration-dotted decoration-2 underline-offset-4 ${style.partial}`;
              } else if (flagged) {
                markup = `text-zinc-900 underline decoration-2 underline-offset-4 ${style[sentence.match_type]}`;
              }
              const topSource = flagged ? sourcesById[sentence.matches[0]?.source_id] : null;
              return (
                <button
                  key={sentence.index}
                  type="button"
                  onClick={() => onSelect(sentence.index)}
                  title={
                    flagged
                      ? `${MATCH_LABELS[sentence.match_type]} (${sentence.similarity}%) — ${topSource?.name || "source"}`
                      : "No match found"
                  }
                  className={`mr-1 inline cursor-pointer rounded-xs px-0.5 text-left transition-colors hover:bg-stone-100 ${markup} ${
                    selectedIdx === sentence.index ? "ring-1 ring-zinc-900" : ""
                  }`}
                >
                  {sentence.text}
                </button>
              );
            })}
          </p>
        ))}
      </div>

      {active && (
        <div className="rounded-lg border border-stone-200 bg-stone-50/70 p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-zinc-800">Sentence #{active.index + 1}</span>
            <span className="rounded border border-stone-200 bg-white px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-zinc-700">
              {MATCH_LABELS[active.match_type]}
              {active.match_type !== "none" ? ` · ${active.similarity}%` : ""}
            </span>
          </div>
          {active.matches.length > 0 ? (
            <ul className="mt-2.5 space-y-2.5">
              {active.matches.map((match) => {
                const source = sourcesById[match.source_id];
                const style = sourceStyles[match.source_id] || SOURCE_PALETTE[0];
                return (
                  <li key={match.source_id} className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-1.5">
                        <span className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`} />
                        <SourceLink source={source} />
                      </span>
                      <span className="shrink-0 font-mono tabular-nums text-zinc-500">{match.similarity}%</span>
                    </div>
                    <blockquote className="border-l-2 border-stone-300 pl-2.5 font-editorial text-[13px] leading-relaxed text-zinc-600">
                      “{match.matched_text}”
                    </blockquote>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-1.5 text-emerald-700">No matching passage found in the compared sources.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default function PlagiarismChecker({ text, setText, capabilities }) {
  const [references, setReferences] = useState([]);
  const [searchWeb, setSearchWeb] = useState(false);
  const [result, setResult] = useState(null);
  const [tab, setTab] = useState("edit");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);
  const essayCardRef = useRef(null);

  const webAvailable = Boolean(capabilities?.web_search);
  const webActive = searchWeb && webAvailable;

  const wordCount = useMemo(() => {
    const trimmed = text.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [text]);

  const { sourceStyles, sourcesById } = useMemo(() => {
    const styles = {};
    const byId = {};
    (result?.sources || []).forEach((source, idx) => {
      styles[source.id] = SOURCE_PALETTE[idx % SOURCE_PALETTE.length];
      byId[source.id] = source;
    });
    return { sourceStyles: styles, sourcesById: byId };
  }, [result]);

  const filledReferences = references.filter((r) => r.text.trim());
  const canCheck = text.trim() && (filledReferences.length > 0 || webActive);

  function updateReference(key, patch) {
    setReferences((refs) => refs.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  }

  function addReference(name = "", body = "") {
    setReferences((refs) => (refs.length >= MAX_REFERENCES ? refs : [...refs, newReference(name, body)]));
  }

  async function handleFiles(event) {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    const slots = MAX_REFERENCES - references.length;
    if (slots <= 0) {
      setError(`You can compare against up to ${MAX_REFERENCES} references.`);
      return;
    }
    const loaded = [];
    for (const file of files.slice(0, slots)) {
      if (!/\.(txt|md|markdown)$/i.test(file.name) && !file.type.startsWith("text/")) {
        setError(`"${file.name}" isn't a plain-text file. Upload .txt or .md, or paste the text instead.`);
        continue;
      }
      try {
        const content = (await file.text()).slice(0, MAX_REFERENCE_CHARS);
        if (content.trim()) {
          loaded.push(newReference(file.name.slice(0, 120), content));
        }
      } catch {
        setError(`Couldn't read "${file.name}".`);
      }
    }
    if (loaded.length) {
      setReferences((refs) => [...refs, ...loaded].slice(0, MAX_REFERENCES));
    }
  }

  async function handleCheck() {
    if (!text.trim()) {
      setError("Paste your essay in the left pane first.");
      return;
    }
    if (!canCheck) {
      setError(
        webAvailable
          ? "Add a reference text or turn on web search."
          : "Add at least one reference text to compare against."
      );
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await checkPlagiarism({
        text,
        references: filledReferences.map((r, i) => ({
          name: r.name.trim() || `Reference ${i + 1}`,
          text: r.text,
        })),
        searchWeb: webActive,
      });
      setResult(res);
      const firstFlagged = res.sentences.find((s) => s.match_type !== "none");
      setSelectedIdx(firstFlagged ? firstFlagged.index : 0);
      setTab("matches");
      revealOnSmallScreens(essayCardRef);
    } catch (err) {
      setError(err.message || "Failed to check similarity.");
    } finally {
      setLoading(false);
    }
  }

  const theme = result ? similarityTheme(result.similarity_percent) : null;
  const flaggedCount = result ? result.sentences.filter((s) => s.match_type !== "none").length : 0;

  return (
    <div className="space-y-4">
      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      {result?.warnings?.length > 0 && (
        <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
          <AlertCircle className="mt-px h-4 w-4 shrink-0 text-amber-600" />
          <div className="space-y-0.5">
            {result.warnings.map((w, i) => (
              <p key={i}>{w}</p>
            ))}
          </div>
        </div>
      )}

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left sheet: essay */}
        <div ref={essayCardRef} className="flex scroll-mt-4 flex-col rounded-lg border border-stone-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 px-4 py-2.5">
            <div className="flex items-center gap-1 rounded-md bg-stone-100 p-0.5">
              <button
                type="button"
                onClick={() => setTab("edit")}
                className={`${SEG_BTN} ${
                  tab === "edit" ? "bg-white text-zinc-900 shadow-2xs" : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                Essay
              </button>
              <button
                type="button"
                disabled={!result}
                onClick={() => setTab("matches")}
                className={`${SEG_BTN} disabled:opacity-40 ${
                  tab === "matches" ? "bg-white text-zinc-900 shadow-2xs" : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                Matches
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setText(SAMPLE_ESSAY);
                  setReferences([newReference("Biology textbook excerpt", SAMPLE_REFERENCE)]);
                  setResult(null);
                  setTab("edit");
                  setError("");
                }}
                className={CHIP_BTN}
              >
                Load sample
              </button>
              {text && (
                <button
                  type="button"
                  onClick={() => {
                    setText("");
                    setResult(null);
                    setTab("edit");
                    setError("");
                  }}
                  title="Clear essay"
                  aria-label="Clear essay"
                  className={ICON_BTN}
                >
                  <Trash2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                </button>
              )}
            </div>
          </div>

          {result && tab === "matches" && (
            // Phones/tablets: the full report card sits below this one, so summarise here.
            <div className="flex items-center justify-between gap-3 border-b border-stone-200 bg-[#FDFCF9] px-4 py-2.5 lg:hidden">
              <span className="flex items-baseline gap-2">
                <span className={`font-mono text-xl font-semibold tabular-nums ${theme.text}`}>
                  {Math.round(result.similarity_percent)}%
                </span>
                <span className="text-xs text-zinc-500">
                  similar · {flaggedCount}/{result.sentence_count} sentences
                </span>
              </span>
              <span className={`inline-flex shrink-0 items-center rounded border px-2 py-0.5 text-[11px] font-medium ${theme.badge}`}>
                {result.verdict}
              </span>
            </div>
          )}

          <div className="flex flex-1 flex-col p-4">
            {tab === "edit" || !result ? (
              <textarea
                value={text}
                maxLength={MAX_CHARS}
                onChange={(e) => {
                  setText(e.target.value);
                  if (result) setResult(null);
                }}
                aria-label="Essay to check for plagiarism"
                placeholder="Paste your essay here..."
                rows={15}
                className="w-full flex-1 resize-y bg-transparent text-base leading-[1.75] text-zinc-800 placeholder:text-zinc-400 focus:outline-none sm:text-[15px]"
              />
            ) : (
              <div className="flex-1 overflow-y-auto">
                <MatchHighlighter
                  result={result}
                  sourceStyles={sourceStyles}
                  sourcesById={sourcesById}
                  selectedIdx={selectedIdx}
                  onSelect={setSelectedIdx}
                />
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 bg-[#FAF9F6]/60 px-4 py-3">
            <span className="font-mono text-xs tabular-nums text-zinc-500">
              {wordCount} words · {text.length}/{MAX_CHARS}
            </span>
            <button
              type="button"
              disabled={loading}
              onClick={handleCheck}
              className={`${PRIMARY_BTN} w-full sm:w-auto`}
            >
              {loading ? (webActive ? "Searching sources..." : "Comparing...") : "Check similarity"}
            </button>
          </div>
        </div>

        {/* Right sheet: sources + report */}
        <div className="flex flex-col rounded-lg border border-stone-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-stone-200 px-4 py-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Sources &amp; Similarity Report
            </h2>
            <span className="text-xs text-zinc-500">Nothing you paste is stored</span>
          </div>

          <div className="flex flex-1 flex-col space-y-4 p-4">
            {result && (
              <div className="space-y-3">
                <div className="rounded-lg border border-stone-200 bg-[#FDFCF9] p-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                      Similarity
                    </span>
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {flaggedCount}/{result.sentence_count} sentences · {result.matched_word_count}/
                      {result.word_count} words
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <span className={`font-mono text-2xl font-semibold tabular-nums ${theme.text}`}>
                      {Math.round(result.similarity_percent)}%
                    </span>
                    <span className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-medium ${theme.badge}`}>
                      {result.verdict}
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ease-out ${theme.bar}`}
                      style={{ width: `${Math.min(100, result.similarity_percent)}%` }}
                    />
                  </div>
                </div>

                {result.sources.length > 0 ? (
                  <ul className="divide-y divide-stone-200 overflow-hidden rounded-lg border border-stone-200 bg-[#FDFCF9] text-xs">
                    {result.sources.map((source) => (
                      <li key={source.id} className="flex items-center justify-between gap-3 px-3 py-2">
                        <span className="flex min-w-0 items-center gap-2">
                          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${sourceStyles[source.id]?.dot}`} />
                          {source.type === "web" ? (
                            <Globe className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                          ) : null}
                          <SourceLink source={source} className="font-medium" />
                        </span>
                        <span className="shrink-0 font-mono tabular-nums text-zinc-600">
                          {source.percent}% · {source.matched_sentences} sent.
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                    No matching passages found in the compared sources.
                  </p>
                )}
              </div>
            )}

            {/* Compare-against configuration */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">Compare against</h3>
                <span className="text-[11px] text-zinc-500">
                  {references.length}/{MAX_REFERENCES} references
                </span>
              </div>

              <label
                title={
                  webAvailable
                    ? "Search the web for the essay's most distinctive sentences"
                    : "Web search isn't enabled on this server (BRAVE_SEARCH_API_KEY)"
                }
                className={`flex items-start gap-2.5 rounded-lg border border-stone-200 bg-[#FDFCF9] px-3 py-2.5 text-xs ${
                  webAvailable ? "cursor-pointer text-zinc-700" : "cursor-not-allowed text-zinc-400"
                }`}
              >
                <input
                  type="checkbox"
                  disabled={!webAvailable}
                  checked={webActive}
                  onChange={(e) => setSearchWeb(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 rounded border-stone-300 accent-zinc-900 disabled:cursor-not-allowed"
                />
                <span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <Globe className="h-3.5 w-3.5" /> Search the web
                  </span>
                  <span className="mt-0.5 block text-[11px] text-zinc-500">
                    {webAvailable
                      ? "Searches distinctive sentences as exact phrases and links matching pages."
                      : "Not available on this server — compare against a reference text instead."}
                  </span>
                </span>
              </label>

              {references.map((ref, idx) => (
                <div key={ref.key} className="rounded-lg border border-stone-200 bg-[#FDFCF9]">
                  <div className="flex items-center gap-2 border-b border-stone-200 py-0.5 pl-3 pr-1 sm:py-1.5 sm:pr-3">
                    <FileText className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                    <input
                      value={ref.name}
                      maxLength={120}
                      onChange={(e) => updateReference(ref.key, { name: e.target.value })}
                      aria-label={`Reference ${idx + 1} name`}
                      placeholder={`Reference ${idx + 1} name`}
                      className="min-h-10 min-w-0 flex-1 bg-transparent text-base font-medium text-zinc-800 placeholder:text-zinc-400 focus:outline-none sm:min-h-0 sm:text-xs"
                    />
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-zinc-500">
                      {ref.text.length.toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => setReferences((refs) => refs.filter((r) => r.key !== ref.key))}
                      title="Remove reference"
                      aria-label={`Remove reference ${idx + 1}`}
                      className={ICON_BTN}
                    >
                      <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                    </button>
                  </div>
                  <textarea
                    value={ref.text}
                    maxLength={MAX_REFERENCE_CHARS}
                    onChange={(e) => updateReference(ref.key, { text: e.target.value })}
                    aria-label={`Reference ${idx + 1} text`}
                    placeholder="Paste the source text (article, textbook passage, classmate's essay)..."
                    rows={4}
                    className="w-full resize-y bg-transparent px-3 py-2 text-base leading-relaxed text-zinc-700 placeholder:text-zinc-400 focus:outline-none sm:text-[13px]"
                  />
                </div>
              ))}

              {references.length < MAX_REFERENCES && (
                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                  <button type="button" onClick={() => addReference()} className={CHIP_BTN}>
                    <Plus className="h-3 w-3" /> Paste reference
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={CHIP_BTN}
                  >
                    <Upload className="h-3 w-3" /> Upload .txt / .md
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={ACCEPTED_FILES}
                    multiple
                    onChange={handleFiles}
                    className="hidden"
                  />
                </div>
              )}
            </div>

            {!result && (
              <p className="text-xs leading-relaxed text-zinc-500">
                Matches are found per sentence: <strong className="font-medium text-zinc-700">exact</strong> copies,{" "}
                <strong className="font-medium text-zinc-700">near-exact</strong> copies with a few words swapped, and{" "}
                <strong className="font-medium text-zinc-700">partial</strong> overlaps. A high score means the text
                closely matches a source. It doesn't prove misconduct, since quotes and citations are fine.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
