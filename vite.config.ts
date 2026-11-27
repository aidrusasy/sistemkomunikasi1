import path from "node:path";
import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";

export default defineConfig(({ command, mode }) => {
  // Load VITE_* variables from .env files and host environment for client + SSR
  const loadedEnv = loadEnv(mode, process.cwd(), "VITE_");
  const envDefine: Record<string, string> = {};
  for (const [key, value] of Object.entries(loadedEnv)) {
    envDefine[`import.meta.env.${key}`] = JSON.stringify(value);
  }

  // Flexible deployment target:
  // - Automatically detects Vercel, Cloudflare Pages/Workers, Netlify, etc.
  // - Defaults to standalone Node.js server (.output/server/index.mjs)
  // - Can be overridden explicitly via NITRO_PRESET (e.g. NITRO_PRESET=vercel)
  const nitroPreset = process.env["NITRO_PRESET"]?.trim();

  return {
    define: envDefine,
    css: { transformer: "lightningcss" },
    resolve: {
      tsconfigPaths: true,
      alias: {
        "@": path.resolve(process.cwd(), "src"),
      },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
    },
    server: {
      host: true,
      port: 8080,
      allowedHosts: true,
    },
    plugins: [
      tailwindcss(),
      tanstackStart({
        importProtection: {
          behavior: "error",
          client: {
            files: ["**/server/**"],
            specifiers: ["server-only"],
          },
        },
        server: { entry: "server" },
      }),
      ...(command === "build"
        ? [
            nitro({
              compatibilityDate: "2026-11-24",
              ...(nitroPreset ? { preset: nitroPreset } : {}),
            }),
          ]
        : []),
      viteReact(),
    ],
  };
});
