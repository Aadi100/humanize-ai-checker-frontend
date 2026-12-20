const API_BASE = "/api";

async function readError(response) {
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
  return message;
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!response.ok) throw new Error(await readError(response));

  return response.json();
}

/**
 * Feeds one parsed stream line to the handlers. Lines are JSON objects:
 * {type:"progress"|"ping"|"result"|"error", ...}. Exported for tests.
 */
export function handleStreamLine(line, handlers) {
  const trimmed = line.trim();
  if (!trimmed) return;
  let event;
  try {
    event = JSON.parse(trimmed);
  } catch {
    return; // a damaged line is skipped; the result line is what matters
  }
  if (event.type === "progress") handlers.onProgress?.(event);
  else if (event.type === "result") handlers.onResult(event.data);
  else if (event.type === "error") handlers.onError(event.detail || "The request failed.");
}

/**
 * POSTs to a streaming endpoint (newline-delimited JSON) and resolves with the final result.
 * `onProgress` receives each progress event as it arrives. If the browser can't read the response
 * as a stream, the whole body is read at the end instead and the result is the same.
 */
async function streamRequest(path, body, onProgress) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(await readError(response));

  let result = null;
  let failure = null;
  const handlers = {
    onProgress,
    onResult: (data) => {
      result = data;
    },
    onError: (detail) => {
      failure = detail;
    },
  };

  if (response.body?.getReader) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let newline;
      while ((newline = buffer.indexOf("\n")) >= 0) {
        handleStreamLine(buffer.slice(0, newline), handlers);
        buffer = buffer.slice(newline + 1);
      }
    }
    handleStreamLine(buffer + decoder.decode(), handlers);
  } else {
    (await response.text()).split("\n").forEach((line) => handleStreamLine(line, handlers));
  }

  if (failure) throw new Error(failure);
  if (!result) throw new Error("The connection closed before the result arrived. Please try again.");
  return result;
}

export function getCapabilities() {
  return request("/capabilities");
}

export function recordVisit() {
  return request("/visit", { method: "POST" });
}

export function checkText({ text, onProgress }) {
  return streamRequest("/check/stream", { text }, onProgress);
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

export function humanizeText({ text, tone, strength, onProgress }) {
  return streamRequest("/humanize/stream", { text, tone, strength }, onProgress);
}

export function sendContactMessage({ name, email, message, website }) {
  return request("/contact", {
    method: "POST",
    body: JSON.stringify({ name, email, message, website }),
  });
}
