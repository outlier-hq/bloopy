---
"@bloopy/ui": minor
---

Follow Emil Kowalski's rules on the API and libraries (ADR-0015 and ADR-0016, proposed). These changes break existing code:

- Every part takes `asChild` instead of `render`. `<Button render={<a href="/learn" />}>Learn</Button>` becomes `<Button asChild><a href="/learn">Learn</a></Button>`. Every part is a `forwardRef` component with a `displayName`. The new `definePart` helper (registry item `part`) does both for your own parts.
- `Button` no longer takes `loading` or `loadingLabel`. While an action runs, disable the button and change its label, such as "Saving…". The `button.loading` words are gone from every language pack.
- `CommandPalette` is built on cmdk. Write each command as a `CommandPaletteItem` with `onSelect` in `CommandPaletteList`, and group commands with `CommandPaletteGroup` and its `heading`. `items`, `itemToStringValue`, `CommandPaletteCollection`, and `CommandPaletteGroupLabel` are removed, and `onClick` and `closeOnClick` on an item are now `onSelect` and `closeOnSelect`. Name the search input with `searchLabel` on `CommandPaletteContent`.
- `Toast` is built on Sonner. `toast()` and `dismissToast()` keep their options. Toasts stack, spread out on hover, and swipe away up or sideways. `toast()` returns a `ToastId`. Sonner adds its own stylesheet without a CSP nonce.
- `OtpField` is built on input-otp: one text box under the slots, so paste and password managers work as in a plain input. A composed `OtpFieldSlot` needs its `index`. `onValueChange` and `onValueComplete` get only the value. The `otpField` words are gone from every language pack.
- `SwipeActions`, `PullToRefresh`, and `SlideToConfirm` spring back with the finger's speed, using Motion. The new `createGestureValue` helper (registry item `spring`) does this for your own gestures.
- New dependencies: `cmdk`, `sonner`, `input-otp`, and `motion`.
