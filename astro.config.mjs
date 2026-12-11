// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// ✏️ After your first Vercel deploy, put your live address here
// (it is used for link previews when you share the site).
const SITE_URL = "https://vinuki.vercel.app";

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@components": fileURLToPath(new URL("./src/components", import.meta.url)),
        "@layouts": fileURLToPath(new URL("./src/layouts", import.meta.url)),
        "@types": fileURLToPath(new URL("./src/types/index.ts", import.meta.url)),
        "@config": fileURLToPath(new URL("./src/config/index.ts", import.meta.url)),
      },
    },
  },
});
