---
title: "ADR-0007: Highlight code with Shiki"
status: proposed
owner: Founder
updated: 2026-12-09
---

# ADR-0007: Highlight code with Shiki

| Field | Value |
| --- | --- |
| Status | `proposed` |
| Date | 2026-12-09 |
| Owner | Founder |
| Scope | Bloopy: `CodeBlock`, and the site's code blocks |
| Replaces | None |
| Replaced by | None |
| Revisit when | The highlighter download matters more than accuracy, for example on a page full of short snippets, or shadcn moves its code block to another highlighter |

## Context

v0.10 adds a code block. The [UI library landscape](../../product/ui-library-landscape.md#desktop-and-dashboard-parts) lists it as a part that needs a dependency: a syntax highlighter. Bloopy is for playful consumer apps, and a code block there most often shows a step of a coding lesson. So it must color more than JavaScript: Python, HTML, CSS, SQL, and shell at least. It must also:

- Color tokens with Bloopy tokens, so light and dark mode and every theme preset work without a separate highlighter theme.
- Keep the app bundle small, and load languages only when a page uses them.
- Render on the server and on the first frame without a jump in layout.

The site already had its own code block on `sugar-high` 2.7.0 (`apps/www/src/components/code-block.tsx`), with token types mapped to the candy `-ink` colors. It highlighted only TSX, and showed shell and CSS without colors.

Facts checked on npm, in the packages, and in release notes on 2026-12-09:

- **Shiki** 4.6.1 (MIT) highlights with the TextMate grammars that VS Code uses, so its tokens match the editor. `shiki/core` creates a highlighter with only the grammars and themes you pass. Each grammar is a module of its own (`shiki/langs/python.mjs`), so a bundler splits it into a chunk that loads on first use. The JavaScript regex engine (`shiki/engine/javascript`) needs no WebAssembly. All 20 grammars Bloopy ships passed with the engine in strict mode. `createCssVariablesTheme` names each token by its kind, such as `var(--code-token-keyword)`, and `codeToTokens` returns tokens, not HTML, so a React component can render each token with a class. Creating a highlighter and loading a grammar is async.
- In the site build, the Shiki core is 39.5 kB gzip and the JavaScript engine 23.9 kB. A grammar is 0.7 to 17 kB, for example shell 6.1 kB, Python 9.1 kB, HTML 11.7 kB, and TSX 16.6 kB. C++ is 60.7 kB, because it embeds three more grammars.
- **shadcn/ui** added a `CodeBlock` on 2026-10-14 (shadcn-ui/ui#12307). The component takes any children, and its `use-highlighted-code` hook builds tokens with `shiki/core`, the JavaScript engine, and a list of lazy grammars. AI Elements' `code-block` uses Shiki's `codeToHtml`.
- **Kumo** (`@cloudflare/kumo` 2.20.0) ships `@cloudflare/kumo/code` with a `ShikiProvider`, a choice of the JavaScript or Oniguruma engine, and `CodeHighlighted`, which shows plain text while Shiki loads. Its themes are fixed (`github-light` and `vesper`).
- **sugar-high** 2.7.1 (MIT, one maintainer) is a small, sync lexer with no dependencies. Version 2.7.1 has keyword sets for 32 languages, including Python, SQL, HTML, CSS, and shell. Its core is about 5 kB gzip, and each language well under 2 kB. It finds keywords, strings, comments, and signs, but not much more: in Python it does not mark function names or the parts of an f-string, and it marks numbers with the same type as class names. It has had eight minor releases since 2.0.0 on 2026-08-09.
- **prism-react-renderer** 2.4.1 (MIT) bundles Prism with a fixed set of languages, 33 kB gzip, with no shell. Other languages need a global Prism instance.
- **highlight.js** 11.12.0 (BSD-3-Clause) has a 22.5 kB gzip core, 386 language modules, and class names such as `hljs-keyword`. **lowlight** 3.3.0, its hast wrapper, has had no release since December 2024. Both are regex grammars, less precise than TextMate grammars.

## Decision

We will highlight `CodeBlock` with Shiki 4 (the `shiki` package), through `shiki/core` and the JavaScript regex engine.

- `code-block.tsx` lists 20 grammars as lazy imports: shell, C, C#, CSS, diff, Go, HTML, Java, JavaScript, JSON, JSX, Kotlin, Markdown, Python, Rust, SQL, Swift, TSX, TypeScript, and YAML. People add a language with one line. C++ and Ruby are left out by default, because they embed many grammars.
- Shiki and the grammar load the first time a block uses them. Until then, the block shows the code as plain text in the same lines, so nothing moves when the colors arrive. On the server, the block renders plain text.
- A CSS variables theme gives each token its kind. The component maps each kind to a candy `-ink` class (keywords bubblegum, strings mint, functions sky, constants tangerine, comments muted and italic). So the colors follow light and dark mode and the theme presets, and Bloopy ships no highlighter theme.
- The registry build adds `shiki` to the `dependencies` of the `code-block` item, because `code-block.tsx` imports its types from `shiki/core`.
- The site's own code blocks use the library `CodeBlock`, and the site drops `sugar-high`.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| sugar-high | About 5 kB gzip. Sync, so the server renders colors and nothing loads later. Class names per token type. 32 languages. | A keyword lexer: it misses function names and string parts, so lessons get fewer and less exact colors. One maintainer and a fast-moving 2.x API. | Accuracy matters most when people learn to code. It is the strongest alternative if size wins. |
| prism-react-renderer | Sync. A React render-prop API. | 33 kB gzip, all eager. A fixed set of languages without shell. Adding one needs a global Prism. | Larger than sugar-high and less exact than Shiki. |
| highlight.js or lowlight | Sync. Many languages, each loaded on its own. | Regex grammars, less precise than TextMate grammars. lowlight has had no release since December 2024. | Neither shadcn nor Kumo uses it, and Shiki is more exact. |
| Shiki with the Oniguruma engine | The exact regex engine of VS Code | A WebAssembly file to download: 467 kB, or 148 kB gzip | The JavaScript engine handled every grammar Bloopy ships. |
| Shiki's `codeToHtml` with a bundled theme | The shortest code, as in AI Elements | HTML through `dangerouslySetInnerHTML`, and a theme with its own colors for light and dark | It cannot follow the theme presets. |
| Our own highlighter | No dependency | Grammars for 20 languages to write and maintain | Not worth it when good ones exist. |

## Consequences

**Positive:**

- Code colors match what learners see in VS Code, for every listed language.
- The colors are Bloopy tokens, so a theme preset or dark mode needs no extra work.
- A page with no code block downloads no Shiki. A page with one downloads the core, the engine, and only the grammars it uses.
- Bloopy's code block uses the same highlighter, set up the same way, as shadcn's.

**Negative:**

- The first code block on a page downloads about 63 kB gzip of Shiki, plus its grammar. sugar-high in the main bundle was about 5 kB. The site's main bundle grew by 7.3 kB gzip (to 273.1 kB), for the code block and its scroll area.
- Code appears without colors for a moment on the first load, and server-rendered HTML has no colors.
- The CSS variables theme has nine token kinds, fewer than a full color theme. Some languages color less than in an editor, for example shell arguments are all strings.
- A Shiki major release can change the tokens or the API.

**Follow-up:**

- If apps need colors in server-rendered HTML, add a sync path with `createHighlighterCoreSync` and grammars that the app imports itself.
- Watch the size of the Shiki core between releases.
