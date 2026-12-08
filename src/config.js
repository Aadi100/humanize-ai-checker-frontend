// Site-owner settings, read from frontend/.env at build time (see .env.example).
// Only imported by bundled code (components), never by the Node prerender script directly.

const env = import.meta.env;

export const SITE_OWNER = (env.VITE_SITE_OWNER || "").trim() || "Radixyn";

const email = (env.VITE_CONTACT_EMAIL || "").trim();
export const CONTACT_EMAIL = /^[^@\s<>"]+@[^@\s<>"]+\.[A-Za-z]{2,}$/.test(email) ? email : "";

// Google AdSense publisher ID, e.g. ca-pub-1234567890123456. Empty = no ads, no ad cookies.
export const ADSENSE_ENABLED = /^(ca-)?pub-\d{10,20}$/.test((env.VITE_ADSENSE_CLIENT || "").trim());

// Adsterra ads. One switch turns them all off (e.g. before a Google AdSense review):
//   VITE_ADSTERRA_ENABLED=true
//   VITE_ADSTERRA_NATIVE_SRC=https://<adsterra host>/<n>/<32-hex key>   Native Banner script src
//   VITE_ADSTERRA_BANNER_SRC=https://<adsterra host>/<n>/<32-hex key>   728x90 banner script src
//   VITE_ADSTERRA_MOBILE_BANNER_SRC=...   optional 320x50 banner for phones (else 728x90 is scaled down)
// The keys Adsterra needs (container id, atOptions.key) are taken from the URLs.
const ADSTERRA_SRC_RE = /^https:\/\/[a-z0-9.-]+\/\d+\/([a-f0-9]{32})$/i;
const adsterraOn = (env.VITE_ADSTERRA_ENABLED || "").trim().toLowerCase() === "true";

function adsterraUnit(value) {
  if (!adsterraOn) return null;
  const src = (value || "").trim();
  const match = src.match(ADSTERRA_SRC_RE);
  return match ? { src, key: match[1].toLowerCase() } : null;
}
const native = adsterraUnit(env.VITE_ADSTERRA_NATIVE_SRC);
export const ADSTERRA_NATIVE = native && { src: native.src, containerId: `container-${native.key}` };
export const ADSTERRA_BANNER = adsterraUnit(env.VITE_ADSTERRA_BANNER_SRC);
export const ADSTERRA_MOBILE_BANNER = adsterraUnit(env.VITE_ADSTERRA_MOBILE_BANNER_SRC);
export const ADSTERRA_ENABLED = Boolean(ADSTERRA_NATIVE || ADSTERRA_BANNER || ADSTERRA_MOBILE_BANNER);
