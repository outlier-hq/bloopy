# Right to left and other languages

Bloopy works in Arabic and in nine languages out of the box, as long as your own UI doesn't fight it. These rules are about that part.

## Right to left

- For Arabic, Hebrew, Persian, or Urdu, set `dir="rtl"` on the `html` element and pass `direction="rtl"` to `BloopyProvider`. Both are needed: `dir` mirrors the layout, and the provider makes arrow keys follow the reading direction.
- Use logical classes in your own UI: `ps-4`, `me-2`, `start-0`, `end-0`, `text-start`. Not `pl-4`, `mr-2`, `left-0`, or `text-left`. A logical class flips by itself in right-to-left text, and a physical one stays on the wrong side.
- Flip icons that point, such as arrows, with `rtl:-scale-x-100`. Give a sideways `translate-x` an `rtl:` variant too.
- Keep code and other left-to-right text in an element with `dir="ltr"`.

```tsx
// Do
<div className="flex items-center gap-3 ps-4 text-start">
  <span>Reminders</span>
  <ChevronRightIcon className="ms-auto rtl:-scale-x-100" />
</div>

// Don't: in Arabic, the padding and the arrow stay on the left
<div className="flex items-center gap-3 pl-4 text-left">
  <span>Reminders</span>
  <ChevronRightIcon className="ml-auto" />
</div>
```

## Language

- Components speak English without setup. For another language, add its pack (`locale-id`, `locale-es`, `locale-pt-br`, `locale-fr`, `locale-de`, `locale-ja`, `locale-zh-cn`, or `locale-ar`) and pass it to the provider: `<BloopyProvider locale="id" messages={idMessages}>`. Set the same `lang` on the `html` element, so screen readers use the right voice.
- Do not pass English words to a component only to name it, such as `label="Loading"` on a `Spinner`. The provider already gives it a name in the app's language, and your English words would win over it. Pass a prop when the words are about your app, such as `label="Saving your streak"`.
- Pass the react-day-picker locale to `Calendar` and to `DatePicker` (`calendarProps={{ locale }}`), so the month and the weekdays match.
