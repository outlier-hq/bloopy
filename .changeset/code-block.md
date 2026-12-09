---
"@bloopy/ui": minor
---

Add `CodeBlock`: code in a raised card, highlighted by Shiki with the candy inks, so the colors follow dark mode and every theme preset. It has `CodeBlockHeader`, `CodeBlockTitle`, `CodeBlockLanguage`, a pressable `CodeBlockCopyButton` that plays a cue and announces "Copied", and `CodeBlockContent` with optional line numbers and marked lines. It highlights 20 languages, including Python, HTML, CSS, SQL, and shell, and loads each grammar on first use. The code shows as plain text until then, and always reads left to right. See ADR-0007.
