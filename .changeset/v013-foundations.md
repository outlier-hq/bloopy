---
"@bloopy/ui": minor
---

Make Bloopy ready for server components, and add one provider and a loading button.

- Every file that uses hooks, context, event handlers, or browser APIs starts with `"use client"`, so a Next.js App Router page can render Bloopy components. Language packs start with it too, because their words include functions.
- Every part that renders its own element takes `render`, built on Base UI's `useRender`, so `<Card render={<a href="/lesson" />}>` renders a link. This adds `render` to the parts of `Card`, `Alert`, `Badge`, `Kbd`, `EmptyState`, `Table`, `List`, `Leaderboard`, `Breadcrumb`, `Pagination`, `Sidebar`, `TopAppBar`, `Carousel`, `CodeBlock`, `FileUpload`, and more.
- `BloopyProvider` sets the reading direction, the language, sound and haptics, and the nonce of a Content Security Policy in one place. It wraps `DirectionProvider`, `LocaleProvider`, `FeedbackProvider`, and Base UI's `CSPProvider`, which Bloopy now also exports. It ships as the `provider` registry item.
- `Button` and `IconButton` take `loading`. The button shows a spinner without changing its width, sets `aria-busy`, keeps focus, and ignores presses. `loadingLabel` names it for screen readers, and the new `button.loading` message translates it in every language pack.
