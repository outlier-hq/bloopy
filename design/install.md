# Install

Use the shadcn CLI. Copying a file from GitHub looks faster, and it isn't: the CLI also brings what each component needs, such as the theme and the press hook, and a hand copy misses them.

Install components with the shadcn CLI. Do not copy them from GitHub by hand: the CLI also installs what each component needs, such as the theme and the press hook.

Add the `@bloopy` registry to `components.json` once:

```json
{
  "registries": {
    "@bloopy": "https://outlier-hq.github.io/bloopy/r/{name}.json"
  }
}
```

Then add items by name:

```sh
npx shadcn@latest add @bloopy/bloopy -o   # the theme and every component
npx shadcn@latest add @bloopy/button      # one component
```

The full URL, such as `https://outlier-hq.github.io/bloopy/r/button.json`, installs the same files without the `registries` entry. Use it for a one-off install. Use `@bloopy/<name>` in a project, because the shadcn MCP server can then search Bloopy too.

Components land in `@/components/ui`. Helpers land in `@/lib`, such as the feedback provider in `@/lib/feedback` and `Digits` in `@/lib/digits`. The press hook is in `@/hooks/use-press`.

Wrap the app once in `BloopyProvider` from `@/components/ui/provider`. Pass only what the app needs:

```tsx
<BloopyProvider direction="ltr" locale="id" messages={idMessages} sound={settings.sound} haptics={settings.haptics}>
  <App />
</BloopyProvider>
```

It wraps `DirectionProvider`, `LocaleProvider`, `FeedbackProvider`, and Base UI's `CSPProvider`, which still work on their own. If a strict Content Security Policy blocks inline styles, pass its `nonce`, so `ScrollArea` and `Select` keep working.

In Next.js, server components can render Bloopy components and `BloopyProvider`. Call style helpers such as `buttonStyles` only from client components. On the server, change the element with `asChild` instead, such as `<Button asChild><Link href="/learn">Learn</Link></Button>`.
