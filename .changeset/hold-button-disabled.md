---
"@bloopy/ui": patch
---

End the hold when an app sets `disabled` on a `HoldButton` that someone is holding. It used to keep running and call `onConfirm`.
