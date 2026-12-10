# Buttons

Most drift we see is an agent making every button `primary`. The flowchart below is here to stop that.

`Button` has eight variants: `primary`, `secondary`, `soft`, `ghost`, `success`, `warning`, `info`, and `destructive`. Nothing else exists. There is no `danger`, `error`, `outline`, or `link` variant. Red is always `destructive`.

A `Button` with no `variant` is `primary`. So write a `variant` on every other button.

Walk this from the top for each button. Stop at the first answer.

```text
Is it a "Check" button after the answer is checked?
 └── Yes → success if the answer is right, destructive if it is wrong
Does it lose something that people cannot get back, such as Quit lesson, Delete, or Reset progress?
 └── Yes → destructive. A big loss, such as all progress, asks in an AlertDialog. A small one, such as one note, is a HoldButton.
Does it spend something people earned, such as gems on a boost?
 └── Yes → warning
Is it the one main action of the screen, such as Save or Start lesson?
 └── Yes → primary (the default). Use block at the bottom of a phone screen.
Is it the least important action, such as Skip or Maybe later?
 └── Yes → ghost. Cancel is not: it is secondary.
Is it a quiet action next to others, such as Hint?
 └── Yes → soft
Default → secondary
```

Use `info` only for an action about help, such as "How it works", and never as the main action.

- Use at most one `primary` button per screen. The bright fill tells people where to press next. Two of them, and people must stop and read both. A screen with no main action, such as a settings screen that saves at once, has none.
- Use a role variant (`success`, `warning`, `info`, `destructive`) only for its meaning, never for its color. People learn that red loses something and green means right, so a green "Start" or a red "Close" sends them the wrong signal.
- Write labels in sentence case, with a verb: "Start lesson", not "START" or "Lesson". The verb says what happens on the press.
- While the action runs, disable the button and change its label to say what is happening, such as "Saving…". The disabled button ignores a second press. Keep the new label about as long as the old one, so the button keeps its width.

```tsx
// Do: one primary, and a variant on every other button
<Button block disabled={saving} onClick={save}>{saving ? "Saving…" : "Save"}</Button>
<Button variant="secondary" onClick={close}>Cancel</Button>

// Don't: no variant means primary, so this screen has two
<Button onClick={save}>Save</Button>
<Button onClick={close}>Cancel</Button>

// Don't: a spinner alone does not say what is happening
<Button disabled={saving}>{saving ? <Spinner /> : "Save"}</Button>

// Don't: danger does not exist, and green does not mean "go"
<Button variant="danger">Reset progress</Button>
<Button variant="success">Start lesson</Button>
```
