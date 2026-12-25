---
"@bloopy/ui": patch
---

Make `CodeBlock` fast for code that grows, such as an answer that streams in. It now highlights only the new text and renders only the lines that changed. Before, each new piece highlighted and rendered the whole block again.
