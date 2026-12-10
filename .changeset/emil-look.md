---
"@bloopy/ui": minor
---

Follow Emil Kowalski's rules on depth, pop-ins, and style (ADR-0014, proposed):

- Raised surfaces float on layered translucent shadows instead of a solid edge and a top shine. New tokens `--elevation-raised`, `--elevation-raised-hover`, and `--elevation-overlay` (Tailwind `shadow-raised`, `shadow-raised-hover`, `shadow-overlay`) collapse to a faint white ring in dark mode. `chunky` and `chunky-static` read `--chunky-shadow`. `--shine`, `--press-depth*`, `--card-edge`, `--secondary-edge`, and `--knob-edge` are removed, and so are `--chunky-edge`, `--chunky-depth`, and `--chunky-shine`.
- Nothing pops in from `scale-0`: radio dots, check marks, item indicators, chips, and `Celebration` start at 95% with a fade.
- The default primary is ink on warm paper surfaces, with a warm charcoal night. Grape stays as a candy. `--radius` is 10px instead of 16px. Labels are semibold (600) and body text is medium (500), and no label changes weight for a state.
- `ProgressRing` has an ink outline instead of an edge below the arc. Chart bars and `Rating` stars are flat. Theme presets no longer set a press depth.
