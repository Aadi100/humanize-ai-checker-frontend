// Content for the keyword landing pages that share the AI checker / humanizer tool.
// Plain data (no JSX) so the app and the prerender script can both use it.
// Facts here must match what the tool really does (see the About page and guides).

export const AI_DETECTOR_FAQ = [
  {
    q: "How do I check if text was written by ChatGPT or another AI?",
    a: "Paste the text into the box on this page and select Check AI. A trained detection model gives the probability that the text was written by AI and highlights the passages that look generated. It is not specific to ChatGPT: it was trained on text from many different AI models. Use at least 100 words for a reliable result.",
  },
  {
    q: "How accurate is this AI detector?",
    a: "It is a strong signal, not proof. In our own test on 32 labelled samples, it flagged all 14 AI-written texts, but it also wrongly flagged 3 of 18 human-written ones, all very polished or formal writing such as a news article and a famous speech. No AI detector is perfect, so use the score to decide what to review, never to accuse anyone.",
  },
  {
    q: "Which AI models can it detect?",
    a: "The detection model was trained on the RAID benchmark, which includes text from many large language models (such as GPT, Llama, Mistral, Cohere and MPT models) across different subjects and writing styles. New models appear all the time, so detection of the very latest ones can be weaker.",
  },
  {
    q: "Does it work in languages other than English?",
    a: "It is trained on English and works best on English text. Results on other languages are not reliable.",
  },
  {
    q: "Why does the AI detector say my own writing is AI?",
    a: "Detectors can flag clear, formal, well-structured human writing, and text from non-native English writers, because it is predictable. See our guide on why detectors flag human writing for what to do, and keep drafts and notes as evidence of your process.",
  },
  {
    q: "Is my text saved or used to train anything?",
    a: "No. Your text is analysed in memory on our server and discarded. It is not stored and not used to train a model.",
  },
];

export const AI_HUMANIZER_FAQ = [
  {
    q: "What does an AI humanizer do?",
    a: "It rewrites text so it reads like a person wrote it: varied sentence length, plain concrete wording and a consistent voice instead of stiff, generic phrasing. This humanizer uses the DeepSeek language model and keeps your facts, names, numbers, citations and paragraph breaks.",
  },
  {
    q: "Will the humanized text pass AI detectors?",
    a: "We can’t promise that, and no honest tool can. Detectors change constantly and they disagree with each other. This tool re-checks the rewrite with its own detection model so you can see how the score changed, and a stronger rewrite usually lowers it. The best results come from also adding your own examples and edits.",
  },
  {
    q: "What do tone and strength change?",
    a: "Tone sets the voice: natural, casual, professional or academic. Strength sets how much changes: light keeps most of your wording and fixes stiff phrasing, medium rewrites sentences in new words, and strong restructures sentences and paragraphs freely. Facts and the order of ideas stay the same.",
  },
  {
    q: "Is it okay to use an AI humanizer for school or work?",
    a: "Use it to improve your own writing and follow the rules of your school, employer or publisher. Many allow AI help but require you to disclose it. Rewriting text to hide AI use where disclosure is required is dishonest, and no tool changes that.",
  },
  {
    q: "Does it change my meaning or add new facts?",
    a: "It is instructed not to add facts or remove information, and to keep names, numbers, dates, quotations and citations exactly as written. Always read the result before using it: a language model can still make mistakes.",
  },
  {
    q: "Is it free, and is my text stored?",
    a: "It is free with no sign-up, up to 15,000 characters at a time. Your text is sent to the rewriting provider only to produce the rewrite and is not stored on our server.",
  },
];

// Each section: { id, h2, paragraphs?: string[], list?: [{ title, body }] }
export const LANDING = {
  detector: {
    sections: [
      {
        id: "how-the-detector-works",
        h2: "How this AI detector works",
        paragraphs: [
          "This AI content detector runs a neural classifier, a DeBERTa-v3 model trained on the RAID benchmark of human and machine-written text, on our own server. It reads the whole text and returns the probability that it was written by AI, from 0 to 100%.",
          "Long texts are scored in sections and combined by length. The text is also split into passages of roughly 45 words or more, and each passage is scored separately, so you can see which parts look generated and which look human. Mixed documents, such as human writing with AI-written paragraphs, show up as a mix of colours instead of one number.",
        ],
      },
      {
        id: "reading-the-result",
        h2: "How to read your AI score",
        list: [
          { title: "Under 40%: likely human", body: "The model sees mostly human-like writing. Short or very formulaic texts can still land anywhere, so check at least 100 words." },
          { title: "40% to 70%: mixed or edited", body: "Common for AI text that was edited by a person, human text that is very polished, or a document that blends both." },
          { title: "Over 70%: likely AI", body: "The model is confident the text, or that passage, was generated. Treat it as a reason to review the text, not as proof of who wrote it." },
        ],
      },
      {
        id: "detector-limits",
        h2: "What an AI detector can and can’t tell you",
        paragraphs: [
          "Every AI detector estimates likelihood. It cannot know who typed the words. Very formal or polished human writing, and text by non-native English writers, are flagged more often than they should be, and heavily edited AI text can slip through. That is why this tool shows passage-level results and a verdict range instead of a yes or no.",
          "If you are checking your own draft, use the highlighted passages as a to-do list: rewrite the parts that read as generic or repetitive in your own voice. If you are reviewing someone else’s work, never rely on a score alone: talk to the writer and look at drafts and sources.",
        ],
      },
    ],
  },
  humanizer: {
    sections: [
      {
        id: "how-the-humanizer-works",
        h2: "How this AI humanizer works",
        paragraphs: [
          "Paste your text, choose a tone and a strength, and select Humanize. The text is rewritten by the DeepSeek language model with instructions to keep every fact, name, number, date, quotation and citation, keep the same language and paragraph breaks, and write in the same point of view. The original and the rewrite are then both scored by our AI detection model so you can compare them side by side.",
        ],
      },
      {
        id: "tone-and-strength",
        h2: "Tone and strength options",
        list: [
          { title: "Natural", body: "Clear, everyday writing, the way a thoughtful person would write it themselves." },
          { title: "Casual", body: "Relaxed and conversational, with contractions and simple words." },
          { title: "Professional", body: "Polished, direct workplace writing without buzzwords or filler." },
          { title: "Academic", body: "Precise, formal prose with no contractions and no slang." },
          { title: "Light, medium or strong", body: "Light fixes stiff phrasing and keeps most of your wording. Medium rewrites sentences in new words. Strong restructures sentences and paragraphs freely while keeping every idea." },
        ],
      },
      {
        id: "humanizer-tips",
        h2: "Tips for text that sounds like you",
        paragraphs: [
          "A humanizer is a good first pass, not a finish line. After the rewrite, read it aloud, add a detail only you would know (a real example, a number from your own work, an opinion) and delete any sentence that sounds generic. Then run Check AI again on the result.",
          "Keep your own drafts, notes and sources. If a teacher or editor ever asks how you wrote something, your process is the best evidence. Follow your school’s or employer’s rules on AI tools, and disclose AI help where it is required.",
        ],
      },
    ],
  },
};
