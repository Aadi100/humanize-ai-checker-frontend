import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** "ca-pub-123…" or "pub-123…" -> "pub-123…"; anything else -> "". Same rule in prerender.mjs. */
function adsensePublisherId(env) {
  const raw = (env.VITE_ADSENSE_CLIENT || "").trim();
  const match = raw.match(/^(?:ca-)?(pub-\d{10,20})$/);
  return match ? match[1] : "";
}

// Injects optional third-party scripts (Google AdSense, Cloudflare Web Analytics, Umami) and
// writes the page's Content-Security-Policy to allow exactly what is configured.
function thirdPartyScriptsPlugin(env) {
  const cfToken = (env.VITE_CLOUDFLARE_BEACON_TOKEN || "").trim();
  const umamiId = (env.VITE_UMAMI_WEBSITE_ID || "").trim();
  const umamiScriptUrl = (env.VITE_UMAMI_SCRIPT_URL || "").trim();
  const adsensePub = adsensePublisherId(env);
  // Same rule as ADSTERRA_NATIVE in src/config.js; the script itself is added by the component.
  const adsterraSrc = /^https:\/\/[a-z0-9.-]+\/\d+\/[a-f0-9]{32}$/i;
  const adsterraOn =
    (env.VITE_ADSTERRA_ENABLED || "").trim().toLowerCase() === "true" &&
    [env.VITE_ADSTERRA_NATIVE_SRC, env.VITE_ADSTERRA_BANNER_SRC, env.VITE_ADSTERRA_MOBILE_BANNER_SRC].some((v) => adsterraSrc.test((v || "").trim()));

  const validCf = /^[A-Za-z0-9_-]{8,128}$/.test(cfToken);
  const validUmamiId = /^[A-Za-z0-9-]{8,64}$/.test(umamiId);
  let umamiOrigin = "";
  if (validUmamiId && umamiScriptUrl) {
    try {
      const parsed = new URL(umamiScriptUrl);
      if (parsed.protocol === "https:") umamiOrigin = parsed.origin;
    } catch {
      umamiOrigin = "";
    }
  }

  return {
    name: "inject-third-party-scripts",
    transformIndexHtml(html) {
      const scriptSources = ["'self'", "'unsafe-inline'"];
      const connectSources = ["'self'"];
      const tags = [];

      if (validCf) {
        scriptSources.push("https://static.cloudflareinsights.com");
        connectSources.push("https://cloudflareinsights.com");
        tags.push({
          tag: "script",
          attrs: {
            defer: true,
            src: "https://static.cloudflareinsights.com/beacon.min.js",
            "data-cf-beacon": JSON.stringify({ token: cfToken }),
          },
          injectTo: "body",
        });
      }

      if (umamiOrigin && validUmamiId) {
        scriptSources.push(umamiOrigin);
        connectSources.push(umamiOrigin);
        tags.push({
          tag: "script",
          attrs: { defer: true, src: umamiScriptUrl, "data-website-id": umamiId },
          injectTo: "body",
        });
      }

      let cspContent =
        `default-src 'self'; script-src ${scriptSources.join(" ")}; style-src 'self' 'unsafe-inline'; ` +
        `img-src 'self' data:; connect-src ${connectSources.join(" ")};`;

      if (adsensePub) {
        // Site verification + Auto ads. Google chooses ad placements and shows its own consent
        // message (AdSense > Privacy & messaging) to visitors in the EEA, UK and Switzerland.
        tags.push(
          { tag: "meta", attrs: { name: "google-adsense-account", content: `ca-${adsensePub}` }, injectTo: "head" },
          {
            tag: "script",
            attrs: {
              async: true,
              src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${adsensePub}`,
              crossorigin: "anonymous",
            },
            injectTo: "head",
          }
        );
      }

      if (adsensePub || adsterraOn) {
        // Ad networks load scripts, frames and images from many changing domains (AdSense uses
        // country-specific Google domains, Adsterra rotates its CDN hosts), so the policy they
        // need is necessarily broad.
        cspContent =
          "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; " +
          "style-src 'self' 'unsafe-inline' https:; img-src 'self' data: https:; font-src 'self' data: https:; " +
          "connect-src 'self' https:; frame-src https:;";
      }

      return { html: html.replace(/content="default-src 'self';[^"]*"/, `content="${cspContent}"`), tags };
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), tailwindcss(), thirdPartyScriptsPlugin(env)],
    css: {
      postcss: {
        plugins: [],
      },
    },
    server: {
      port: 5173,
      proxy: {
        "/api": {
          target: "http://127.0.0.1:8000",
          changeOrigin: true,
        },
      },
    },
  };
});
