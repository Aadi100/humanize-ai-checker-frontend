import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "../router";
import { sendContactMessage } from "../api/client";
import { GUIDES, GUIDES_BY_PATH } from "../content/guides";
import { ADSENSE_ENABLED, CONTACT_EMAIL, SITE_OWNER } from "../config";
import { SITE_NAME } from "../seo/site";
import { PRIMARY_BTN } from "../ui";

const PROSE = "max-w-3xl space-y-6 py-2 text-[15px] leading-relaxed text-zinc-700";
const H1 = "font-editorial text-2xl font-semibold tracking-tight text-zinc-900 sm:text-[28px]";
const H2 = "font-editorial text-lg font-semibold text-zinc-900 sm:text-xl";
const LINK = "font-medium text-zinc-900 underline decoration-stone-300 underline-offset-2 hover:decoration-zinc-900";

export const LAST_UPDATED = "8 December 2026";

function Breadcrumbs({ trail }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-zinc-500">
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.to ? (
              <Link to={item.to} className="hover:text-zinc-900">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Section({ title, children }) {
  return (
    <section className="space-y-2">
      <h2 className={H2}>{title}</h2>
      {children}
    </section>
  );
}

// --- About -------------------------------------------------------------------

export function AboutPage() {
  return (
    <article className={PROSE}>
      <h1 className={H1}>About {SITE_NAME}</h1>
      <p>
        {SITE_NAME} is a free set of writing tools run by <strong>{SITE_OWNER}</strong>. It helps students, writers
        and professionals check drafts for AI writing patterns, improve how their writing reads, and make sure sources
        are properly quoted and cited.
      </p>

      <Section title="What the tools do">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The <Link to="/" className={LINK}>AI checker</Link> scores your text with a trained AI-detection
            model and highlights the passages that read as AI-written.
          </li>
          <li>
            The <Link to="/" className={LINK}>humanizer</Link> rewrites stiff, repetitive text so it reads more
            naturally, while keeping your facts and paragraphs.
          </li>
          <li>
            The <Link to="/plagiarism-checker" className={LINK}>plagiarism checker</Link> compares an essay with
            reference texts or the web and highlights exact and near-exact matches with their sources.
          </li>
          <li>
            Our <Link to="/guides" className={LINK}>writing guides</Link> explain how AI detectors work, how to
            paraphrase without plagiarising and how to cite sources.
          </li>
        </ul>
      </Section>

      <Section title="What we believe">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Honesty about limits.</strong> No AI detector can prove who wrote a text, ours included. We show
            the reasons behind every score so you can judge for yourself.
          </li>
          <li>
            <strong>Integrity first.</strong> The tools are for improving your own work. Follow your school’s,
            employer’s or publisher’s rules on AI and citation, and disclose AI help where it’s required.
          </li>
          <li>
            <strong>Privacy.</strong> Your text is processed in memory and never stored. See the{" "}
            <Link to="/privacy" className={LINK}>privacy policy</Link>.
          </li>
          <li>
            <strong>Free to use.</strong> There is no sign-up and no paywall.
            {ADSENSE_ENABLED && " The site is kept free by advertising."}
          </li>
        </ul>
      </Section>

      <Section title="Get in touch">
        <p>
          Found a bug, have an idea or a question? <Link to="/contact" className={LINK}>Contact us</Link>; we read
          every message.
        </p>
      </Section>
    </article>
  );
}

// --- Contact -----------------------------------------------------------------

const FIELD =
  "block w-full rounded-md border border-stone-300 bg-white px-3 py-2.5 text-base text-zinc-900 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 sm:text-sm";

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [error, setError] = useState("");

  const update = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    if (form.message.trim().length < 10) {
      setError("Please write a message of at least 10 characters.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      await sendContactMessage(form);
      setStatus("sent");
    } catch (err) {
      setError(err.message || "Couldn’t send your message. Please try again later.");
      setStatus("idle");
    }
  }

  return (
    <article className={PROSE}>
      <h1 className={H1}>Contact us</h1>
      <p>
        Questions, bug reports, feature ideas and feedback are all welcome. {SITE_NAME} is run by {SITE_OWNER}.
        {CONTACT_EMAIL && (
          <>
            {" "}You can also email us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
              {CONTACT_EMAIL}
            </a>
            .
          </>
        )}
      </p>

      {status === "sent" ? (
        <div role="status" className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-medium">Thanks, your message has been sent.</p>
            <p className="mt-1 text-sm">
              {form.email ? "We’ll reply to the email address you gave." : "You didn’t leave an email, so we can’t reply directly, but we’ll read it."}
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-lg border border-stone-200 bg-white p-4 sm:p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-zinc-800">Name (optional)</span>
              <input type="text" value={form.name} onChange={update("name")} maxLength={100} autoComplete="name" className={FIELD} />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-zinc-800">Email (optional, for a reply)</span>
              <input type="email" value={form.email} onChange={update("email")} maxLength={254} autoComplete="email" className={FIELD} />
            </label>
          </div>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-zinc-800">Message</span>
            <textarea
              value={form.message}
              onChange={update("message")}
              required
              minLength={10}
              maxLength={5000}
              rows={6}
              className={FIELD}
            />
          </label>
          {/* Honeypot: hidden from people, filled in by many spam bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Website
              <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={update("website")} />
            </label>
          </div>
          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-zinc-500">
              We keep messages for up to 12 months. See the <Link to="/privacy" className={LINK}>privacy policy</Link>.
            </p>
            <button type="submit" disabled={status === "sending"} className={`${PRIMARY_BTN} w-full sm:w-auto`}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </div>
        </form>
      )}
    </article>
  );
}

// --- Terms -------------------------------------------------------------------

export function TermsPage() {
  return (
    <article className={PROSE}>
      <div>
        <h1 className={H1}>Terms of Use</h1>
        <p className="mt-1.5 text-sm text-zinc-500">Last updated: {LAST_UPDATED}</p>
      </div>
      <p>
        These terms apply to your use of {SITE_NAME} (the “site”), run by {SITE_OWNER}. By using the site you agree
        to them. If you don’t agree, please don’t use the site.
      </p>

      <Section title="Using the tools">
        <p>
          The AI checker, humanizer, plagiarism checker and guides are provided free of charge for lawful,
          personal, educational and professional use. You may not use the site to break the law, to infringe anyone’s
          rights, to send automated or excessive requests, or to attempt to disrupt or gain unauthorised access to the
          service.
        </p>
      </Section>

      <Section title="Academic and professional integrity">
        <p>
          You are responsible for how you use the results. Follow the rules of your school, employer or publisher on
          AI tools, citation and original work, and disclose AI assistance where those rules require it. Don’t use
          the site to deceive teachers, examiners, employers or readers, for example by passing off someone else’s
          work as your own.
        </p>
      </Section>

      <Section title="No guarantee of accuracy">
        <p>
          AI detection and plagiarism checking are estimates based on patterns and available sources. Results can be
          wrong in both directions: human writing can be flagged and copied or AI-written text can be missed. Don’t
          rely on a result as proof of anything, and never use it as the only basis for a decision about another
          person.
        </p>
      </Section>

      <Section title="Your content">
        <p>
          You keep all rights to the text you paste or upload. You must have the right to use it. We process it only
          to give you a result and don’t store it, as described in the{" "}
          <Link to="/privacy" className={LINK}>privacy policy</Link>. Some features send text to third-party providers
          to work; the privacy policy explains which.
        </p>
      </Section>

      <Section title="Third-party services and links">
        <p>
          The site may link to other websites, for example plagiarism sources found on the web
          {ADSENSE_ENABLED ? ", and shows advertising provided by Google" : ""}. We aren’t responsible for the content
          or practices of third-party sites and services.
        </p>
      </Section>

      <Section title="Availability and liability">
        <p>
          The site is provided “as is” and “as available”, without warranties of any kind. We may change, limit or
          stop any feature at any time. To the fullest extent permitted by law, {SITE_OWNER} is not liable for any
          loss or damage arising from your use of, or inability to use, the site or its results.
        </p>
      </Section>

      <Section title="Changes and contact">
        <p>
          We may update these terms; the date above shows the latest version. Questions? Use the{" "}
          <Link to="/contact" className={LINK}>contact page</Link>.
        </p>
      </Section>
    </article>
  );
}

// --- Guides ------------------------------------------------------------------

function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}

export function GuideList({ heading = "Writing guides", headingLevel = "h2" }) {
  const Heading = headingLevel;
  return (
    <section aria-label={heading} className="space-y-4">
      {heading && <Heading className={H2}>{heading}</Heading>}
      <ul className="grid gap-4 sm:grid-cols-3">
        {GUIDES.map((guide) => (
          <li key={guide.path}>
            <Link
              to={guide.path}
              className="group flex h-full flex-col justify-between gap-3 rounded-lg border border-stone-200 bg-white p-4 transition hover:border-zinc-400"
            >
              <span>
                <span className="block text-sm font-semibold text-zinc-900">{guide.navTitle}</span>
                <span className="mt-1 block text-sm leading-relaxed text-zinc-600">{guide.summary}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 group-hover:text-zinc-900">
                {guide.readingMinutes} min read <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function GuidesIndexPage({ route }) {
  return (
    <div className="space-y-6 py-2">
      <Breadcrumbs trail={[{ label: "Home", to: "/" }, { label: "Guides" }]} />
      <div className="max-w-3xl">
        <h1 className={H1}>{route.h1}</h1>
        <p className="mt-1.5 text-[15px] leading-relaxed text-zinc-600">{route.intro}</p>
      </div>
      <GuideList heading="" />
    </div>
  );
}

function Block({ block }) {
  if (block.h2) return <h2 className={`${H2} pt-2`}>{block.h2}</h2>;
  if (block.p) return <p>{block.p}</p>;
  if (block.ul)
    return (
      <ul className="list-disc space-y-2 pl-5">
        {block.ul.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  if (block.ol)
    return (
      <ol className="list-decimal space-y-2 pl-5">
        {block.ol.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    );
  if (block.example)
    return (
      <figure className="rounded-lg border border-stone-200 bg-white p-4">
        <figcaption className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{block.example.label}</figcaption>
        <blockquote className="mt-2 whitespace-pre-line text-[15px] text-zinc-800">{block.example.text}</blockquote>
      </figure>
    );
  if (block.note)
    return <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-950">{block.note}</p>;
  return null;
}

export function GuidePage({ path }) {
  const guide = GUIDES_BY_PATH[path];
  if (!guide) return null;
  const others = GUIDES.filter((g) => g.path !== path);
  return (
    <div className="space-y-10 py-2">
      <article className={PROSE}>
        <Breadcrumbs trail={[{ label: "Home", to: "/" }, { label: "Guides", to: "/guides" }, { label: guide.navTitle }]} />
        <header>
          <h1 className={H1}>{guide.title}</h1>
          <p className="mt-2 text-sm text-zinc-500">
            By {SITE_NAME} · <time dateTime={guide.published}>{formatDate(guide.published)}</time> ·{" "}
            {guide.readingMinutes} min read
          </p>
        </header>
        {guide.body.map((block, i) => (
          <Block key={i} block={block} />
        ))}
        <aside className="rounded-lg border border-stone-200 bg-white p-4 text-sm">
          <p className="font-medium text-zinc-900">Try the free tools</p>
          <p className="mt-1 text-zinc-600">
            Check a draft with the <Link to="/" className={LINK}>AI checker</Link> or compare it with your sources in
            the <Link to="/plagiarism-checker" className={LINK}>plagiarism checker</Link>.
          </p>
        </aside>
      </article>
      <section aria-label="More guides" className="space-y-4">
        <h2 className={H2}>More guides</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {others.map((g) => (
            <li key={g.path}>
              <Link to={g.path} className="block rounded-lg border border-stone-200 bg-white p-4 transition hover:border-zinc-400">
                <span className="block text-sm font-semibold text-zinc-900">{g.navTitle}</span>
                <span className="mt-1 block text-sm text-zinc-600">{g.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
