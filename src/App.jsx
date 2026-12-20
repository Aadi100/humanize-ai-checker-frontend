import { useEffect, useMemo, useRef, useState } from "react";
import {
  PenLine,
  Copy,
  Check,
  ArrowLeftRight,
  Trash2,
  AlertCircle,
  Sparkles,
  ScanSearch,
  BookOpen,
  Loader2,
} from "lucide-react";
import { checkText, getCapabilities, humanizeText, recordVisit } from "./api/client";
import AnalysisProgress from "./components/AnalysisProgress";
import ScoreGauge from "./components/ScoreGauge";
import SentenceHighlighter from "./components/SentenceHighlighter";
import MetricsPanel from "./components/MetricsPanel";
import PlagiarismChecker from "./components/PlagiarismChecker";
import {
  HomeContent,
  NotFoundPage,
  PageIntro,
  PlagiarismContent,
  PrivacyPage,
  SiteFooter,
} from "./components/SeoContent";
import { AboutPage, ContactPage, GuidePage, GuidesIndexPage, TermsPage } from "./components/InfoPages";
import { initialProgress, reduceProgress } from "./progress";
import { Link, RouterProvider, useRouter } from "./router";
import { ROUTES, applyHead, resolveRoute } from "./seo/site";
import { CHIP_BTN, ICON_BTN, PRIMARY_BTN, SECONDARY_BTN, SEG_BTN, revealOnSmallScreens } from "./ui";

const SITE_URL = (import.meta.env.VITE_SITE_URL || "").trim().replace(/\/+$/, "");

const TOOLS = [
  { id: "humanize", path: "/", label: "AI Checker & Humanizer", icon: Sparkles },
  { id: "plagiarism", path: "/plagiarism-checker", label: "Plagiarism Checker", icon: ScanSearch },
  { id: "guides", path: "/guides", label: "Guides", icon: BookOpen },
];

// Content pages that don't use the tool state.
const INFO_PAGES = {
  privacy: () => <PrivacyPage />,
  about: () => <AboutPage />,
  contact: () => <ContactPage />,
  terms: () => <TermsPage />,
  guides: (route) => <GuidesIndexPage route={route} />,
  guide: (route) => <GuidePage path={route.path} />,
};

const MAX_CHARS = 15000;

const SAMPLE_AI_TEXT = `In today's fast-paced world, artificial intelligence plays a crucial role in modern software engineering. Furthermore, organizations must delve into comprehensive strategies to leverage nuanced automation effectively. Moreover, this multifaceted transformation is a testament to technological progress that underscores continuous innovation. In conclusion, adopting these seamless workflows is paramount for long-term success.`;

const DETECTOR_STATUS = {
  ready: { dot: "bg-emerald-500", text: "Detection model ready" },
  loading: { dot: "bg-amber-400 animate-pulse", text: "Detection model starting up…" },
  error: { dot: "bg-rose-500", text: "Detection model unavailable" },
  not_installed: { dot: "bg-zinc-400", text: "Detection model not installed" },
};
const CAPABILITY_POLL_MS = 10000;

const TONES = [
  { id: "natural", label: "Natural" },
  { id: "casual", label: "Casual" },
  { id: "professional", label: "Professional" },
  { id: "academic", label: "Academic" },
];

const STRENGTHS = [
  { id: "light", label: "Light" },
  { id: "medium", label: "Medium" },
  { id: "strong", label: "Strong" },
];

export default function App({ initialPath }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <AppShell />
    </RouterProvider>
  );
}

function AppShell() {
  const { path } = useRouter();
  const route = resolveRoute(path);
  const tool = route.key;

  useEffect(() => {
    applyHead(route, SITE_URL);
  }, [route]);

  const [text, setText] = useState("");
  const [tone, setTone] = useState("natural");
  const [strength, setStrength] = useState("medium");

  // Optimistic until /api/capabilities answers, so nothing is disabled on first paint.
  const [capabilities, setCapabilities] = useState({
    detector: "ready",
    humanizer: true,
    web_search: false,
  });
  const [checkResult, setCheckResult] = useState(null);
  const [humanizeResult, setHumanizeResult] = useState(null);
  const [inputTab, setInputTab] = useState("edit");
  const [loadingAction, setLoadingAction] = useState(null);
  const [progress, setProgress] = useState(null); // live status of the running check/rewrite
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const resultsRef = useRef(null);

  useEffect(() => {
    // The detection model loads in the background after a server restart; keep asking until
    // it is ready so the status pill and buttons update on their own.
    let timer;
    let cancelled = false;
    const refresh = () => {
      getCapabilities()
        .then((caps) => {
          if (cancelled) return;
          setCapabilities(caps);
          if (caps.detector === "loading") timer = setTimeout(refresh, CAPABILITY_POLL_MS);
        })
        .catch(() => {
          // Non-blocking on initial boot
        });
    };
    refresh();

    try {
      if (!sessionStorage.getItem("visit_recorded")) {
        sessionStorage.setItem("visit_recorded", "1");
        recordVisit().catch(() => {});
      }
    } catch {
      recordVisit().catch(() => {});
    }
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  const wordCount = useMemo(() => {
    const trimmed = text.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [text]);

  async function handleCheck() {
    if (!text.trim()) {
      setError("Enter or paste text in the draft pane first.");
      return;
    }
    setError("");
    setLoadingAction("check");
    setProgress(initialProgress("check"));
    revealOnSmallScreens(resultsRef);
    try {
      const res = await checkText({ text, onProgress: (ev) => setProgress((p) => reduceProgress(p, ev)) });
      setCheckResult(res);
      setInputTab("highlights");
      revealOnSmallScreens(resultsRef);
    } catch (err) {
      setError(err.message || "Failed to analyze text.");
    } finally {
      setLoadingAction(null);
      setProgress(null);
    }
  }

  async function handleHumanize() {
    if (!text.trim()) {
      setError("Enter or paste text in the draft pane first.");
      return;
    }
    setError("");
    setLoadingAction("humanize");
    setProgress(initialProgress("humanize"));
    revealOnSmallScreens(resultsRef);
    try {
      const res = await humanizeText({
        text,
        tone,
        strength,
        onProgress: (ev) => setProgress((p) => reduceProgress(p, ev)),
      });
      setHumanizeResult(res);
      setCheckResult(res.before_check);
      revealOnSmallScreens(resultsRef);
    } catch (err) {
      setError(err.message || "Failed to rewrite text.");
    } finally {
      setLoadingAction(null);
      setProgress(null);
    }
  }

  function handleCopy() {
    if (!humanizeResult?.humanized_text) return;
    navigator.clipboard
      .writeText(humanizeResult.humanized_text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => setError("Couldn't access the clipboard. Select the text and copy it manually."));
  }

  function handleUseAsInput() {
    if (!humanizeResult?.humanized_text) return;
    setText(humanizeResult.humanized_text);
    setCheckResult(humanizeResult.after_check);
    setHumanizeResult(null);
    setInputTab("edit");
  }

  const detectorStatus = DETECTOR_STATUS[capabilities.detector] || DETECTOR_STATUS.ready;
  const detectorReady = capabilities.detector === "ready";

  const activeCheck = humanizeResult ? humanizeResult.before_check : checkResult;
  const scoreDelta = humanizeResult
    ? humanizeResult.after_check.overall_score -
      humanizeResult.before_check.overall_score
    : null;

  const warnings = [
    ...(activeCheck?.warnings || []),
    ...(humanizeResult?.after_check?.warnings || []),
  ];
  const uniqueWarnings = Array.from(new Set(warnings));

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900">
      {/* Editorial Masthead */}
      <header className="border-b border-stone-200 bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link to="/" className="flex items-center gap-3" aria-label="Humanizer & AI Checker home">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-stone-300 bg-white text-zinc-800">
              <PenLine className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex items-baseline gap-3">
              <span className="font-editorial text-lg font-semibold tracking-tight text-zinc-900">
                Humanizer &amp; AI Checker
              </span>
              <span className="hidden text-xs text-zinc-500 sm:inline">
                AI detection, humanizing &amp; plagiarism checks
              </span>
            </span>
          </Link>

        </div>

        {/* Tool switcher */}
        <nav className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-4 sm:px-6" aria-label="Tools">
          {TOOLS.map((t) => {
            const Icon = t.icon;
            const active = tool === t.id || (t.id === "guides" && tool === "guide");
            return (
              <Link
                key={t.id}
                to={t.path}
                aria-current={active ? "page" : undefined}
                onNavigate={() => setError("")}
                className={`-mb-px inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 pb-3 pt-2 text-[13px] font-medium transition sm:pb-2.5 sm:pt-1 sm:text-xs ${
                  active
                    ? "border-zinc-900 text-zinc-900"
                    : "border-transparent text-zinc-500 hover:text-zinc-800"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {t.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {INFO_PAGES[tool] ? (
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{INFO_PAGES[tool](route)}</main>
      ) : tool === "notFound" ? (
        <main className="mx-auto max-w-7xl px-4 sm:px-6">
          <NotFoundPage />
        </main>
      ) : tool === "plagiarism" ? (
        <main className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-6">
          <PageIntro route={ROUTES["/plagiarism-checker"]} />
          <PlagiarismChecker text={text} setText={setText} capabilities={capabilities} />
          <PlagiarismContent />
        </main>
      ) : (
      <main className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-6">
        <PageIntro route={route.variant ? route : ROUTES["/"]} />

        {/* Rewrite settings: a wrapped row on desktop, a compact grid on phones */}
        <div
          role="group"
          aria-label="Rewrite settings"
          className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
        >
          <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-1.5">
            <label htmlFor="tone-select" className="text-xs text-zinc-500">
              Tone
            </label>
            <select
              id="tone-select"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="min-h-10 w-full rounded-md border border-stone-200 bg-white px-2.5 text-base font-medium text-zinc-800 focus:border-zinc-400 focus:outline-none sm:min-h-0 sm:w-auto sm:py-1 sm:text-xs"
            >
              {TONES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-1.5">
            <label htmlFor="strength-select" className="text-xs text-zinc-500">
              Strength
            </label>
            <select
              id="strength-select"
              value={strength}
              onChange={(e) => setStrength(e.target.value)}
              className="min-h-10 w-full rounded-md border border-stone-200 bg-white px-2.5 text-base font-medium text-zinc-800 focus:border-zinc-400 focus:outline-none sm:min-h-0 sm:w-auto sm:py-1 sm:text-xs"
            >
              {STRENGTHS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <p
            role="status"
            className="col-span-2 flex min-h-10 items-center gap-2 text-xs text-zinc-500 sm:ml-auto sm:min-h-0"
          >
            <span className={`h-2 w-2 shrink-0 rounded-full ${detectorStatus.dot}`} aria-hidden="true" />
            {detectorStatus.text}
            {!capabilities.humanizer && <span className="text-zinc-400">· Humanizer not enabled</span>}
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {uniqueWarnings.length > 0 && (
          <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
            <div className="space-y-0.5">
              {uniqueWarnings.map((w, i) => (
                <p key={i}>{w}</p>
              ))}
            </div>
          </div>
        )}

        {/* Dual-Sheet Writing Desk */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Left Sheet: Source Draft */}
          <div className="flex flex-col rounded-lg border border-stone-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 px-4 py-2.5">
              <div className="flex items-center gap-1 rounded-md bg-stone-100 p-0.5">
                <button
                  type="button"
                  onClick={() => setInputTab("edit")}
                  className={`${SEG_BTN} ${
                    inputTab === "edit"
                      ? "bg-white text-zinc-900 shadow-2xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Draft
                </button>
                <button
                  type="button"
                  disabled={!activeCheck}
                  onClick={() => setInputTab("highlights")}
                  className={`${SEG_BTN} disabled:opacity-40 ${
                    inputTab === "highlights"
                      ? "bg-white text-zinc-900 shadow-2xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Markup
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setText(SAMPLE_AI_TEXT);
                    setInputTab("edit");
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
                      setCheckResult(null);
                      setHumanizeResult(null);
                      setInputTab("edit");
                      setError("");
                    }}
                    title="Clear draft"
                    aria-label="Clear draft"
                    className={ICON_BTN}
                  >
                    <Trash2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-1 flex-col p-4">
              {inputTab === "edit" ? (
                <textarea
                  value={text}
                  maxLength={MAX_CHARS}
                  onChange={(e) => setText(e.target.value)}
                  aria-label="Text to check for AI or humanize"
                  placeholder="Paste or write your draft here..."
                  rows={13}
                  className="w-full flex-1 resize-y bg-transparent text-base leading-[1.75] text-zinc-800 placeholder:text-zinc-400 focus:outline-none sm:text-[15px]"
                />
              ) : (
                <div className="flex-1 overflow-y-auto">
                  <SentenceHighlighter sentences={activeCheck?.sentences} />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 bg-[#FAF9F6]/60 px-4 py-3">
              <span className="font-mono text-xs tabular-nums text-zinc-500">
                {wordCount} words · {text.length}/{MAX_CHARS}
              </span>

              <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center">
                <button
                  type="button"
                  disabled={loadingAction !== null || !detectorReady}
                  title={detectorReady ? undefined : detectorStatus.text}
                  onClick={handleCheck}
                  className={`${SECONDARY_BTN} inline-flex items-center justify-center gap-1.5`}
                >
                  {loadingAction === "check" ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 motion-safe:animate-spin" aria-hidden="true" /> Checking…
                    </>
                  ) : (
                    "Check AI"
                  )}
                </button>
                <button
                  type="button"
                  disabled={loadingAction !== null || !detectorReady || !capabilities.humanizer}
                  title={
                    !capabilities.humanizer
                      ? "The humanizer isn't enabled on this server yet"
                      : detectorReady
                        ? undefined
                        : detectorStatus.text
                  }
                  onClick={handleHumanize}
                  className={`${PRIMARY_BTN} inline-flex items-center justify-center gap-1.5`}
                >
                  {loadingAction === "humanize" ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 motion-safe:animate-spin" aria-hidden="true" /> Rewriting…
                    </>
                  ) : (
                    "Humanize"
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Sheet: Edited Copy & Telemetry */}
          <div ref={resultsRef} className="flex scroll-mt-4 flex-col rounded-lg border border-stone-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 px-4 py-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Analysis &amp; Rewrite
              </h2>
              {humanizeResult ? (
                <div className="flex items-center gap-2">
                  <button type="button" onClick={handleUseAsInput} className={CHIP_BTN}>
                    <ArrowLeftRight className="h-3 w-3" /> Move to draft
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`${CHIP_BTN} text-zinc-800`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-700" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <span className="text-xs text-zinc-500">{progress ? "Working…" : "Ready"}</span>
              )}
            </div>

            <div className="flex flex-1 flex-col space-y-4 p-4" aria-busy={progress ? true : undefined}>
              {progress && <AnalysisProgress state={progress} />}
              {/* An earlier result stays visible but dimmed while a new run is in progress. */}
              <div
                className={`flex flex-1 flex-col space-y-4 transition-opacity ${
                  progress ? "pointer-events-none opacity-40" : ""
                }`}
              >
                {activeCheck ? (
                  <div
                    className={`grid gap-3 ${
                      humanizeResult ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    <ScoreGauge
                      title={humanizeResult ? "Original Draft" : "AI Signal"}
                      score={activeCheck.overall_score}
                      verdict={activeCheck.verdict}
                    />
                    {humanizeResult && (
                      <ScoreGauge
                        title="Edited Copy"
                        score={humanizeResult.after_check.overall_score}
                        verdict={humanizeResult.after_check.verdict}
                        delta={scoreDelta}
                      />
                    )}
                    <p className="text-[11px] leading-relaxed text-zinc-500 sm:col-span-2">
                      Scores are estimates from one detection model, not proof of who wrote the text.
                      Other detectors (GPTZero, Turnitin and others) may score the same text differently.
                    </p>
                  </div>
                ) : !progress && (
                  <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-stone-200 bg-[#FDFCF9] p-6 text-center sm:p-10">
                    <p className="font-editorial text-base font-medium text-zinc-800">
                      Nothing analyzed yet
                    </p>
                    <p className="mt-1 max-w-xs text-xs leading-relaxed text-zinc-500">
                      Paste a draft on the left and select{" "}
                      <strong className="font-medium text-zinc-700">Check AI</strong>{" "}
                      or{" "}
                      <strong className="font-medium text-zinc-700">Humanize</strong>{" "}
                      to score it with our AI-detection model, sentence by sentence.
                    </p>
                  </div>
                )}

                {humanizeResult && (
                  <div className="space-y-2">
                    <div className="rounded-lg border border-stone-200 bg-[#FDFCF9] p-4 text-[15px] leading-[1.75] text-zinc-800 whitespace-pre-wrap">
                      {humanizeResult.humanized_text}
                    </div>
                    {humanizeResult.notes?.length > 0 && (
                      <p className="text-xs text-zinc-500">
                        {humanizeResult.notes.join(" ")}
                      </p>
                    )}
                  </div>
                )}

                {activeCheck && (
                  <MetricsPanel
                    metrics={
                      humanizeResult
                        ? humanizeResult.after_check.metrics
                        : activeCheck.metrics
                    }
                  />
                )}
              </div>
            </div>
          </div>
        </section>
        <HomeContent route={route} />
      </main>
      )}
      <SiteFooter />
    </div>
  );
}
