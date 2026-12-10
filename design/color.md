# Color

Color in Bloopy carries meaning first and decoration second. Green means right, red means something is lost, and lemon means XP, on every screen. Break that once and people stop trusting it.

Use role tokens, such as `bg-primary`, `text-primary-ink`, `bg-success-soft`, and `border-border`. Never hardcode a hex, `rgb()`, or `oklch()` value, and never use Tailwind's default palette (`bg-blue-500`). A theme preset and dark mode change every token at once, and a hardcoded color stays behind with the wrong contrast.

Walk this to pick a color. Stop at the first answer.

```text
Does the color say something?
 ├── Right, or done → success
 ├── Wrong, or something is lost → destructive
 ├── Needs attention before people go on → warning
 ├── Neutral news or help → info
 └── XP → xp. A streak → streak. Lives → heart.
Is it the brand, such as the main action or the current tab?
 └── Yes → primary
Is it decoration, such as a medal, an avatar, or a mascot?
 └── Yes → a candy hue: grape, bubblegum, tangerine, lemon, mint, sky, or cherry
Default → a surface token: background, card, muted, foreground, muted-foreground, or border
```

Every role and candy hue has four shades. Pick one:

- A filled shape: the bare name, such as `bg-success`. Put text on it with `-foreground`: `bg-primary text-primary-foreground`.
- A soft tint behind text: `-soft`. Put text on it with `-ink`: `bg-success-soft text-success-ink`. The plain fill color on a tint is below 4.5:1.

```tsx
// Do: a role for meaning, a candy hue for decoration
<p className="rounded-lg bg-success-soft p-4 text-success-ink">You met your goal.</p>
<Avatar className="bg-grape-soft text-grape-ink" />

// Don't: a hardcoded color, Tailwind's palette, and a role as decoration
<p className="bg-green-100 text-[#1a7f37]">You met your goal.</p>
<Avatar className="bg-destructive-soft" />
```

- Use roles only for their meaning. People learn that red means wrong in a lesson. A red avatar then reads as an error.
- Keep `xp` (lemon) for XP, `streak` (tangerine) for streaks, and `heart` (cherry) for lives, so they mean the same thing on every screen.
- Color chart series with `--chart-1` to `--chart-5`, in order, through a chart `config`. Do not color a series with a candy fill such as `--lemon`: the fills are too light to read as a mark.
- Do not add colors. To rebrand, pick a theme preset (`theme-blueberry`, `theme-lagoon`, `theme-licorice`, `theme-sorbet`, or `theme-toffee`), or tune one in the theme editor at https://outlier-hq.github.io/bloopy/themes and paste its CSS. Change role tokens by hand only for what the editor does not cover. A new color has no `-edge`, `-soft`, or `-ink` shade, and no dark mode value.
- Keep contrast: 4.5:1 for text, and 3:1 for the focus ring (`--ring`) and the edges of controls (`--input`). Lines (`--border`) are translucent decoration and may stay soft. Measure a new token pair before you use it.
