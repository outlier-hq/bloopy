---
"@bloopy/ui": minor
---

Add lint rules for apps that use Bloopy, exported as `@bloopy/ui/oxlint` with a `recommended` config. They work in Oxlint and ESLint: `bloopy/prefer-bloopy-input`, `bloopy/no-onclick-navigation`, and `bloopy/logical-sides`. Each warning names the fix. A `shadcnLint` config sets up `@shadcn/lint` for hardcoded colors and values, with Bloopy's nested corners allowed. See ADR-0011.
