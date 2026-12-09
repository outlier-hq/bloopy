---
"@bloopy/ui": minor
---

Add the lesson kit. `Alert` shows a message inside a screen, such as "You are offline", in the info, success, warning, and destructive tones, with an icon or Bloop and an action. `AvatarGroup` stacks avatars with a ring and a "+N" count, and reads as one sentence to screen readers. `SpeechBubble` lets Bloop or a tutor speak, with a tail that points at the speaker and mirrors right to left. `AnswerFeedback` is the panel that slides up after "Check" in a lesson: right or wrong, why, and "Continue". It plays the success or error cue, moves focus to "Continue", and keeps clear of the home indicator. `Leaderboard` ranks people by XP in an ordered `List`, with medals for the top three, the current person highlighted, and promotion and demotion zones. `List` takes a `render` prop, so it can be an `ol`, and `Avatar` takes its size from an `AvatarGroup`.
