import { defineConfig } from "astro/config";
import alpinejs from "@astrojs/alpinejs";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  server: {
    port: 3000,
    host: true,
  },
  build: {
    inlineStylesheets: "never",
  },
  integrations: [
    alpinejs({ entrypoint: "/src/entrypoint" }),
    mdx(),
  ],
  vite: {
    plugins: [tailwindcss()],
    css: {
      devSourcemap: true,
    },
  },
});
