// Long-form guides. Plain data (no JSX) so both the app and the prerender script can use it.
// Block types: { h2 }, { p }, { ul: [] }, { ol: [] }, { example: { label, text } }, { note }.

export const GUIDES = [
  {
    path: "/guides/how-ai-detectors-work",
    title: "How AI Detectors Work, and Why They Get It Wrong",
    navTitle: "How AI detectors work",
    description:
      "What AI writing detectors actually measure, why they flag human writing by mistake, and how to use an AI score responsibly on your own drafts.",
    summary:
      "What detectors measure, why false positives happen, and how to read a score without treating it as proof.",
    published: "2026-12-07",
    readingMinutes: 7,
    body: [
      {
        p: "AI detectors promise to tell you whether a piece of writing came from a person or a language model. In practice they estimate likelihood from patterns in the text, and those patterns overlap a lot with ordinary human writing. Knowing what a detector measures makes its score far more useful, and far less scary.",
      },
      { h2: "What an AI detector actually measures" },
      {
        p: "No detector can see how a text was written. It only sees the finished words. Most tools combine some of the following signals:",
      },
      {
        ul: [
          "Predictability (often called perplexity). Language models write by picking likely next words, so their text tends to be very predictable. A detector checks how surprising each word is compared with what a model would expect.",
          "Burstiness. People naturally mix short sentences with long ones. AI text often keeps sentence length and structure very even, which shows up as low variation.",
          "Stock phrases. Models overuse certain expressions, such as “delve into”, “a testament to”, “plays a crucial role” and “in today’s fast-paced world”.",
          "Formal transitions and repeated openings. Paragraph after paragraph starting with “Furthermore,” or “Moreover,” is a common pattern in generated text.",
          "Trained classifiers. Some detectors use a neural network trained on examples of human and AI writing and output a probability.",
        ],
      },
      {
        p: "Each signal is only a hint. A careful human writer can produce predictable, evenly paced text, and an edited AI draft can look varied and personal.",
      },
      { h2: "Why detectors flag human writing" },
      {
        p: "False positives, where human writing is labelled as AI, are the biggest problem with AI detection. They happen most often with:",
      },
      {
        ul: [
          "Non-native English writing. A 2023 Stanford study (Liang et al., published in the journal Patterns) found that several popular detectors labelled more than half of a set of human-written TOEFL essays as AI-generated, because simpler vocabulary looks “predictable”.",
          "Formal and formulaic writing, such as lab reports, legal text, abstracts and five-paragraph essays that follow a template.",
          "Short texts. With only a few sentences there is too little evidence, so scores swing widely.",
          "Lists, definitions and technical explanations, where there are only a few natural ways to say something.",
        ],
      },
      {
        p: "Detectors also miss AI text that has been edited, mixed with human writing or prompted to vary its style. Even OpenAI withdrew its own AI text classifier in July 2023, citing its low rate of accuracy.",
      },
      { h2: "What an AI score really means" },
      {
        p: "A score of 80% does not mean that 80% of the text was written by AI, and it does not mean there is an 80% chance someone cheated. It means the text shares many of the patterns the tool associates with AI writing. Treat it like a spell checker’s suggestion: a prompt to look more closely, never proof on its own.",
      },
      {
        note: "No AI detector, including the one on this site, can prove who wrote a text. Decisions about academic integrity should never rest on a detector score alone.",
      },
      { h2: "How to use an AI checker responsibly" },
      {
        ol: [
          "Check your own drafts, not other people’s work behind their backs.",
          "Look at which passages were flagged and reread them. Repetitive openings, stock phrases and very even sentences usually make writing weaker anyway, so fixing them improves the text for human readers too.",
          "Follow your school’s, employer’s or publisher’s policy on AI tools. Many allow AI for brainstorming or grammar but require you to say so.",
          "Keep evidence of your process: outlines, notes, earlier drafts and document version history.",
          "If you used AI in a way your policy allows, disclose it. Rewriting text so that it hides AI use where disclosure is required is dishonest, whatever tool you use.",
        ],
      },
      { h2: "If your work is wrongly flagged" },
      {
        ul: [
          "Stay calm and ask which tool was used and what score it gave.",
          "Share your drafts, notes and version history. Google Docs and Microsoft Word both keep detailed edit histories.",
          "Offer to explain your work or answer questions about it in person. Knowing your sources and reasoning is strong evidence.",
          "Point to the published research on false positives, including the bias against non-native writers.",
        ],
      },
      { h2: "How the checker on this site works" },
      {
        p: "Our AI checker doesn’t use a hand-made list of phrases. It runs an open-source neural classifier, desklib/ai-text-detector (DeBERTa-v3-large, trained on the RAID benchmark of human and machine-written text across many AI models and domains), on our own server. Long texts are scored in sections, and passages of a few sentences are scored separately so you can see which parts look generated. It is trained on English and is most reliable on 100 words or more. Like every detector, it estimates; it doesn’t prove.",
      },
    ],
  },
  {
    path: "/guides/paraphrasing-vs-plagiarism",
    title: "Paraphrasing vs Plagiarism: How to Use Sources the Right Way",
    navTitle: "Paraphrasing vs plagiarism",
    description:
      "Learn where paraphrasing ends and plagiarism begins, with examples of patchwriting, a proper paraphrase, and when to quote, paraphrase or summarise.",
    summary: "Where paraphrasing ends and plagiarism begins, with worked examples.",
    published: "2026-12-07",
    readingMinutes: 6,
    body: [
      {
        p: "Using other people’s ideas is a normal and necessary part of writing. Plagiarism is presenting those ideas or words as your own. The line between a fair paraphrase and plagiarism is clearer than many students think, and staying on the right side of it takes a simple routine.",
      },
      { h2: "What counts as plagiarism" },
      {
        ul: [
          "Copying text word for word without quotation marks and a citation.",
          "Patchwriting: keeping the source’s sentence structure and swapping in synonyms.",
          "Paraphrasing an idea correctly but leaving out the citation.",
          "Mosaic plagiarism: stitching together phrases from several sources into one paragraph.",
          "Reusing your own earlier assignment without permission (self-plagiarism).",
          "Submitting work written by someone else, or by an AI tool where that isn’t allowed, as your own.",
        ],
      },
      {
        p: "Notice that a citation is needed whenever the idea comes from someone else, even if every word is your own. Rewording is not a substitute for citing.",
      },
      { h2: "Patchwriting vs a real paraphrase" },
      {
        p: "Here is a short passage from an imaginary source, followed by two attempts to use it.",
      },
      {
        example: {
          label: "Original source (Rivera, 2021)",
          text: "Urban trees lower summer street temperatures by several degrees, mainly by shading pavement and releasing water vapour through their leaves.",
        },
      },
      {
        example: {
          label: "Patchwriting: still plagiarism",
          text: "City trees reduce summertime street temperatures by a few degrees, chiefly by shading roads and giving off water vapour through their leaves.",
        },
      },
      {
        p: "Every clause lines up with the original, in the same order, with synonyms swapped in. Even with a citation, most instructors treat this as plagiarism because the structure and wording are borrowed. A plagiarism checker will usually flag it as a near-exact match.",
      },
      {
        example: {
          label: "A proper paraphrase",
          text: "Rivera (2021) explains that streets stay noticeably cooler in summer where trees are planted, because leaves block sunlight from reaching the pavement and cool the air as they release moisture.",
        },
      },
      {
        p: "The idea is the same, but the sentence is built differently, in the writer’s own words, and the source is credited.",
      },
      { h2: "A simple routine for paraphrasing" },
      {
        ol: [
          "Read the passage until you understand it well enough to explain it to a friend.",
          "Close or cover the source.",
          "Write the idea from memory, in your own words and your own sentence structure.",
          "Compare with the original. If any distinctive phrase survived, put it in quotation marks or rewrite it.",
          "Add the citation immediately, before you move on.",
        ],
      },
      { h2: "Quote, paraphrase or summarise?" },
      {
        ul: [
          "Quote when the exact wording matters: a definition, a striking phrase, or something you are going to analyse closely. Use quotation marks and a page number.",
          "Paraphrase when the idea matters more than the wording, and you want it to flow with your own writing.",
          "Summarise when you need the main point of a longer passage, chapter or study in a sentence or two.",
        ],
      },
      { h2: "What doesn’t need a citation" },
      {
        p: "Common knowledge, such as widely known facts that appear in many general sources (for example, that water boils at 100 °C at sea level), doesn’t need a citation. Your own ideas, analysis and results don’t either. When you are unsure, cite: it costs nothing and protects you.",
      },
      { h2: "Synonym tools and AI rewriters don’t fix plagiarism" },
      {
        p: "Article spinners and AI rewriters can change the words of a passage, but the ideas still belong to the original author, and a reworded copy without a citation is still plagiarism. Use rewriting tools to improve your own writing, and always cite the sources behind your ideas.",
      },
      { h2: "Check your work before you submit" },
      {
        p: "Run your essay through a plagiarism checker together with the sources you used. Exact and near-exact matches show where you need quotation marks, a citation or a genuine rewrite. A high similarity score isn’t automatically a problem if the matching parts are properly quoted and cited.",
      },
    ],
  },
  {
    path: "/guides/how-to-cite-sources",
    title: "How to Cite Sources: APA, MLA and Chicago Basics",
    navTitle: "How to cite sources",
    description:
      "A quick guide to citing sources in APA 7, MLA 9 and Chicago style, with in-text citation and reference examples for journal articles, books and web pages.",
    summary: "In-text citations and reference entries in APA, MLA and Chicago, with examples.",
    published: "2026-12-07",
    readingMinutes: 7,
    body: [
      {
        p: "Citations tell your reader where an idea or quotation came from, so they can check it and so the original author gets credit. Every citation style has two parts: a short in-text citation where you use the source, and a full entry in a list at the end. This guide covers the three styles students meet most often. Always check which style and edition your instructor or publisher wants.",
      },
      { h2: "What needs a citation" },
      {
        ul: [
          "Direct quotations.",
          "Paraphrases and summaries of someone else’s ideas, findings or arguments.",
          "Statistics, data, images, charts and tables you did not create.",
          "Specific facts that are not common knowledge.",
        ],
      },
      { h2: "APA style (7th edition)" },
      {
        p: "APA is common in psychology, education, business and the social sciences. It uses author and year in the text.",
      },
      {
        ul: [
          "In-text, paraphrase: (Rivera, 2021) or Rivera (2021) found that…",
          "In-text, quotation: (Rivera, 2021, p. 47)",
          "Two authors: (Rivera & Chen, 2021). Three or more: (Rivera et al., 2021)",
        ],
      },
      {
        example: {
          label: "APA reference list examples",
          text: "Journal article: Rivera, M., & Chen, L. (2021). Street trees and summer heat in dense cities. Journal of Urban Ecology, 12(3), 45–67. https://doi.org/10.1234/example\nBook: Rivera, M. (2019). Cooler cities: Designing streets for a warmer climate. Greenway Press.\nWeb page: Chen, L. (2022, June 3). How much do trees cool a street? City Climate Blog. https://example.com/trees-cool-streets",
        },
      },
      { h2: "MLA style (9th edition)" },
      {
        p: "MLA is common in English, languages and the humanities. It uses the author’s surname and page number in the text, with no comma between them.",
      },
      {
        ul: [
          "In-text: (Rivera 47) or Rivera argues that… (47)",
          "Two authors: (Rivera and Chen 47). Three or more: (Rivera et al. 47)",
          "The list at the end is called Works Cited.",
        ],
      },
      {
        example: {
          label: "MLA Works Cited examples",
          text: "Journal article: Rivera, Maria, and Li Chen. “Street Trees and Summer Heat in Dense Cities.” Journal of Urban Ecology, vol. 12, no. 3, 2021, pp. 45–67, https://doi.org/10.1234/example.\nBook: Rivera, Maria. Cooler Cities: Designing Streets for a Warmer Climate. Greenway Press, 2019.\nWeb page: Chen, Li. “How Much Do Trees Cool a Street?” City Climate Blog, 3 June 2022, example.com/trees-cool-streets.",
        },
      },
      { h2: "Chicago style" },
      {
        p: "Chicago has two systems. Notes and bibliography, common in history and the arts, puts citations in numbered footnotes. Author-date works much like APA.",
      },
      {
        example: {
          label: "Chicago notes and bibliography examples (book)",
          text: "First footnote: 1. Maria Rivera, Cooler Cities: Designing Streets for a Warmer Climate (Greenway Press, 2019), 47.\nShortened later note: 2. Rivera, Cooler Cities, 52.\nBibliography: Rivera, Maria. Cooler Cities: Designing Streets for a Warmer Climate. Greenway Press, 2019.",
        },
      },
      { h2: "Citing AI tools" },
      {
        p: "APA, MLA and Chicago have all published guidance on citing generative AI tools such as chatbots. The usual approach is to name the tool and its developer, describe how you used it, and follow your instructor’s rules on whether AI may be used at all.",
      },
      { h2: "Tips that save time" },
      {
        ul: [
          "Record the full details of every source as soon as you use it, including page numbers for quotations.",
          "Use a free reference manager such as Zotero to store sources and generate citations, then double-check the output.",
          "Be consistent: one style throughout, with every in-text citation matching an entry in your list.",
          "Prefer DOIs for journal articles; they are permanent links.",
          "Before you submit, run a plagiarism check against your sources to catch quotations that are missing quotation marks.",
        ],
      },
      {
        note: "The examples above use fictional sources to show the format. Style guides are updated from time to time, so check the current edition your course requires.",
      },
    ],
  },
  {
    path: "/guides/how-to-humanize-ai-text",
    title: "How to Humanize AI Text and Make It Sound Like You",
    navTitle: "How to humanize AI text",
    description:
      "A practical guide to editing AI-generated drafts so they read like a real person wrote them: what gives AI text away, a step-by-step edit, and how to check your result.",
    summary: "What makes AI text sound robotic, and a step-by-step edit that makes it yours.",
    published: "2026-12-09",
    readingMinutes: 7,
    body: [
      {
        p: "AI tools write fast, but their first drafts tend to sound alike: smooth, balanced and a little empty. If you use AI to draft, the work that makes the text good, and makes it yours, is the edit. This guide shows what to look for and how to fix it, with or without a humanizer tool.",
      },
      { h2: "What makes AI text sound robotic" },
      {
        ul: [
          "Even rhythm. Sentences of similar length and the same structure, paragraph after paragraph.",
          "Stock openers and transitions, such as “In today’s fast-paced world”, “Furthermore,” and “In conclusion,”.",
          "Inflated, generic words: “delve”, “crucial”, “multifaceted”, “testament”, “landscape”.",
          "Safe, balanced claims with no opinion, no example and no detail only you would know.",
          "Lists of three and tidy summaries that repeat what was just said.",
        ],
      },
      { h2: "A step-by-step edit" },
      {
        ol: [
          "Read the draft aloud. Anywhere you stumble or feel bored, rewrite it.",
          "Replace generic claims with specifics: a real example, a number from your own work, a name, a place.",
          "Vary sentence length on purpose. Follow a long sentence with a short one.",
          "Cut stock openers and closers. Start with the point.",
          "Swap inflated words for plain ones. “Use” instead of “utilise”, “important” instead of “paramount”.",
          "Add your view. One honest opinion or a mistake you learned from does more than a paragraph of balance.",
          "Check that every fact, name and citation is still correct. AI rewrites can slip.",
        ],
      },
      {
        example: {
          label: "Before (AI draft)",
          text: "In today’s fast-paced world, effective time management plays a crucial role in achieving success. Furthermore, it is important to leverage comprehensive strategies to optimise productivity.",
        },
      },
      {
        example: {
          label: "After (edited)",
          text: "I used to lose whole afternoons to email. What fixed it was boring: two blocks a day for inbox, phone off the rest of the time. My output roughly doubled.",
        },
      },
      { h2: "Using a humanizer tool well" },
      {
        p: "A humanizer can do the first pass on stiff phrasing quickly. Choose the tone that fits where the text will be used, and a strength that matches how much you want changed: light for small fixes, strong when the structure itself feels templated. Then edit the result yourself with the steps above, because the details that make writing feel human have to come from you.",
      },
      { h2: "Check, then be honest about it" },
      {
        p: "Run the final text through an AI checker to see which passages still read as generated, and fix those by hand. Detector scores are estimates, so do not chase a number. And follow your school’s, employer’s or publisher’s rules: many allow AI help but require you to say so. Editing AI text so that it hides AI use where disclosure is required is dishonest.",
      },
      {
        note: "Keep your outline, notes and earlier drafts. They are the best evidence of your own process if anyone ever questions your work.",
      },
    ],
  },
  {
    path: "/guides/ai-detector-false-positives",
    title: "Why AI Detectors Flag Human Writing (False Positives Explained)",
    navTitle: "AI detector false positives",
    description:
      "Why AI detectors label real human writing as AI, who is affected most, a real test of famous public-domain texts, and what to do if your own work is flagged.",
    summary: "Why detectors flag real human writing, with a test on famous texts, and what to do if it happens to you.",
    published: "2026-12-09",
    readingMinutes: 6,
    body: [
      {
        p: "You wrote it yourself and a detector says it is AI. It is frustrating, and it happens more often than most people expect. Understanding why helps you respond calmly and with evidence.",
      },
      { h2: "Why it happens" },
      {
        p: "AI detectors learn what machine-written text usually looks like: predictable word choices, smooth structure and balanced phrasing. Human writing that happens to share those traits gets the same label. The detector is measuring resemblance, not authorship.",
      },
      {
        ul: [
          "Polished, formal writing is more predictable than casual writing.",
          "Template-driven writing, such as reports, abstracts and five-paragraph essays, follows patterns by design.",
          "Writers who use a limited vocabulary, including many non-native English writers, produce text detectors read as predictable.",
          "Heavy use of grammar and rewriting tools smooths a writer’s natural quirks away.",
          "Very short samples give the model little to judge.",
        ],
      },
      { h2: "A real test on famous human writing" },
      {
        p: "We ran the detector on this site against 18 human-written samples, including well-known public-domain texts, and 14 AI-written ones. It flagged every AI text. It also flagged 3 of the 18 human samples as likely AI: a news article, a passage from a Dickens novel and Lincoln’s Gettysburg Address, all carefully crafted, formal prose. The other 15 scored as human or mixed.",
      },
      {
        p: "That is a small test, not a benchmark, but it shows the point: even good detectors misjudge excellent human writing. Treat any score as a prompt to look closer, never as a verdict.",
      },
      { h2: "If your writing is flagged" },
      {
        ol: [
          "Stay calm and do not rewrite everything. A score is not evidence of misconduct.",
          "Gather your process: outline, notes, earlier drafts and the version history of your document (Google Docs and Word both keep one).",
          "Offer to explain your work: sources you used, why you made choices, how you would write the next paragraph.",
          "Point out that detector makers themselves warn against using scores as the only basis for a decision.",
          "Ask what other evidence is being considered, and for the policy that applies.",
        ],
      },
      { h2: "If you review other people’s work" },
      {
        p: "Never use a detector score alone. Compare with the writer’s earlier work, ask them to talk through the content, and check that sources and quotes are real. A conversation is far more reliable than a percentage.",
      },
      {
        note: "No AI detector, including the one on this site, can prove who wrote a text. It estimates likelihood and gets some human texts wrong.",
      },
    ],
  },
  {
    path: "/guides/can-teachers-tell-if-you-used-ai",
    title: "Can Teachers Tell If You Used AI? What They Actually Look For",
    navTitle: "Can teachers tell if you used AI?",
    description:
      "How teachers and editors spot AI-written work beyond detector scores, what the signs are, why the signs are unreliable, and how to use AI help honestly.",
    summary: "The signs teachers notice, why they are not proof, and how to use AI help honestly.",
    published: "2026-12-09",
    readingMinutes: 6,
    body: [
      {
        p: "Students often ask whether teachers can tell when AI helped with an assignment. The honest answer is: sometimes they suspect it, rarely can they prove it, and the surest way to avoid trouble is to be open about how you worked.",
      },
      { h2: "What teachers notice" },
      {
        ul: [
          "A sudden jump in polish or vocabulary compared with your earlier work.",
          "Generic, confident writing with no specifics from class discussions or readings.",
          "Sources that do not exist or do not say what the text claims. AI tools sometimes invent citations.",
          "A voice that changes within one assignment.",
          "Not being able to explain or discuss the work afterwards.",
        ],
      },
      { h2: "What about AI detectors?" },
      {
        p: "Some schools use AI detectors, but their makers and many universities warn that scores are estimates and should not be the only basis for an accusation. Detectors do wrongly flag human writing, particularly formal writing and writing by non-native English speakers, and they miss edited AI text. A good teacher treats a high score as a reason to ask questions, not as proof.",
      },
      { h2: "Why guessing is unreliable" },
      {
        p: "Every sign above also appears in honest work. A student can improve quickly, write formally or use a grammar tool. That is why more and more schools rely on process evidence: drafts, version history, in-class writing and short conversations about the work.",
      },
      { h2: "Using AI honestly" },
      {
        ol: [
          "Read your school’s or teacher’s AI policy. Rules differ between courses.",
          "If AI help is allowed, say how you used it (brainstorming, outline, grammar, a first draft you rewrote).",
          "Keep your notes, outline and drafts so your process is visible.",
          "Check every fact and citation yourself. You are responsible for what you submit.",
          "Write the parts that show your thinking in your own words.",
        ],
      },
      {
        p: "You can also check your own draft before you hand it in: an AI checker shows which passages read as generated so you can rewrite them in your voice, and a plagiarism checker shows whether sentences match your sources too closely.",
      },
      {
        note: "This guide is general information. Policies and detection tools vary by school, so follow the rules for your own course.",
      },
    ],
  },
];

export const GUIDES_BY_PATH = Object.fromEntries(GUIDES.map((guide) => [guide.path, guide]));
