import { ArrowRight } from "lucide-react";
import { Link } from "../router";
import { ROUTES, SITE_NAME } from "../seo/site";
import { ADSENSE_ENABLED, ADSTERRA_ENABLED, CONTACT_EMAIL, SITE_OWNER } from "../config";
import AdsterraBanner from "./AdsterraBanner";
import AdsterraNativeBanner from "./AdsterraNativeBanner";
import { LANDING } from "../content/landing";
import { GuideList, LAST_UPDATED } from "./InfoPages";

function Section({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="border-t border-stone-200 pt-8">
      <h2 id={id} className="font-editorial text-xl font-semibold tracking-tight text-zinc-900">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Steps({ items }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-3">
      {items.map((item, idx) => (
        <li key={item.title} className="rounded-lg border border-stone-200 bg-white p-4">
          <span className="font-mono text-xs font-semibold text-zinc-500">0{idx + 1}</span>
          <h3 className="mt-1 text-sm font-semibold text-zinc-900">{item.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

function FeatureList({ items }) {
  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.title}>
          <dt className="text-sm font-semibold text-zinc-900">{item.title}</dt>
          <dd className="mt-1 text-sm leading-relaxed text-zinc-600">{item.body}</dd>
        </div>
      ))}
    </dl>
  );
}

function Faq({ items }) {
  return (
    <div className="divide-y divide-stone-200 rounded-lg border border-stone-200 bg-white">
      {items.map((item) => (
        <details key={item.q} className="group px-4">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-medium text-zinc-900 [&::-webkit-details-marker]:hidden">
            <h3>{item.q}</h3>
            <span aria-hidden="true" className="text-lg leading-none text-zinc-400 transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="pb-4 text-sm leading-relaxed text-zinc-600">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

function CrossLink({ to, title, body }) {
  return (
    <Link
      to={to}
      className="group flex items-center justify-between gap-4 rounded-lg border border-stone-200 bg-white p-4 transition hover:border-zinc-400"
    >
      <span>
        <span className="block text-sm font-semibold text-zinc-900">{title}</span>
        <span className="mt-0.5 block text-sm text-zinc-600">{body}</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-zinc-800" />
    </Link>
  );
}

export function PageIntro({ route }) {
  return (
    <div className="max-w-3xl">
      <h1 className="font-editorial text-2xl font-semibold tracking-tight text-zinc-900 sm:text-[28px]">
        {route.h1}
      </h1>
      {route.intro && <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{route.intro}</p>}
    </div>
  );
}

// Keyword landing pages (/ai-detector, /ai-humanizer): the same tool, with their own explanation,
// FAQ and links, so each page answers one search intent.
function LandingContent({ route }) {
  const sections = LANDING[route.variant].sections;
  const other =
    route.variant === "detector"
      ? { to: "/ai-humanizer", title: "Humanize AI-sounding text", body: "Rewrite it in your own voice and compare the AI score before and after." }
      : { to: "/ai-detector", title: "Check text with the AI detector", body: "See the probability that a text was written by AI, passage by passage." };
  return (
    <div className="space-y-10 pb-4 pt-6">
      {sections.map((section, index) => (
        <div key={section.id} className="space-y-10">
          <Section id={section.id} title={section.h2}>
            {section.paragraphs && (
              <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-zinc-600">
                {section.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            )}
            {section.list && <FeatureList items={section.list} />}
          </Section>
          {index === 0 && <AdsterraBanner />}
        </div>
      ))}

      <AdsterraNativeBanner />

      <Section id="faq" title="Frequently asked questions">
        <Faq items={route.faq} />
      </Section>

      <GuideList heading="Guides for writing with AI and sources" />

      <CrossLink to={other.to} title={other.title} body={other.body} />
      <CrossLink
        to="/plagiarism-checker"
        title="Check your essay for plagiarism too"
        body="Compare it with source texts or the web and see matching sentences with links."
      />
    </div>
  );
}

export function HomeContent({ route }) {
  if (route?.variant) return <LandingContent route={route} />;
  return (
    <div className="space-y-10 pb-4 pt-6">
      <Section id="how-ai-checker-works" title="How the AI checker works">
        <Steps
          items={[
            {
              title: "Paste your draft",
              body: "Add an essay, email, blog post or report of up to 15,000 characters. No account is needed.",
            },
            {
              title: "See the AI signal",
              body: "A neural detection model reads the whole text and gives an overall AI score, then scores short passages so you can see which parts read as AI-written.",
            },
            {
              title: "Humanize and re-check",
              body: "Rewrite in your chosen tone and strength, then compare the AI score before and after.",
            },
          ]}
        />
      </Section>

      <Section id="what-it-measures" title="What the AI detector measures">
        <FeatureList
          items={[
            {
              title: "A trained detection model",
              body: "Scores come from an open-source DeBERTa-v3 model trained on the RAID benchmark, a large set of human and machine-written texts from many AI models and domains. It runs on our own server.",
            },
            {
              title: "Overall AI score",
              body: "The probability, from 0 to 100%, that the text was written by AI. Long texts are scored in sections and combined, weighted by length.",
            },
            {
              title: "Passage highlights",
              body: "Sentences are grouped into passages of about 45 words or more and each passage is scored, so a mix of your own writing and AI text shows up.",
            },
            {
              title: "Writing statistics",
              body: "Sentence-length variation (burstiness), average sentence length and vocabulary variety are shown for context. They don’t change the score.",
            },
          ]}
        />
      </Section>

      <AdsterraBanner />

      <Section id="ai-humanizer" title="Rewrite AI text so it sounds natural">
        <FeatureList
          items={[
            {
              title: "A full rewrite by a language model",
              body: "The humanizer uses an AI language model to rewrite your text in your own words, keeping every fact, name, number and citation, and your paragraph breaks.",
            },
            {
              title: "Tone and strength",
              body: "Choose a natural, casual, professional or academic tone, and a light, medium or strong rewrite. Light keeps most of your wording; strong restructures freely.",
            },
            {
              title: "Same language, same meaning",
              body: "The rewrite stays in the language you wrote in and doesn’t add new claims or examples.",
            },
            {
              title: "Before and after scores",
              body: "Every rewrite is scored again by the same detection model, so you can see how much the AI signal changed.",
            },
          ]}
        />
      </Section>

      <AdsterraNativeBanner />

      <Section id="faq" title="Frequently asked questions">
        <Faq items={ROUTES["/"].faq} />
      </Section>

      <GuideList heading="Guides for writing with AI and sources" />

      <CrossLink
        to="/ai-detector"
        title="Free AI detector"
        body="How the detection model works, how to read your score and what its limits are."
      />
      <CrossLink
        to="/ai-humanizer"
        title="Free AI humanizer"
        body="Tone and strength options, and tips for rewriting AI text so it sounds like you."
      />
      <CrossLink
        to="/plagiarism-checker"
        title="Check your essay for plagiarism too"
        body="Compare it with source texts or the web and see matching sentences with links."
      />
    </div>
  );
}

export function PlagiarismContent() {
  return (
    <div className="space-y-10 pb-4 pt-6">
      <Section id="how-plagiarism-checker-works" title="How the plagiarism checker works">
        <Steps
          items={[
            {
              title: "Add your essay and sources",
              body: "Paste your essay, then paste or upload up to three reference texts. Turn on web search when it’s available.",
            },
            {
              title: "Every sentence is compared",
              body: "Overlapping word sequences and in-order word runs are compared, so lightly reworded sentences are still caught.",
            },
            {
              title: "Review highlighted matches",
              body: "Each source has its own colour. Click a sentence to see the matching passage and a link to the source.",
            },
          ]}
        />
      </Section>

      <Section id="match-types" title="Exact, near-exact and partial matches">
        <FeatureList
          items={[
            {
              title: "Exact match",
              body: "The sentence appears in the source word for word, or almost word for word. Quote it and cite it, or rewrite it.",
            },
            {
              title: "Near-exact match",
              body: "Most of the sentence matches in the same order, with only a few words changed. Swapping synonyms is still close paraphrasing.",
            },
            {
              title: "Partial overlap",
              body: "A substantial part of the sentence overlaps with the source. Check whether that part needs a citation.",
            },
            {
              title: "Similarity score",
              body: "The share of your essay’s words that sit in matching sentences, broken down by source.",
            },
          ]}
        />
      </Section>

      <Section id="avoid-plagiarism" title="Tips for avoiding accidental plagiarism">
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-600">
          <li>Put borrowed wording in quotation marks and cite the source straight away while you draft.</li>
          <li>Paraphrase by restating the idea in your own structure, not by swapping a few words.</li>
          <li>Keep a list of every source you read, so citations are easy to add later.</li>
          <li>Run a check before you submit, and fix any exact or near-exact matches that aren&rsquo;t cited.</li>
        </ul>
      </Section>

      <AdsterraBanner />

      <Section id="faq" title="Frequently asked questions">
        <Faq items={ROUTES["/plagiarism-checker"].faq} />
      </Section>

      <GuideList heading="Guides on sources and citations" />

      <CrossLink
        to="/"
        title="Check whether your writing reads as AI-generated"
        body="Get sentence-by-sentence AI detection and a humanizer that keeps your facts."
      />
    </div>
  );
}

function PolicySection({ title, children }) {
  return (
    <section className="space-y-2">
      <h2 className="font-editorial text-lg font-semibold text-zinc-900">{title}</h2>
      {children}
    </section>
  );
}

const POLICY_LINK = "font-medium text-zinc-900 underline decoration-stone-300 underline-offset-2 hover:decoration-zinc-900";

export function PrivacyPage() {
  return (
    <article className="max-w-3xl space-y-6 py-2 text-sm leading-relaxed text-zinc-700">
      <div>
        <PageIntro route={ROUTES["/privacy"]} />
        <p className="mt-1.5 text-sm text-zinc-500">Last updated: {LAST_UPDATED}</p>
      </div>
      <p>
        This policy explains what information {SITE_NAME}, run by {SITE_OWNER}, collects when you use the site and
        how it is used.
      </p>

      <PolicySection title="Your text">
        <p>
          Text you check, rewrite or compare for plagiarism, including reference texts, is processed in memory to give
          you a result and is then discarded. It is never written to a database or log.
        </p>
      </PolicySection>

      <PolicySection title="Third-party processing of your text">
        <p>
          Your text only leaves our server when you choose a feature that needs it. The <strong>humanizer</strong>{" "}
          sends the text to our third-party AI rewriting provider (a language-model service) to produce the rewrite. <strong>Web search</strong>{" "}
          in the plagiarism checker sends short phrases from your essay to our search provider (Tavily) to find
          matching pages. The AI checker’s detection model and reference-text comparison run entirely on our own
          server.
        </p>
      </PolicySection>

      <PolicySection title="Anonymous usage statistics">
        <p>
          We count visits and tool uses to understand traffic. Each record contains the event type, the time, the word
          count, scores and the options used. It never contains your text. To count unique visitors, your IP address is
          turned into a salted hash that changes every day, and the raw IP address is never stored. IP addresses are
          held in memory for about a minute for rate limiting.
        </p>
      </PolicySection>

      <PolicySection title="Contact form">
        <p>
          If you use the <Link to="/contact" className={POLICY_LINK}>contact form</Link>, we store your message and,
          if you give them, your name and email address, so we can read and reply to it. We don’t store your IP
          address with the message, and messages are deleted automatically after 12 months.
        </p>
      </PolicySection>

      {ADSENSE_ENABLED || ADSTERRA_ENABLED ? (
        <PolicySection title="Advertising and cookies">
          <p>
            This site is free because it shows ads. Our third-party advertising partners may use cookies, web beacons
            and similar technologies to show ads, measure them and limit how often you see the same ad. They may collect
            information such as your IP address, browser and device type, and the pages you visit, under their own
            privacy policies. Your text is never shared with advertisers.
          </p>
          {ADSTERRA_ENABLED && (
            <p>
              Some ads are provided by Adsterra; see the{" "}
              <a href="https://adsterra.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className={POLICY_LINK}>
                Adsterra privacy policy
              </a>{" "}
              for how it uses this information.
            </p>
          )}
          {ADSENSE_ENABLED && (
          <>
          <p>
            Some ads are provided by Google AdSense. Third-party vendors, including Google, use cookies to serve
            ads based on your previous visits to this website and other websites. Google’s use of advertising cookies
            enables it and its partners to serve ads to you based on your visits to this site and/or other sites on
            the internet.
          </p>
          <p>
            You can opt out of personalised advertising in Google’s{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className={POLICY_LINK}>
              Ads Settings
            </a>
            , and opt out of some other vendors’ use of cookies for personalised advertising at{" "}
            <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className={POLICY_LINK}>
              aboutads.info
            </a>
            . Learn more in{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className={POLICY_LINK}
            >
              how Google uses information from sites that use its services
            </a>
            .
          </p>
          <p>
            Visitors in the European Economic Area, the UK and Switzerland are asked for consent before Google’s
            advertising cookies are used, through Google’s consent message, and can change their choice at any time.
          </p>
          </>
          )}
          <p>
            You can also block or delete cookies in your browser settings. Apart from advertising, the site itself sets
            no tracking cookies.
          </p>
        </PolicySection>
      ) : (
        <PolicySection title="Cookies">
          <p>
            The site does not set tracking cookies and does not show ads. If privacy-friendly analytics such as
            Cloudflare Web Analytics or Umami are enabled, they work without cookies.
          </p>
        </PolicySection>
      )}

      <PolicySection title="Children">
        <p>The site is not directed at children under 13, and we don’t knowingly collect their personal information.</p>
      </PolicySection>

      <PolicySection title="Your choices and contact">
        <p>
          You can ask us to delete a contact-form message you sent, or ask any question about this policy, through the{" "}
          <Link to="/contact" className={POLICY_LINK}>contact page</Link>
          {CONTACT_EMAIL && (
            <>
              {" "}or by email at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className={POLICY_LINK}>{CONTACT_EMAIL}</a>
            </>
          )}
          . We may update this policy; the date above shows the latest version.
        </p>
      </PolicySection>
    </article>
  );
}

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <p className="font-mono text-sm text-zinc-500">404</p>
      <h1 className="mt-2 font-editorial text-2xl font-semibold text-zinc-900">Page not found</h1>
      <p className="mt-2 text-sm text-zinc-600">This page doesn&rsquo;t exist. Try one of the tools instead:</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
        <Link to="/" className="rounded-md bg-zinc-900 px-3.5 py-1.5 font-medium text-white hover:bg-zinc-800">
          AI Checker &amp; Humanizer
        </Link>
        <Link
          to="/plagiarism-checker"
          className="rounded-md border border-stone-300 bg-white px-3.5 py-1.5 font-medium text-zinc-800 hover:bg-stone-50"
        >
          Plagiarism Checker
        </Link>
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-stone-200">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          <span className="font-medium text-zinc-700">{SITE_NAME}</span>: a free AI checker, AI humanizer and
          plagiarism checker. Your text is never stored.
        </p>
        <nav aria-label="Footer" className="-mx-2 flex flex-wrap sm:mx-0 sm:gap-x-4 sm:gap-y-1">
          {[
            ["/", "AI Checker"],
            ["/ai-detector", "AI Detector"],
            ["/ai-humanizer", "AI Humanizer"],
            ["/plagiarism-checker", "Plagiarism Checker"],
            ["/guides", "Guides"],
            ["/about", "About"],
            ["/contact", "Contact"],
            ["/terms", "Terms"],
            ["/privacy", "Privacy"],
          ].map(([to, label]) => (
            <Link
              key={to}
              to={to}
              className="inline-flex min-h-10 items-center px-2 hover:text-zinc-900 sm:min-h-0 sm:px-0"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
