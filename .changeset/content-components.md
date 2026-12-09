---
"@bloopy/ui": minor
---

Add five components for content pages:

- `Heading`, `Text`, and `Prose` in `typography`. `Heading` sets its element from `level` and its look from `size`. `Text` takes a size and a tone. `Prose` styles rendered Markdown or CMS HTML in the Bloopy look, without `@tailwindcss/typography`.
- `AspectRatio`, a box that keeps its shape, for pictures, video, and lesson thumbnails.
- `TableOfContents`, links to the headings of a page with the current section marked as people scroll, and `useHeadings` to read the headings from rendered content. It is a list on a desktop and a collapsed "On this page" on a phone.
- `TreeView`, a nested list of disclosures built on Base UI Collapsible, for course outlines, file lists, and docs navigation.
- `InfiniteScroll`, which loads the next page as people scroll near the end of a list, with a Load more button for the keyboard and screen readers.
