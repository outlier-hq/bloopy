# Shape and depth

Pressable things float on a soft shadow, and things you only read sit still on the same shadow. That's the whole depth system. If you catch yourself adding a border and a shadow and a gradient to one card, pick one.

- Make something look pressable only if it is pressable. Things people press use `Button`, `Choice`, `TabBarItem`, or the `chunky` utility. Things people only read use `Card` or `chunky-static`, which floats on the same shadow but does not press.
- Raise a surface with a shadow, not a border. Use `chunky`, `chunky-static`, `shadow-raised`, or, for a popup, `shadow-overlay`. A solid border is tuned to one background, and a translucent shadow sits well on any. Dark mode turns each shadow into a faint white ring by itself.
- Keep a border where a line separates things: a divider, a table cell, the edge of a text box. Use `border-border` for it.
- Do not hardcode radii or shadows. Use the `rounded-*` scale and the `--elevation-*` shadows. A theme preset changes them, and a hardcoded value does not follow.
- Do not add a shine, a solid edge under a fill, or a gradient. One gradient on a screen, at most, and only when it has a job.
- Keep corners modest. `--radius` is 10px on a 40px control. Do not make every surface `rounded-2xl`: pick the radius from the scale for its size. Use `rounded-full` only for icon buttons, switches, avatars, and pills.
- Nest corners. A surface that holds controls has the control radius plus its padding, as `Card` and `DialogContent` do: `rounded-[calc(var(--radius-lg)+1.25rem)]` with `p-5`. Then the gap between the two curves stays even.
