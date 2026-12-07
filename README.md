# knsl.io

The website of [KNSL](https://knsl.io), an independent studio publishing in-depth learning resources and tools for software engineers: [The Serving Stack](https://theservingstack.com), [KubeDojo](https://kubedojo.com) and the [knsl.dev](https://knsl.dev) engineering journal.

A static site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), fonts self-hosted through Fontsource (Funnel Display, Funnel Sans and Fragment Mono, under the SIL Open Font License). A pull request is checked and built; a merge to `main` deploys it to GitHub Pages (`.github/workflows/site.yml`).

## Develop

```sh
npm ci
npm run dev       # http://localhost:4321
npm run verify    # lint, type check, tests, build, smoke test, audit
```

- Products and site identity: `src/lib/site.ts`.
- Design: [DESIGN.md](DESIGN.md).
- Analytics: [Umami Cloud](https://umami.is), cookieless, production builds only.
- No forms, no cookies: contact is an email address.

## Copyright

© 2003–2026 KNSL. The texts, logos and design of this site belong to KNSL; see the [terms of service](https://knsl.io/terms-of-service). The source is public for reference.
