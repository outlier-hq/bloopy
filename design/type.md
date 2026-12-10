# Type

Two fonts, three weights. Fredoka is the one loud choice, and it stays in headings and big numbers.

- Use `font-display` (Fredoka) for headings and big numbers. Use the default `font-sans` (Nunito) for everything else, because Fredoka is hard to read in long text.
- Use semibold (600) for labels and headings, and medium (500) for body text. Do not use bold or extra bold: heavy labels read as generated, and fewer weights read as decided.
- Keep a label at one weight. Show that it is selected or current with color, not weight: a bolder label gets wider and can wrap.
- Do not use all caps, except for small eyebrow labels above a heading. All caps reads as shouting, and it is slower to read.
- Give titles `text-balance` and descriptions `text-pretty`, so a line never ends with one lonely word.
- Give every number that changes `tabular-nums`. In `font-display`, also wrap it in `Digits` from `@/lib/digits`. Fredoka has no tabular figures, so `tabular-nums` alone does nothing there, and the number grows and shrinks as it changes, and the text around it moves. Bloopy's own counters, such as `NumberTicker` and `Countdown`, already do this.

```tsx
// Do
<p className="font-display text-5xl tabular-nums">
  <Digits>{goal}</Digits> XP
</p>

// Don't: in Fredoka, the 1 in "10" is narrower than the 5 in "50", so the line jumps
<p className="font-display text-5xl tabular-nums">{goal} XP</p>
```

Some screen readers read the cells of `Digits` one by one. Where people need to hear the number, wrap the `Digits` in a `span` with `aria-hidden`, and put the plain number next to it in an `sr-only` span. `Digits` takes only `children`, so it cannot take `aria-hidden` itself.

```tsx
<span className="sr-only">{goal} XP</span>
<span aria-hidden="true"><Digits>{goal}</Digits> XP</span>
```
