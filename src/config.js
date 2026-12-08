// Site-owner settings, read from frontend/.env at build time (see .env.example).
// Only imported by bundled code (components), never by the Node prerender script directly.

const env = import.meta.env;

export const SITE_OWNER = (env.VITE_SITE_OWNER || "").trim() || "Radixyn";

const email = (env.VITE_CONTACT_EMAIL || "").trim();
export const CONTACT_EMAIL = /^[^@\s<>"]+@[^@\s<>"]+\.[A-Za-z]{2,}$/.test(email) ? email : "";

// Google AdSense publisher ID, e.g. ca-pub-1234567890123456. Empty = no ads, no ad cookies.
export const ADSENSE_ENABLED = /^(ca-)?pub-\d{10,20}$/.test((env.VITE_ADSENSE_CLIENT || "").trim());

// Adsterra Native Banner. One switch turns it off (e.g. before a Google AdSense review):
//   VITE_ADSTERRA_ENABLED=true
//   VITE_ADSTERRA_NATIVE_SRC=https://<adsterra host>/<n>/<32-hex key>   (the script src Adsterra gives you)
// The container id Adsterra expects ("container-<key>") is derived from the key in the URL.
function adsterraNative() {
  if ((env.VITE_ADSTERRA_ENABLED || "").trim().toLowerCase() !== "true") return null;
  const src = (env.VITE_ADSTERRA_NATIVE_SRC || "").trim();
  const match = src.match(/^https:\/\/[a-z0-9.-]+\/\d+\/([a-f0-9]{32})$/i);
  return match ? { src, containerId: `container-${match[1]}` } : null;
}
export const ADSTERRA_NATIVE = adsterraNative();
export const ADSTERRA_ENABLED = ADSTERRA_NATIVE !== null;
