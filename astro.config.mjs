// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
    site: "https://knsl.io",
    // Pages are built as about.html (not about/index.html): GitHub Pages serves /about from it, so URLs have no
    // trailing slash.
    build: { format: "file" },
    trailingSlash: "never",
    vite: { plugins: [tailwindcss()] },
});
