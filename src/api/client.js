const API_BASE = "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const err = await response.json();
      if (typeof err?.detail === "string") {
        message = err.detail;
      } else if (Array.isArray(err?.detail) && err.detail.length > 0) {
        // FastAPI validation errors: [{loc, msg, type}, ...]
        const first = err.detail[0];
        const field = Array.isArray(first?.loc) ? first.loc.filter((p) => p !== "body").join(" › ") : "";
        message = field ? `${field}: ${first?.msg}` : String(first?.msg || message);
      }
    } catch {
      // Ignore JSON parse failure on non-JSON error responses
    }
    throw new Error(message);
  }

  return response.json();
}

export function getCapabilities() {
  return request("/capabilities");
}

export function recordVisit() {
  return request("/visit", { method: "POST" });
}

export function checkText({ text, useMlDetector }) {
  return request("/check", {
    method: "POST",
    body: JSON.stringify({ text, use_ml_detector: useMlDetector }),
  });
}

export function checkPlagiarism({ text, references, searchWeb }) {
  return request("/plagiarism", {
    method: "POST",
    body: JSON.stringify({
      text,
      references: references.map((r) => ({ name: r.name, text: r.text })),
      search_web: searchWeb,
    }),
  });
}

export function humanizeText({ text, mode, tone, strength, useMlDetector }) {
  return request("/humanize", {
    method: "POST",
    body: JSON.stringify({
      text,
      mode,
      tone,
      strength,
      use_ml_detector: useMlDetector,
    }),
  });
}

export function sendContactMessage({ name, email, message, website }) {
  return request("/contact", {
    method: "POST",
    body: JSON.stringify({ name, email, message, website }),
  });
}
