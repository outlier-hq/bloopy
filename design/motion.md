# Motion

Fast, and no bounce. Every rule here comes from one question: how often will people see this? Something people see a hundred times a day should barely move.

- Ask how often people will see it. Things people use all day, or open with a key, such as the command palette or moving through a menu with the arrow keys, do not animate. Things they open now and then animate briefly. Rare moments, such as a celebration, may do more. Motion on something people see a hundred times a day makes it feel slow.
- Keep UI motion under 300ms, and let things leave 20 to 30% faster than they came. People wait for what arrives, not for what leaves. Use the duration tokens, not fixed milliseconds, so reduced motion can shorten them: `--duration-tooltip` (125ms), `--duration-popup` (180ms) for menus, selects, and popovers, `--duration-enter` (250ms) for dialogs and toasts, and `--duration-sheet` (300ms).
- Use the easing tokens: `ease-spring` for presses, toggles, and popups; `ease-spring-soft` for sheets and large surfaces; `ease-smooth` for colors and fills. None of them overshoot. Do not add bounce: it makes UI feel slow and toy-like.
- A press scales to 0.96 with `chunky`, never lower. Lower looks exaggerated. Dense rows that people press all day, such as menu items, table rows, and command palette items, only change color.
- Start a popup at 95% scale (97% for a tooltip), never smaller, and grow it from its trigger with `origin-(--transform-origin)`, so it looks like it came out of what people pressed.
- Never pop anything in from `scale-0`, not even a radio dot or a check mark. Start at `scale-95` with `opacity-0`. Something that grows from nothing has no shape to follow.
- Animate `transform` and `opacity` (`translate`, `scale`), not `width` or `height`. The browser must lay out the page again on each frame of a height change, so it stutters on phones. Height is fine only where Base UI measures it, as in `Accordion`.
- Animate a reward when it changes, not each time it appears. A streak that is already 12 days stays still. Motion says "this just happened", so motion on every visit says nothing.
- Do not add new keyframe animations for things Bloopy already animates.
- Respect reduced motion. Bloopy components already do: they keep short fades and drop movement. If you add motion, use `motion-safe:` or check `prefers-reduced-motion`, and keep opacity fades that help people follow a change.
