# Design

knsl.io shares its design system ("Chalk") with [knsl.dev](https://knsl.dev): chalk and warm graphite grounds, Funnel Display (headings), Funnel Sans (text) and Fragment Mono (labels), flat elements, a light / dark / system theme. It adds one colour of its own, the signal colour.

## Tokens

Every colour is a runtime CSS variable in `src/styles/global.css`, exposed to Tailwind through `@theme inline` (`bg-page`, `text-ink`, `bg-chip`...). Components never use literal colours. Bare `:root` is light; dark applies through `prefers-color-scheme` unless the reader chose light, or through `[data-theme="dark"]` when they chose dark.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--page` | `#f1f0ec` | `#141412` | Page ground |
| `--sheet` | `#f8f7f3` | `#1c1c19` | Raised surfaces, hovers |
| `--line` | `#dddbd3` | `#2d2c28` | Rules and borders |
| `--ink` | `#121314` | `#ecebe5` | Headings, strong text |
| `--body` | `#2c2e31` | `#cfcdc5` | Running text |
| `--muted` | `#66686c` | `#9a978e` | Secondary text |
| `--chip` / `--chip-ink` | `#dcd6c0` / `#121314` | `#343022` / `#eae3d0` | Current page in the navigation, selection |
| `--signal` | `#f0d43a` | `#e6cb3c` | The knsl.io colour (lemon) |
| `--on-signal` | `#121314` | `#141412` | Text on the signal colour (12.6:1 light, 11.4:1 dark) |

## The signal colour

- `.on-signal`: a block on the signal colour. It remaps the text tokens, so components inside it need no variant. The first learning cover uses it.
- `.on-ink`: the theme inverted (ink ground, chalk in dark mode). The second learning cover uses it.
- `.signal-mark`: a thick signal underline under one headline word; it draws in on load and thickens on hover.
- Lemon on chalk is 1.3:1: never use it for text or thin lines on the page ground, only as a field or a thick underline.

## Layout and motion

- The two learning resources are flat covers (`ProductCover.astro`); projects and the blog are short editorial lists (`ProductShortList.astro`). No cards with shadows.
- One load sequence and nothing on scroll: the headline rises, its underline draws in, the covers and lists follow (`.motion-rise`, delays through `--delay`). Everything is skipped under `prefers-reduced-motion`.
- Avoid uppercase eyebrows, gradient text, glass cards and blurred blobs.

## Mark

`public/icon.svg` is the KNSL mark: the ink K `#121314` on the chalk page colour `#f1f0ec`. `favicon.ico`, `apple-icon.png` and `public/images/knsl-logo*.png` are rendered from it; regenerate them together. The header shows the `knsl.io` wordmark in text, so it follows the theme.

## Social preview

`public/images/social-preview.png` (1200×630): the home page in one frame, the headline and the two covers, rendered from HTML with the site fonts. Regenerate it when the home page design changes.
