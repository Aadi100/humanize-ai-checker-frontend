// Single source of truth for page metadata. Imported by the React app (client-side
// navigation) and by scripts/prerender.mjs (static HTML generation at build time).
// Plain ESM with no JSX so Node can import it directly.

import { GUIDES } from "../content/guides.js";
import { AI_DETECTOR_FAQ, AI_HUMANIZER_FAQ } from "../content/landing.js";

export const SITE_NAME = "Humanizer & AI Checker";
export const THEME_COLOR = "#FAF9F6";
export const OG_IMAGE_PATH = "/og-image.png";
export const OG_IMAGE_ALT = "Humanizer & AI Checker: free AI checker, AI humanizer and plagiarism checker";

const HOME_FAQ = [
  {
    q: "How does the AI checker work?",
    a: "Your text is scored by a neural detection model running on our server: an open-source DeBERTa-v3 classifier (desklib/ai-text-detector) trained on the RAID benchmark of human and AI-written text. It gives the probability that the whole text is AI-written, and scores passages of a few sentences each so you can see which parts look generated. It works best on English texts of 100 words or more.",
  },
  {
    q: "Can any AI detector prove that text was written by AI?",
    a: "No. Every AI detector, including this one, estimates likelihood, and human writing can be flagged by mistake, especially formal or formulaic writing. Use the score as a guide for editing, not as proof.",
  },
  {
    q: "What does the AI humanizer change?",
    a: "It sends your text to the DeepSeek language model with instructions to rewrite it in the tone and strength you choose, keeping every fact, name, number and citation, the same language and your paragraph breaks. The result is then scored again by the detection model so you can compare before and after.",
  },
  {
    q: "Can I use the humanizer for school or work?",
    a: "Use it to improve your own writing, and follow the rules of your school, employer or publisher. Many allow AI help with grammar or style but require you to disclose it. Rewriting text to hide AI use where disclosure is required is dishonest, so don’t use this or any other tool for that.",
  },
  {
    q: "Is it free, and do I need an account?",
    a: "Yes, it is free and there is no sign-up. You can check or rewrite up to 15,000 characters at a time.",
  },
  {
    q: "Is my text stored?",
    a: "No. Your text is analysed in memory and is not saved. We only keep anonymous usage counts such as the number of checks and word counts. See the privacy page for details.",
  },
];

const PLAGIARISM_FAQ = [
  {
    q: "How does the plagiarism checker find matches?",
    a: "Your essay is split into sentences, and each sentence is compared with the sources you provide. It counts overlapping three-word sequences and in-order word runs, which catches exact copies, near-exact copies with a few words swapped, and partial overlaps. Each match links back to its source.",
  },
  {
    q: "What can I compare my essay against?",
    a: "You can paste or upload up to three reference texts, such as an article, a textbook passage or another essay, as .txt or .md files. When web search is available, the checker also searches the web for your essay’s most distinctive sentences and compares them with matching pages.",
  },
  {
    q: "Is this a free plagiarism checker for students?",
    a: "Yes. It is free, needs no account, and works on essays up to 15,000 characters. It is a quick way to check your work before you submit it.",
  },
  {
    q: "Does a high similarity score mean I plagiarised?",
    a: "Not necessarily. Quotations, cited passages, common phrases and your own earlier work can all match. The report shows exactly which sentences matched which source, so you can add citations or rewrite in your own words where needed.",
  },
  {
    q: "Are my essay and reference texts saved?",
    a: "No. Essays and reference texts are only held in memory while the check runs. They are never stored or added to a database.",
  },
];

export const ROUTES = {
  "/": {
    key: "humanize",
    path: "/",
    title: "Free AI Checker & AI Humanizer — Detect and Rewrite AI Text",
    description:
      "Check text for AI writing with a trained detection model, see which passages look AI-written, then humanize it in your chosen tone. Free, no sign-up, and your text is never stored.",
    h1: "Free AI Checker & AI Humanizer",
    intro:
      "Paste a draft to see which sentences read as AI-generated and why, then rewrite it to sound natural without changing your facts.",
    faq: HOME_FAQ,
    app: {
      name: "AI Checker & AI Humanizer",
      category: "UtilitiesApplication",
      features: [
        "AI writing detection with a trained DeBERTa-v3 model",
        "Passage-level highlighting of AI-written sections",
        "AI text humanizer with tone and strength controls",
        "Before and after AI score comparison",
      ],
    },
  },
  "/ai-detector": {
    key: "humanize",
    variant: "detector",
    path: "/ai-detector",
    title: "Free AI Detector: Check if Text Was Written by AI",
    description:
      "Free AI content detector. Paste your text to see the probability it was written by ChatGPT or another AI, with passage-by-passage highlighting. No sign-up, text never stored.",
    h1: "Free AI Detector",
    intro:
      "Find out whether text was written by AI. A trained detection model scores the whole text and highlights the passages that look generated.",
    faq: AI_DETECTOR_FAQ,
    breadcrumb: "AI Detector",
    app: {
      name: "AI Content Detector",
      category: "UtilitiesApplication",
      features: [
        "Probability that text was written by AI",
        "Passage-level highlighting of generated sections",
        "DeBERTa-v3 model trained on the RAID benchmark",
        "No sign-up and no text stored",
      ],
    },
  },
  "/ai-humanizer": {
    key: "humanize",
    variant: "humanizer",
    path: "/ai-humanizer",
    title: "Free AI Humanizer: Rewrite AI Text in Your Own Voice",
    description:
      "Free AI humanizer that rewrites stiff, AI-sounding text so it reads naturally. Choose tone and strength, keep your facts, and see the AI score before and after. No sign-up.",
    h1: "Free AI Humanizer",
    intro:
      "Rewrite AI-sounding text so it reads like a person wrote it. Pick a tone and strength, keep every fact, and compare the AI score before and after.",
    faq: AI_HUMANIZER_FAQ,
    breadcrumb: "AI Humanizer",
    app: {
      name: "AI Text Humanizer",
      category: "UtilitiesApplication",
      features: [
        "Natural, casual, professional and academic tones",
        "Light, medium and strong rewrite strength",
        "Keeps facts, names, numbers and citations",
        "Before and after AI score comparison",
      ],
    },
  },
  "/plagiarism-checker": {
    key: "plagiarism",
    path: "/plagiarism-checker",
    title: "Free Plagiarism Checker — Compare Essays to Sources & the Web",
    description:
      "Free plagiarism and similarity checker for students. Find exact and near-exact matches against your reference texts or the web, with highlighted sentences and source links.",
    h1: "Free Plagiarism Checker",
    intro:
      "Compare your essay with reference texts or the web. Exact, near-exact and partial matches are highlighted sentence by sentence, with links to each source.",
    faq: PLAGIARISM_FAQ,
    breadcrumb: "Plagiarism Checker",
    app: {
      name: "Plagiarism & Similarity Checker",
      category: "EducationalApplication",
      features: [
        "Exact and near-exact sentence matching",
        "Compare against up to three reference texts",
        "Optional web source search with links",
        "Per-source similarity percentages",
      ],
    },
  },
  "/privacy": {
    key: "privacy",
    path: "/privacy",
    title: `Privacy Policy | ${SITE_NAME}`,
    description:
      "How Humanizer & AI Checker handles your data: text is processed in memory and never stored, and usage statistics are anonymous.",
    h1: "Privacy Policy",
    breadcrumb: "Privacy Policy",
  },
  "/about": {
    key: "about",
    path: "/about",
    title: `About Us | ${SITE_NAME}`,
    description:
      "Who runs Humanizer & AI Checker, what the free AI checker, humanizer and plagiarism checker are for, and the principles behind them.",
    h1: "About Humanizer & AI Checker",
    breadcrumb: "About",
  },
  "/contact": {
    key: "contact",
    path: "/contact",
    title: `Contact Us | ${SITE_NAME}`,
    description: "Send a question, bug report or feedback about Humanizer & AI Checker.",
    h1: "Contact us",
    breadcrumb: "Contact",
  },
  "/terms": {
    key: "terms",
    path: "/terms",
    title: `Terms of Use | ${SITE_NAME}`,
    description: "The terms for using the free AI checker, AI humanizer and plagiarism checker.",
    h1: "Terms of Use",
    breadcrumb: "Terms of Use",
  },
  "/guides": {
    key: "guides",
    path: "/guides",
    title: `Writing Guides: AI Detection, Plagiarism & Citations | ${SITE_NAME}`,
    description:
      "Free guides on how AI detectors work, humanizing AI text, AI detector false positives, paraphrasing without plagiarism and citing sources.",
    h1: "Writing guides",
    intro: "Practical guides to writing honestly and well with sources and AI tools.",
    breadcrumb: "Guides",
  },
  ...Object.fromEntries(
    GUIDES.map((guide) => [
      guide.path,
      {
        key: "guide",
        path: guide.path,
        title: guide.title,
        description: guide.description,
        h1: guide.title,
        breadcrumb: guide.navTitle,
        parent: { name: "Guides", path: "/guides" },
        article: { published: guide.published, modified: guide.modified || guide.published },
      },
    ])
  ),
};

export const NOT_FOUND = {
  key: "notFound",
  path: "/404",
  title: `Page not found | ${SITE_NAME}`,
  description: "The page you were looking for doesn't exist.",
  h1: "Page not found",
  noindex: true,
};

export function normalizePath(pathname) {
  if (!pathname) return "/";
  const clean = pathname.split(/[?#]/)[0].replace(/\/index\.html$/, "/").replace(/\.html$/, "");
  const trimmed = clean.length > 1 ? clean.replace(/\/+$/, "") : clean;
  return trimmed || "/";
}

export function resolveRoute(pathname) {
  return ROUTES[normalizePath(pathname)] || NOT_FOUND;
}

export function absoluteUrl(siteUrl, path) {
  if (!siteUrl) return "";
  return `${siteUrl}${path === "/" ? "/" : path}`;
}

// --- Head generation (used at build time) -----------------------------------

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function jsonLdScript(data) {
  // Escape "<" so content can never close the script element.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

export function buildStructuredData(route, siteUrl, contactEmail = "") {
  const graph = [];
  const pageUrl = absoluteUrl(siteUrl, route.path);
  const homeUrl = absoluteUrl(siteUrl, "/");

  const orgNode = {
    "@type": "Organization",
    ...(homeUrl ? { "@id": `${homeUrl}#organization` } : {}),
    name: SITE_NAME,
    ...(homeUrl ? { url: homeUrl } : {}),
    ...(siteUrl ? { logo: { "@type": "ImageObject", url: `${siteUrl}/icon-512.png`, width: 512, height: 512 } } : {}),
    ...(contactEmail
      ? { email: contactEmail, contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: contactEmail } }
      : {}),
  };
  const orgRef = homeUrl ? { "@id": `${homeUrl}#organization` } : orgNode;

  if (route.path === "/") {
    graph.push(orgNode);
    graph.push({
      "@type": "WebSite",
      ...(homeUrl ? { "@id": `${homeUrl}#website` } : {}),
      name: SITE_NAME,
      ...(homeUrl ? { url: homeUrl } : {}),
      inLanguage: "en",
      publisher: orgRef,
    });
  }

  if (route.app) {
    graph.push({
      "@type": "WebApplication",
      name: route.app.name,
      ...(pageUrl ? { url: pageUrl } : {}),
      description: route.description,
      applicationCategory: route.app.category,
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      featureList: route.app.features,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    });
  }

  if (route.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: route.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }

  if (route.article) {
    graph.push({
      "@type": "Article",
      headline: route.title,
      description: route.description,
      ...(pageUrl ? { url: pageUrl, mainEntityOfPage: pageUrl } : {}),
      datePublished: route.article.published,
      dateModified: route.article.modified,
      inLanguage: "en",
      author: orgNode,
      publisher: orgNode,
      ...(siteUrl ? { image: `${siteUrl}${OG_IMAGE_PATH}` } : {}),
    });
  }

  if (route.breadcrumb && siteUrl) {
    const trail = [{ name: "Home", item: homeUrl }];
    if (route.parent) trail.push({ name: route.parent.name, item: absoluteUrl(siteUrl, route.parent.path) });
    trail.push({ name: route.breadcrumb, item: pageUrl });
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: trail.map((entry, i) => ({ "@type": "ListItem", position: i + 1, ...entry })),
    });
  }

  return graph.length ? { "@context": "https://schema.org", "@graph": graph } : null;
}

export function buildHeadTags(route, siteUrl, contactEmail = "") {
  const pageUrl = route.noindex ? "" : absoluteUrl(siteUrl, route.path);
  const imageUrl = siteUrl ? `${siteUrl}${OG_IMAGE_PATH}` : "";
  const robots = route.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1";

  const tags = [
    `<title>${escapeAttr(route.title)}</title>`,
    `<meta name="description" content="${escapeAttr(route.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
  ];
  if (pageUrl) tags.push(`<link rel="canonical" href="${escapeAttr(pageUrl)}" />`);

  tags.push(
    `<meta property="og:type" content="${route.article ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />`,
    `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
    `<meta property="og:locale" content="en_US" />`
  );
  if (pageUrl) tags.push(`<meta property="og:url" content="${escapeAttr(pageUrl)}" />`);
  if (imageUrl) {
    tags.push(
      `<meta property="og:image" content="${escapeAttr(imageUrl)}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${escapeAttr(OG_IMAGE_ALT)}" />`
    );
  }
  tags.push(
    `<meta name="twitter:card" content="${imageUrl ? "summary_large_image" : "summary"}" />`,
    `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`
  );
  if (imageUrl) tags.push(`<meta name="twitter:image" content="${escapeAttr(imageUrl)}" />`);

  const structured = route.noindex ? null : buildStructuredData(route, siteUrl, contactEmail);
  if (structured) tags.push(jsonLdScript(structured));

  return tags.join("\n    ");
}

// --- Client-side head updates (used on in-app navigation) -------------------

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export function applyHead(route, siteUrl) {
  if (typeof document === "undefined") return;
  document.title = route.title;
  setMeta('meta[name="description"]', "content", route.description);
  setMeta('meta[property="og:title"]', "content", route.title);
  setMeta('meta[property="og:description"]', "content", route.description);
  setMeta('meta[name="twitter:title"]', "content", route.title);
  setMeta('meta[name="twitter:description"]', "content", route.description);
  setMeta('meta[name="robots"]', "content", route.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1");
  const pageUrl = route.noindex ? "" : absoluteUrl(siteUrl, route.path);
  if (pageUrl) {
    setMeta('link[rel="canonical"]', "href", pageUrl);
    setMeta('meta[property="og:url"]', "content", pageUrl);
  }
}
