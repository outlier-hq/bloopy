# Rewards, messages, and sound

Rewards are the fun part, so they're the easiest to overdo. A reward has to mean something, or it's noise.

## Rewards and messages

- Reward real progress: a finished lesson, a goal met, a streak kept. Never reward a click, such as opening a page or saving settings. A reward that comes for nothing teaches people that rewards mean nothing.
- Use `Celebration` only for a level up or a finished course. Use a `toast()` with `tone: "xp"` for small wins. A big screen for a small win makes the big wins feel small.
- Show the reward right after the action that earned it, so people link the two.
- A lost streak or a wrong answer is gentle: a sad mascot and a clear next step, not a punishment. People who feel punished stop playing.
- Confirm that something happened with `toast()` from `@/components/ui/toast`. It takes one object with a `title` and a `tone`. The tones are `primary`, `success`, `warning`, `destructive`, `info`, and `xp`. `success`, `destructive`, and `xp` also play a cue. Render one `<Toaster />` near the root of the app.

```tsx
// Do: after a Save button, or a lesson
toast({ title: "Profile saved", tone: "success" });
toast({ title: "+20 XP", description: "Lesson done", tone: "xp" });

// Don't: toast has no methods, and there is no "error" tone
toast.success("Settings saved");
toast({ title: "Could not save", tone: "error" });
```

## Sound and haptics

- Keep both off by default. A sound that people did not ask for is loud in a classroom or on a train. Turn them on with `<BloopyProvider sound haptics>` only from a setting the person controls. Keep that setting in your app state, and pass it to the provider at the root: `sound={settings.sound}`.
- Do not play a cue on page load or on scroll. Play cues only in response to what the person does, so each sound means "you did that".
- Use the built-in cues. Components already play them, so do not call `play()` from a `Button`'s `onClick` as well. Two cues for one press sound like an echo.
- Give a custom pressable element `usePress`. On touch screens it plays the cue when the finger lifts, so a scroll that starts on the element stays silent.
