# knsl.io

The KNSL studio site (https://knsl.io): a one-page presentation of what KNSL publishes (The Serving Stack, KubeDojo, knsl.dev) and its legacy tools (ScribeFlow, PixHive), plus About, Contact and legal pages. Astro, fully static, deployed to GitHub Pages.

This repository is public: commit nothing private (credentials, infrastructure details, local paths, personal email addresses).

## Commands

- `npm run dev`: dev server on http://localhost:4321.
- `npm run verify`: lint (Biome) + `astro check` + unit tests (Vitest) + build + smoke test + `npm audit`. Run before committing.
- `scripts/smoke-test.sh` serves `dist/` with `astro preview` and asserts on real content (product links, JSON-LD, titles, policy text, 404). `BASE_URL=https://knsl.io scripts/smoke-test.sh` checks the deployed site.

## Content

- Site identity, Umami settings and the product list live in `src/lib/site.ts` (`siteInfo`, `groups`, `products`). The home page has three sections in `groups` order: learning resources (The Serving Stack, KubeDojo), projects (ScribeFlow, PixHive, `legacy: true`) and blog (knsl.dev); each product has a `group`. The home page, footer, JSON-LD and tests read from it; edit products there only. `__tests__/site.test.ts` checks grouping, HTTPS links and uniqueness.
- Tab titles: home `KNSL | In-depth learning resources and tools for software engineers` (`siteInfo.title`), every other page `<page> | KNSL` (the `title` prop of `src/layouts/Base.astro`).
- URLs have no trailing slash: `build.format: "file"` emits `about.html`, which GitHub Pages serves at `/about`. The sitemap is `src/pages/sitemap.xml.ts` (kept at `/sitemap.xml`); add new pages to it.
- Social preview: `public/images/social-preview.png` (1200×630), set in `Base.astro`. Regenerate it when the home page design changes.
- No forms, no feedback widget, no cookies. Contact is an email address (`contact@knsl.io`). The privacy policy names the host (GitHub Pages) and the analytics (Umami Cloud): update it if either changes.

## Analytics

Umami Cloud (cookieless, no banner), the same account as knsl.dev, The Serving Stack and KubeDojo. `siteInfo.umami` holds the script URL and the website id (public: it is in every page). `Base.astro` loads it only when `import.meta.env.PROD`, so `npm run dev` visits are not counted. The smoke test asserts it is present in the build.

## Build and deploy

`.github/workflows/site.yml`, on GitHub-hosted `ubuntu-24.04` runners (the repository is public: never self-hosted runners, which would run code from fork pull requests). Every pull request and push runs lint, type check, tests, build, smoke test and audit; a push to `main` then uploads `dist/` and deploys it to GitHub Pages (environment `github-pages`). Actions are pinned by SHA; Dependabot sends weekly grouped PRs (actions, npm) with a 14-day cooldown.

The custom domain `knsl.io` is set in the repository's Pages settings (Enforce HTTPS on). DNS: the apex has GitHub Pages' A and AAAA records, DNS only (no proxy). No `www.` hostname.

## Stack notes (non-obvious)

- Linting is Biome. It only sees the frontmatter of `.astro` files, so `noUnusedImports` / `noUnusedVariables` are off for them (`biome.json` override); `astro check` type-checks the templates.
- `astro check` needs TypeScript 5 or 6 (`@astrojs/check` peer dependency): TypeScript 7 has no JS compiler API. Keep `typescript` on 6 until `@astrojs/check` supports 7.
- Tailwind 4 through `@tailwindcss/vite`, configured in CSS (`src/styles/global.css`); no `tailwind.config`. Overrides of unlayered third-party CSS must stay unlayered.
- `postcss-selector-parser` is overridden to `^6.1.5` in `package.json` (advisory in the version `@tailwindcss/typography` pulls in).
- No UI framework: the theme switch and the mobile menu (a native modal `<dialog>`) are small scripts in their `.astro` components. Icons are inlined heroicons in `src/components/Icon.astro`.

## Design system

Shared with knsl.dev ("Chalk"), described in `DESIGN.md`: runtime colour variables in `src/styles/global.css` exposed through `@theme inline` (`bg-page`, `text-ink`, `bg-chip`...), never literal colours; light / dark / system theme switch (localStorage `knsl-theme`, applied before paint by the inline script in `Base.astro`, icons chosen by CSS); Funnel Display / Funnel Sans / Fragment Mono; the KNSL mark in `public/icon.svg`. knsl.io adds one colour of its own, `--signal` (lemon), used by `.on-signal`, `.on-ink` and `.signal-mark`. Products are an editorial list, not cards with shadows. Avoid uppercase eyebrows, gradient text, glass cards, blurred blobs.
