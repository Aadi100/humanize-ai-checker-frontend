import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function analyticsHtmlPlugin(env) {
  const cfToken = (env.VITE_CLOUDFLARE_BEACON_TOKEN || "").trim();
  const umamiId = (env.VITE_UMAMI_WEBSITE_ID || "").trim();
  const umamiScriptUrl = (env.VITE_UMAMI_SCRIPT_URL || "").trim();

  const validCf = /^[A-Za-z0-9_-]{8,128}$/.test(cfToken);
  const validUmamiId = /^[A-Za-z0-9-]{8,64}$/.test(umamiId);
  let umamiOrigin = "";
  if (validUmamiId && umamiScriptUrl) {
    try {
      const parsed = new URL(umamiScriptUrl);
      if (parsed.protocol === "https:") {
        umamiOrigin = parsed.origin;
      }
    } catch {
      umamiOrigin = "";
    }
  }

  return {
    name: "inject-privacy-analytics",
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
          attrs: {
            defer: true,
            src: umamiScriptUrl,
            "data-website-id": umamiId,
          },
          injectTo: "body",
        });
      }

      const cspContent = `default-src 'self'; script-src ${scriptSources.join(
        " "
      )}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src ${connectSources.join(
        " "
      )};`;

      const updatedHtml = html.replace(
        /content="default-src 'self';[^"]*"/,
        `content="${cspContent}"`
      );

      return { html: updatedHtml, tags };
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), tailwindcss(), analyticsHtmlPlugin(env)],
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
