import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  // GitHub Pages serves the site under /Mohammad-Arshad-portfolio/,
  // Netlify serves it from the site root, so only use the sub-path
  // when building for Pages (GITHUB_PAGES=true in the Pages workflow).
  base:
    process.env.GITHUB_PAGES === "true"
      ? "/Mohammad-Arshad-portfolio/"
      : "/",
  plugins: [react()],
  css: {
    modules: {
      localsConvention: "camelCase",
    },
  },
});
