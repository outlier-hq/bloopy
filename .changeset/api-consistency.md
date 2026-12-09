---
"@bloopy/ui": minor
---

Make prop names consistent before 1.0. These are breaking changes:

- `PaginationLink` takes `active` instead of `isActive`.
- `Achievement` and `AchievementBadge` take `color` instead of `tone`, and `AchievementTone` is now `AchievementColor`. `LessonComplete` takes `achievement.color`.
- The `toast` type `error` is now `destructive`, and there is a new `warning` type.
- The `SwipeAction` variant `muted` is now `neutral`, and it is the default.

A new test checks the naming rules in "Name the props" in `docs/engineering/adding-a-component.md`.
