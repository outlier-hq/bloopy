# Writing

This covers the words in your app: labels, messages, and empty states. The rules come from Emil Kowalski's unslop-writing skill. Readers have learned the habits of generated text, and once they spot one, they stop trusting the rest of the screen.

## Talk like a person

- Write short sentences, and talk to the person as "you". Mix in a longer one when a thought needs room. Every sentence at one length reads like a machine wrote it.
- Cheer people on with at most one exclamation mark and no all caps: "Nice one!", not "AMAZING!!!". Praise that shouts every time stops meaning anything.
- Say what went wrong and what to do next: "Enter your email to save your streak." Not "Something went wrong" or "Oops!".
- Have a point of view where it helps. "Five days in a row. Don't break it now." beats "Streak: 5 days".

## Strip the tells

- Use the plain word: "use", not "leverage" or "utilize"; "help", not "facilitate"; "show", not "showcase". The fancy word adds nothing, and it smells of a brochure.
- Say "is" and "has", not "serves as", "boasts", or "features".
- Cut filler: "in order to" is "to", and "it is important to note that" goes.
- Count the real items. If there are two, write two. Don't round a list up to three because three sounds complete.
- Use the same word for the same thing. If it's a "lesson", it's a "lesson" on every screen, never a "module" or a "unit" two screens later.
- Don't use em dashes. Use a period, a comma, or a colon before a list or an example.
- Write headings and labels in sentence case.
- Don't add emoji for decoration, and don't put a sparkle on anything that uses AI. Say what the feature does.
- Don't claim what you can't show. "Trusted by thousands" on a new app is invented, and people can tell.

## Check it

Read each screen once more and ask: "Which line would make someone think a model wrote this?" Fix that line, and ask again.

```tsx
// Do
<EmptyStateTitle>No lessons yet</EmptyStateTitle>
<EmptyStateDescription>Pick a course and your first lesson shows up here.</EmptyStateDescription>

// Don't: filler, a decorative emoji, and a claim with nothing behind it
<EmptyStateTitle>✨ Your learning journey awaits!</EmptyStateTitle>
<EmptyStateDescription>Unlock a seamless, world-class learning experience.</EmptyStateDescription>
```
