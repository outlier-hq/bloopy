---
title: "ADR-0016: Build on cmdk, Sonner, input-otp, and Motion"
status: proposed
owner: Founder
updated: 2026-12-10
---

# ADR-0016: Build on cmdk, Sonner, input-otp, and Motion

| Field | Value |
| --- | --- |
| Status | `proposed` |
| Date | 2026-12-10 |
| Owner | Founder |
| Scope | `CommandPalette`, `Toast`, `OtpField`, `SwipeActions`, `PullToRefresh`, `SlideToConfirm`, the pnpm catalog, the registry, and the bundle size budgets |
| Replaces | Part of [ADR-0001](0001-build-on-base-ui-and-tailwind.md): "every component on a Base UI primitive", for these six components. ADR-0001 stays `approved` for the rest of Bloopy. |
| Replaced by | None |
| Revisit when | The founder decides after trying it, Base UI ships a command palette, or one of these libraries stops being maintained |

## Context

This ADR is the fourth in the series that explores what Bloopy looks like if it follows Emil Kowalski's design skills everywhere they disagree with Bloopy. [ADR-0015](0015-take-aschild-and-forward-refs-and-drop-button-loading.md) did the API.

`AGENTS.md` said "Base UI first" against the skills' libraries:

| Component | The skills say | Bloopy did |
| --- | --- | --- |
| Command palette | cmdk | Base UI `Autocomplete` in a `Dialog` |
| Toast | Sonner | Base UI `Toast` |
| One-time code | input-otp | Base UI `OTPField` |
| Gestures | Motion, so a release carries the finger's speed | Pointer handlers and CSS transitions |

## Decision

We will build these components on the skills' libraries. Base UI stays for everything else, and for the dialogs, sheets, fields, and buttons around these.

- **`CommandPalette` on cmdk.** `CommandPaletteContent` is cmdk's `Command` inside the Base UI dialog or sheet. People write each command as a `CommandPaletteItem` in JSX, with `onSelect`, instead of passing `items`. A group takes a `heading`. cmdk filters and ranks the commands. `CommandPaletteCollection` and `CommandPaletteGroupLabel` are gone. The input is named by `searchLabel` on the content, because cmdk names the input from its own label.
- **`Toast` on Sonner.** `toast()` and `dismissToast()` keep their names and options, and `toast()` returns Sonner's ID. `Toaster` is Sonner's `Toaster`: toasts stack, spread out on hover, and swipe away up or sideways. Each toast is Bloopy's own card, with its tone, its cue, and its dismiss button. Sonner's hotkey, Alt+T, moves focus to the toasts.
- **`OtpField` on input-otp.** The code is one text box under a row of slots, inside a Base UI `Field.Control`. Paste, autofill, and password managers work as they do in a plain input. Each `OtpFieldSlot` takes its `index`. The slots are hidden from screen readers, which read the text box. The "Character 2 of 6" words are gone from every language pack.
- **Motion for gesture releases.** `createGestureValue` in `src/lib/spring.ts` holds a Motion value. While the finger moves, it follows at once. On release, it springs to the rest point with the finger's speed, with no overshoot, in about `--duration-release`. It uses `animateValue`, not `animate`, which is about 14 kB smaller. `SwipeActions`, `PullToRefresh`, and `SlideToConfirm` use it. A drag that starts mid-spring catches the element where it is. With reduced motion, the release is a 150ms ease-out.
- **The sheet stays on Base UI.** Base UI's `Drawer` already tracks the swipe and uses its speed for the release. Taking the sheet's drag away from Base UI would mean writing the drawer's focus, scroll lock, and dismiss logic again.
- **Dependencies.** `cmdk`, `sonner`, `input-otp`, and `motion` go in the pnpm catalog and in `@bloopy/ui`'s dependencies. The registry lists each one on the items that import it.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| Keep Base UI | One library, one way to do focus and ARIA. Smaller bundles. | The skills ask for the other libraries. | The founder wants to try the skills' version first. |
| Motion's `animate` | The documented API | About 14 kB more in each gesture component | `animateValue` does the same for one number. |
| Motion for the sheet too | Every drag uses one spring | Rewrites what Base UI's `Drawer` already does | Base UI already carries the swipe's speed. |
| A spring of our own | About 1 kB | A second spring model to keep right | The skills name Motion. |

## Consequences

- Four new runtime dependencies. A breaking change in any of them can break a component, as a Base UI change can.
- Bundle size, minified and gzipped, from `vp run size`:

  | Component | Before | After |
  | --- | ---: | ---: |
  | `CommandPalette` | 60.4 kB | 61.7 kB |
  | `Toast` | 25.4 kB | 21.4 kB |
  | `OtpField` | 19.7 kB | 17.4 kB |
  | `SwipeActions` | 15.1 kB | 32.6 kB |
  | `PullToRefresh` | 17.4 kB | 34.7 kB |
  | `SlideToConfirm` | 24.5 kB | 42.1 kB |

  Motion adds about 17.5 kB to each gesture component. An app that uses two of them pays for Motion once.
- The `CommandPalette` API breaks: `items`, `itemToStringValue`, `CommandPaletteCollection`, and `CommandPaletteGroupLabel` are gone, and items take `onSelect` and `closeOnSelect` instead of `onClick` and `closeOnClick`.
- The `OtpField` API breaks: a composed slot needs `index`, and `onValueChange` and `onValueComplete` get only the value.
- Sonner adds a stylesheet of its own when it loads, without a CSP nonce. An app with a strict Content Security Policy allows it by its hash. `BloopyProvider`'s `nonce` still covers Base UI.
- The cmdk and input-otp parts render their own elements, so they take no `asChild`. `tests/render.test.tsx` lists them with the reason.
- `AGENTS.md` no longer bans the `pick-ui-library` and `ask-sonner` skills.
