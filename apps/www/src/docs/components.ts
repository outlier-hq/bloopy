/**
 * The content of each component page. Demos live in `src/demos`, one file per demo, and each
 * page lists its demos by file name.
 */

/** One prop in the API reference. */
interface PropDoc {
  name: string;
  /** The TypeScript type, as people write it, for example `"sm" | "md" | "lg"`. */
  type: string;
  /** The default value as code, for example `"md"` or `true`. Leave it out when there is none. */
  default?: string;
  description: string;
}

/** One part that people import, such as `Button` or `SheetContent`. */
export interface PartDoc {
  name: string;
  /** What the part is for. Use it for compound components. */
  description?: string;
  /** The Base UI part it wraps, for example `Switch.Root`. Its props pass through. */
  baseUi?: string;
  /** The props that Bloopy adds or changes, and the props people need most. */
  props: PropDoc[];
}

/** One row of the keyboard table. */
export interface KeyDoc {
  /** The keys, for example `Space` or `ArrowUp ArrowDown`. Separate alternatives with a space. */
  keys: string;
  action: string;
}

export interface ComponentDoc {
  /** One or two sentences under the title. */
  lede: string;
  /** The registry item to install. */
  item: string;
  /**
   * For a compound component: how its parts nest, as a JSX skeleton with no props, for example
   * `<Card>` around `<CardHeader />`. Leave it out for a component with one part.
   */
  anatomy?: string;
  /** Demo file names in `src/demos`, without the extension. */
  demos: string[];
  /** Short rules for using the component well. */
  notes: string[];
  /** The Base UI docs page that the passthrough props come from, for example `switch`. */
  baseUi?: string;
  /** The API reference: one entry for each part people import. */
  api: PartDoc[];
  /** The keys that work on the component. Leave it empty when the component does not take focus. */
  keyboard: KeyDoc[];
  /** What screen reader and keyboard users get, and what the app must provide. */
  accessibility: string[];
}

const docs = {
  accordion: {
    anatomy: `<Accordion>
  <AccordionItem>
    <AccordionTrigger />
    <AccordionPanel />
  </AccordionItem>
</Accordion>`,
    demos: ["accordion", "accordion-multiple"],
    item: "accordion",
    lede: "Questions that open to show their answers. Each header shrinks a little when you press it, and its panel slides open.",
    notes: [
      "Use it for FAQs, settings groups, and course outlines: content that people scan, then open one part of.",
      "One panel opens at a time. Pass `multiple` to let several stay open.",
      "Give each `AccordionItem` a `value`, then pass `defaultValue` or `value` to `Accordion` to choose which panels are open.",
      "Keep the main action of a screen out of the panels. People may never open them.",
      "Pass `hiddenUntilFound` so the browser's find in page can search and open closed panels.",
    ],
    baseUi: "accordion",
    api: [
      {
        name: "Accordion",
        baseUi: "Accordion.Root",
        props: [
          {
            name: "defaultValue",
            type: "any[]",
            description:
              "The values of the items that start open, when the accordion controls itself.",
          },
          {
            name: "value",
            type: "any[]",
            description: "The values of the open items, when you control them.",
          },
          {
            name: "onValueChange",
            type: "(value: any[], details) => void",
            description: "Called when an item opens or closes.",
          },
          {
            name: "multiple",
            type: "boolean",
            default: "false",
            description: "Lets more than one item stay open.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Stops every item from opening or closing.",
          },
          {
            name: "hiddenUntilFound",
            type: "boolean",
            default: "false",
            description:
              "Keeps closed panels in the page, so find in page can open them.",
          },
        ],
      },
      {
        name: "AccordionItem",
        description: "One header and its panel.",
        baseUi: "Accordion.Item",
        props: [
          {
            name: "value",
            type: "any",
            description:
              "Names the item, so you can open it from code. Without it, the item gets an id.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the header and stops it from opening.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean, details) => void",
            description: "Called when this item opens or closes.",
          },
        ],
      },
      {
        name: "AccordionTrigger",
        description:
          "The header: an `h3` with a chunky button inside, and a chevron that flips.",
        baseUi: "Accordion.Trigger",
        props: [
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none.",
          },
        ],
      },
      {
        name: "AccordionPanel",
        description:
          "The content of an item. `className` styles the padded box inside the panel.",
        baseUi: "Accordion.Panel",
        props: [
          {
            name: "keepMounted",
            type: "boolean",
            default: "false",
            description:
              "Keeps the content in the page while the panel is closed.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Space Enter",
        action:
          "Opens or closes the focused panel. The header shrinks a little while the key is down.",
      },
      {
        keys: "Tab",
        action: "Moves focus to the next header, or into an open panel.",
      },
      { keys: "Shift+Tab", action: "Moves focus back." },
    ],
    accessibility: [
      "Each header is a `button` inside an `h3`. It has `aria-expanded`, and `aria-controls` points at its panel.",
      "Each open panel has the `region` role and is named by its header.",
      "Arrow keys do not move between headers, as the current ARIA Authoring Practices advise. Tab moves through them like any other buttons.",
      "A disabled header is a disabled `button`, so it leaves the tab order.",
      "With reduced motion, panels open at once.",
    ],
  },
  achievement: {
    demos: ["achievement"],
    item: "achievement",
    lede: "Medals for milestones. A locked achievement is gray, shows a lock, and can show progress.",
    notes: [
      "`AchievementBadge` is the medal alone. `Achievement` is a row with the medal, a title, and a description.",
      "Pass `progress` from 0 to 1 to show how close a locked achievement is.",
      "A badge that changes from locked to unlocked pops in with a shine.",
    ],
    api: [
      {
        name: "Achievement",
        description:
          "A row with the medal, a title, a description, and a progress bar while it is locked.",
        props: [
          {
            name: "title",
            type: "ReactNode",
            description: "Required. The name of the achievement.",
          },
          {
            name: "description",
            type: "ReactNode",
            description: "What the achievement is for.",
          },
          {
            name: "icon",
            type: "ReactNode",
            description: "Required. The icon on the medal.",
          },
          {
            name: "color",
            type: '"grape" | "bubblegum" | "tangerine" | "lemon" | "mint" | "sky"',
            default: '"grape"',
            description: "The candy color of an unlocked medal.",
          },
          {
            name: "unlocked",
            type: "boolean",
            default: "false",
            description:
              "Whether the person has earned it. A locked medal is gray and shows a lock.",
          },
          {
            name: "progress",
            type: "number",
            description:
              "Progress toward a locked achievement, from 0 to 1. The bar shows only while the achievement is locked.",
          },
        ],
      },
      {
        name: "AchievementBadge",
        description: "The medal alone, without the text. It renders a `span`.",
        props: [
          {
            name: "icon",
            type: "ReactNode",
            description: "Required. The icon on the medal.",
          },
          {
            name: "color",
            type: '"grape" | "bubblegum" | "tangerine" | "lemon" | "mint" | "sky"',
            default: '"grape"',
            description: "The candy color of an unlocked medal.",
          },
          {
            name: "unlocked",
            type: "boolean",
            default: "true",
            description:
              "Whether the medal is earned. Note that the default differs from `Achievement`.",
          },
          {
            name: "size",
            type: '"md" | "lg"',
            default: '"md"',
            description: "The size: 64 or 96 pixels.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      '`Achievement` adds "unlocked" or "locked" after the title for screen readers, so the state does not rely on color.',
      "The progress bar has the `progressbar` role, so screen readers read how close the achievement is.",
      '`AchievementBadge` hides its icon from screen readers. Put its name in text next to it, or pass `role="img"` and an `aria-label`.',
      "With reduced motion, the medal appears without the pop, and the shine does not show.",
    ],
  },
  alert: {
    anatomy: `<Alert>
  <AlertIcon />
  <AlertContent>
    <AlertTitle />
    <AlertDescription />
  </AlertContent>
  <AlertAction />
</Alert>`,
    demos: ["alert", "alert-mascot"],
    item: "alert",
    lede: 'A message inside a screen, such as "You are offline", "No hearts left", or a tip. It comes in four tones, with an icon or Bloop, and an optional action.',
    notes: [
      "Pick the tone by meaning: `info` for a tip, `success` for good news, `warning` for something people should know, and `destructive` for a problem that blocks them.",
      "Say what happened in `AlertTitle`, and what to do next in `AlertDescription`.",
      'Put one small button in `AlertAction`, such as "Retry". It sits at the end of the row and wraps under the text when the alert is narrow.',
      "Use `AlertIcon` for most alerts. Use `AlertMascot` for a moment that matters to the person, such as no hearts left. Do not use both.",
      "An alert stays on the screen. To confirm something that just happened, use `toast()`. To ask a question, use a `Dialog` or an `AlertDialog`.",
    ],
    api: [
      {
        name: "Alert",
        description:
          "The tinted card that holds the other parts. It renders a `div`, with no role.",
        props: [
          {
            name: "tone",
            type: '"info" | "success" | "warning" | "destructive"',
            default: '"info"',
            description: "The color, and so what the alert means.",
          },
          {
            name: "role",
            type: '"status" | "alert"',
            description:
              "Leave it out for an alert that is on the screen from the start. Pass `status` when the alert appears in response to something, and `alert` only when people must act at once.",
          },
        ],
      },
      {
        name: "AlertIcon",
        description:
          "A round candy bubble with an icon that fits the tone. Pass an `svg` as children to use your own.",
        props: [],
      },
      {
        name: "AlertMascot",
        description:
          "Bloop, in a mood and a color that fit the tone. It takes the `Mascot` props.",
        props: [
          {
            name: "mood",
            type: '"happy" | "cheer" | "wow" | "sad" | "sleepy"',
            description:
              "The mood. By default it is `happy` for info, `cheer` for success, `wow` for a warning, and `sad` for destructive.",
          },
          {
            name: "label",
            type: "string",
            description:
              "Describes Bloop for screen readers. Leave it out when Bloop is decoration.",
          },
        ],
      },
      {
        name: "AlertContent",
        description:
          "Holds the title and the description, and takes the space left in the row.",
        props: [],
      },
      {
        name: "AlertTitle",
        description: "The short headline, in the tone's ink. It renders a `p`.",
        props: [],
      },
      {
        name: "AlertDescription",
        description:
          "One or two sentences about what happened and what to do next.",
        props: [],
      },
      {
        name: "AlertAction",
        description: "Holds one or two small buttons at the end of the row.",
        props: [],
      },
    ],
    keyboard: [],
    accessibility: [
      'An alert has no role by default, so screen readers read it in place, with the rest of the screen. Do not give an alert that is there from the start `role="alert"`: screen readers would interrupt people to read it.',
      'When an alert appears in response to something, such as the connection dropping, pass `role="status"`, so screen readers read it when they are idle. Pass `role="alert"` only when people must act at once. Render the alert empty first, or keep it on the screen, so screen readers notice the change.',
      "The icon and Bloop are decoration, so screen readers skip them. The title must say what the tone means, because color alone does not.",
    ],
  },
  "alert-dialog": {
    anatomy: `<AlertDialog>
  <AlertDialogTrigger />
  <AlertDialogContent>
    <AlertDialogTitle />
    <AlertDialogDescription />
    <AlertDialogFooter>
      <AlertDialogClose />
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    demos: ["alert-dialog"],
    item: "alert-dialog",
    lede: "A card that asks people to confirm something they cannot undo, such as quitting a lesson. People must pick an answer to close it.",
    notes: [
      "Use it only for an action that loses something, such as progress, a streak, or a saved item. For other questions, use a `Dialog`.",
      "Ask a question in `AlertDialogTitle`, and say what people lose in `AlertDialogDescription`.",
      'Give it two answers with verbs, such as "Keep going" and "Quit". Put the safe answer first in `AlertDialogFooter`, so it gets focus. Make the risky one `destructive`.',
      "It has no close button, and a tap on the backdrop does not close it. Esc closes it without an answer.",
      "It shares its card, backdrop, and motion with `Dialog`, so it installs the `dialog` item too.",
    ],
    baseUi: "alert-dialog",
    api: [
      {
        name: "AlertDialog",
        baseUi: "AlertDialog.Root",
        description: "Holds the state of the alert dialog. It renders nothing.",
        props: [
          {
            name: "open",
            type: "boolean",
            description:
              "Whether the alert dialog is open, when you control it.",
          },
          {
            name: "defaultOpen",
            type: "boolean",
            default: "false",
            description:
              "Whether the alert dialog starts open, when it controls itself.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean, details) => void",
            description: "Called when the alert dialog opens or closes.",
          },
        ],
      },
      {
        name: "AlertDialogTrigger",
        baseUi: "AlertDialog.Trigger",
        description:
          "The button that opens the alert dialog. Pass `asChild` with `<Button>` inside to make it a Bloopy button.",
        props: [],
      },
      {
        name: "AlertDialogContent",
        baseUi: "AlertDialog.Popup",
        description:
          "The card, with its backdrop. It scales in from 96%, like `DialogContent`, and has no close button.",
        props: [],
      },
      {
        name: "AlertDialogTitle",
        baseUi: "AlertDialog.Title",
        description:
          "The question. Screen readers read it as the name of the alert dialog.",
        props: [],
      },
      {
        name: "AlertDialogDescription",
        baseUi: "AlertDialog.Description",
        description:
          "What people lose if they go ahead. Screen readers read it with the title.",
        props: [],
      },
      {
        name: "AlertDialogFooter",
        description:
          "A row for the two answers. On narrow screens, they stack and the last one sits on top. It renders a `div`.",
        props: [],
      },
      {
        name: "AlertDialogClose",
        baseUi: "AlertDialog.Close",
        description:
          "A button that closes the alert dialog. Pass `asChild` with `<Button>` inside to make it a Bloopy button, and `onClick` to run the action.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Enter Space",
        action: "On the trigger, opens the alert dialog.",
      },
      { keys: "Esc", action: "Closes the alert dialog without an answer." },
      {
        keys: "Tab Shift+Tab",
        action:
          "Moves between the answers. Focus stays in the alert dialog while it is open.",
      },
    ],
    accessibility: [
      "Has the `alertdialog` role, so screen readers announce it at once. `AlertDialogTitle` gives it its name, and `AlertDialogDescription` its description.",
      "Focus moves to the first answer when it opens, and goes back to the trigger when it closes.",
      "With reduced motion, the alert dialog appears and goes away without the pop.",
    ],
  },
  "answer-feedback": {
    anatomy: `<AnswerFeedback>
  <AnswerFeedbackTitle />
  <AnswerFeedbackDescription />
  <AnswerFeedbackAction />
</AnswerFeedback>`,
    demos: ["answer-feedback"],
    item: "answer-feedback",
    lede: 'The panel that slides up after people press "Check" in a lesson: right or wrong, why, and "Continue". It plays the success or the error cue.',
    notes: [
      'Render it in place of the "Check" button, at the bottom of the lesson screen. Give the screen `overflow-hidden`, so the panel slides up from its edge.',
      'Keep the title short and kind: "Nice one!" or "Not quite". Put the right answer, or a fact to remember, in `AnswerFeedbackDescription`.',
      "Mark the answers too: pass `status` to each `Choice`, so the wrong one shakes and the right one turns green.",
      "It plays the success or the error cue when it appears. Do not play one yourself as well. Pass `cue={false}` to turn it off.",
      'When people press "Continue", the panel goes away. Move focus to the next question, for example to its prompt with `tabIndex={-1}`.',
      "It keeps clear of the home indicator on phones with a bottom safe area.",
    ],
    api: [
      {
        name: "AnswerFeedback",
        description:
          "The tinted panel, with the right or wrong icon. It renders a `div`.",
        props: [
          {
            name: "status",
            type: '"correct" | "incorrect"',
            description:
              "Required. Whether the answer was right. It sets the color, the icon, and the cue.",
          },
          {
            name: "statusLabel",
            type: "string",
            default: '"Correct" or "Incorrect"',
            description:
              "What screen readers hear before the title. By default it comes from `LocaleProvider`.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the success or the error cue when the panel appears. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "AnswerFeedbackTitle",
        description: 'The verdict, such as "Nice one!". It renders a `p`.',
        props: [],
      },
      {
        name: "AnswerFeedbackDescription",
        description: "Why: the right answer, or a fact to remember.",
        props: [],
      },
      {
        name: "AnswerFeedbackAction",
        description:
          'The button that moves on, usually "Continue". It is a large `Button` that fills the width, in the panel\'s color. It takes the `Button` props.',
        props: [
          {
            name: "autoFocus",
            type: "boolean",
            default: "true",
            description:
              "Moves focus to the button when the panel appears, so Enter or Space continues.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Enter Space",
        action: 'Presses "Continue", which has focus when the panel appears.',
      },
    ],
    accessibility: [
      'The "Check" button that people pressed goes away, so focus moves to "Continue" and does not get lost.',
      'Screen readers read the result with the button: "Continue, button. Correct. Nice one! The answer is Lisbon." The word before the title comes from `statusLabel`.',
      "The result does not rely on color: the icon and the title say it too.",
      "With reduced motion, the panel fades in place instead of sliding up, and the icon does not pop.",
    ],
  },
  "aspect-ratio": {
    demos: ["aspect-ratio"],
    item: "aspect-ratio",
    lede: "A box that keeps its shape as its width changes, for pictures, video, and lesson thumbnails.",
    notes: [
      "Pass `ratio` as width divided by height: `16 / 9` for video, `4 / 3` for a photo, and `1` for a square, the default.",
      "The element inside fills the box. A picture or a video is cropped to fit with `object-fit: cover`. Add `object-contain` to the picture to show all of it.",
      "Round the corners and add an edge with `className`, such as `rounded-xl border-2 border-border`, so it sits in a card like the other surfaces.",
      "It uses the CSS `aspect-ratio` property, so the box keeps its space before the picture loads and the page does not jump.",
    ],
    api: [
      {
        name: "AspectRatio",
        description: "It renders a `div` and takes its props.",
        props: [
          {
            name: "ratio",
            type: "number",
            default: "1",
            description: "The width divided by the height.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      'The box has no role. Give each picture inside it an `alt` text, or `alt=""` when it is decoration.',
      "Give a video captions, and do not play it with sound on its own.",
    ],
  },
  autocomplete: {
    anatomy: `<Autocomplete>
  <AutocompleteInput />
  <AutocompleteContent>
    <AutocompleteStatus />
    <AutocompleteEmpty />
    <AutocompleteList>
      <AutocompleteItem />
      <AutocompleteSeparator />
      <AutocompleteGroup>
        <AutocompleteGroupLabel />
        <AutocompleteCollection>
          <AutocompleteItem />
        </AutocompleteCollection>
      </AutocompleteGroup>
    </AutocompleteList>
  </AutocompleteContent>
</Autocomplete>`,
    demos: ["autocomplete", "autocomplete-async"],
    item: "autocomplete",
    lede: "A text input that suggests values as you type, such as a city or a username. The typed text is the value: pick a suggestion, or keep your own words.",
    notes: [
      "Pick the right control. Use `Autocomplete` for free text with hints, such as a city, a username, or a search. Use `Combobox` when people must pick one of the options in a list, such as a country. Use `Select` for a short, fixed list. Use `CommandPalette` to run actions or go to pages.",
      "The value is a string: the text in the input. Read it with `value` and `onValueChange`, or with `name` in a form. Picking a suggestion puts its text in the input.",
      "Put the autocomplete in a `Field` with a `FieldLabel`. The label names the input.",
      "It looks like `Combobox`, and shares its parts: the soft well, the raised list, and the 48-pixel options. There is no chevron by default, because people type first. Pass `showTrigger` to `AutocompleteInput` to show every suggestion with one press.",
      "For suggestions from a server, pass the results as `items` and `filter={null}`, and put “Searching…” or “3 people found” in `AutocompleteStatus`. Screen readers announce it.",
      "Write the `AutocompleteEmpty` message so people know their own text still counts, such as “No city in our list matches. You can keep what you typed.”",
      'Pass `mode="both"` to fill the rest of the highlighted suggestion into the input as people move through the list.',
      "The list stays a dropdown on phones, because the on-screen keyboard leaves no room for a sheet.",
    ],
    baseUi: "autocomplete",
    api: [
      {
        name: "Autocomplete",
        baseUi: "Autocomplete.Root",
        props: [
          {
            name: "items",
            type: "Item[] | { value, items }[]",
            description:
              "The suggestions. Pass groups, each with `value` and `items`, to show headings.",
          },
          {
            name: "value",
            type: "string",
            description: "The text in the input, when you control it.",
          },
          {
            name: "defaultValue",
            type: "string",
            description:
              "The text at first, when the autocomplete keeps its own state.",
          },
          {
            name: "onValueChange",
            type: "(value: string, details) => void",
            description:
              "Called when people type, clear the input, or pick a suggestion.",
          },
          {
            name: "mode",
            type: '"list" | "both" | "inline" | "none"',
            default: '"list"',
            description:
              "`list` filters the suggestions. `both` also fills the highlighted suggestion into the input. `inline` and `none` keep every suggestion.",
          },
          {
            name: "filter",
            type: "((item, query) => boolean) | null",
            description:
              "Decides which suggestions match. Pass `null` when a server already filtered them.",
          },
          {
            name: "itemToStringValue",
            type: "(item) => string",
            description:
              "The text of an object suggestion, for the input and the form. Items with a `label` key need none.",
          },
          {
            name: "autoHighlight",
            type: "boolean",
            default: "false",
            description:
              "Highlights the first match as people type, so Enter picks it.",
          },
          {
            name: "submitOnItemClick",
            type: "boolean",
            default: "false",
            description:
              "Submits the form when people pick a suggestion, as in a search box.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a pop when people pick a suggestion. Typing plays nothing. Needs a `FeedbackProvider`.",
          },
          {
            name: "name",
            type: "string",
            description:
              "The field name, when the autocomplete is part of a form.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the input and stops the list from opening.",
          },
        ],
      },
      {
        name: "AutocompleteInput",
        description:
          "The text input in a soft well, with a clear button. `className` goes on the well; other props go on the input.",
        baseUi: "Autocomplete.Input",
        props: [
          {
            name: "placeholder",
            type: "string",
            description: "Shown when the input is empty.",
          },
          {
            name: "showClear",
            type: "boolean",
            default: "true",
            description:
              "Shows a button that clears the text. It appears only when there is text.",
          },
          {
            name: "showTrigger",
            type: "boolean",
            default: "false",
            description: "Shows the chevron button that opens the list.",
          },
          {
            name: "clearLabel",
            type: "string",
            default: '"Clear"',
            description: "The name of the clear button, for screen readers.",
          },
          {
            name: "triggerLabel",
            type: "string",
            default: '"Show suggestions"',
            description:
              "The name of the chevron button, for screen readers. In a `Field`, the button takes the field's label instead.",
          },
        ],
      },
      {
        name: "AutocompleteContent",
        description:
          "The popup: a raised card that grows open below the input. It is `ComboboxContent`.",
        baseUi: "Autocomplete.Popup",
        props: [
          {
            name: "side",
            type: '"top" | "bottom"',
            default: '"bottom"',
            description: "The side of the input that the list opens on.",
          },
          {
            name: "sideOffset",
            type: "number",
            default: "10",
            description: "The gap between the input and the list, in pixels.",
          },
        ],
      },
      {
        name: "AutocompleteList",
        description:
          "The scrolling list. Pass a function as its child to render each match.",
        baseUi: "Autocomplete.List",
        props: [],
      },
      {
        name: "AutocompleteItem",
        description:
          "One suggestion: a big touch row. Picking it puts its text in the input.",
        baseUi: "Autocomplete.Item",
        props: [
          {
            name: "value",
            type: "Item",
            description: "The suggestion this row stands for.",
          },
        ],
      },
      {
        name: "AutocompleteStatus",
        description:
          "A polite live region at the top of the list, for “Searching…” or the number of results. It hides when it is empty.",
        baseUi: "Autocomplete.Status",
        props: [],
      },
      {
        name: "AutocompleteEmpty",
        description: "The message that shows when no suggestion matches.",
        baseUi: "Autocomplete.Empty",
        props: [],
      },
      {
        name: "AutocompleteGroup",
        description:
          "Groups suggestions under an `AutocompleteGroupLabel`. Render its items with `AutocompleteCollection`.",
        baseUi: "Autocomplete.Group",
        props: [],
      },
      {
        name: "AutocompleteSeparator",
        description: "A round line between groups.",
        baseUi: "Autocomplete.Separator",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "ArrowDown ArrowUp",
        action:
          "Opens the list, then moves to the next or previous suggestion. Focus stays in the input.",
      },
      {
        keys: "Enter",
        action:
          "Puts the highlighted suggestion in the input and closes the list. With no highlight, keeps the typed text.",
      },
      {
        keys: "Escape",
        action: "Closes the list. When the list is closed, clears the text.",
      },
      {
        keys: "Home End",
        action: "Moves the cursor to the start or end of the input.",
      },
    ],
    accessibility: [
      "The input is a combobox with `aria-autocomplete`, and the list is a listbox of options. Focus stays in the input while the arrow keys move a highlight through the list, so people can keep typing.",
      "`AutocompleteStatus` and `AutocompleteEmpty` are live regions, so screen readers hear when results load or nothing matches.",
      "Give the autocomplete a name with `FieldLabel`, or `aria-label` on `AutocompleteInput`.",
      "The clear button is named with `clearLabel`. It is for pointers and touch; keyboard users press Escape.",
      "The text is 16 pixels, so iOS does not zoom in, and each suggestion is 48 pixels tall.",
    ],
  },
  avatar: {
    demos: ["avatar"],
    item: "avatar",
    lede: "A round picture with a chunky ring. Without a picture, it shows initials on a color picked from the name.",
    notes: [
      "Pass `name` always. Screen readers read it, and it picks the fallback color.",
      "Pass `src` for a picture. The initials show while it loads or when it fails.",
    ],
    baseUi: "avatar",
    api: [
      {
        name: "Avatar",
        baseUi: "Avatar.Root",
        props: [
          {
            name: "name",
            type: "string",
            description:
              "Required. The person's name. It gives the picture its alternative text, and the fallback its initials and color.",
          },
          {
            name: "src",
            type: "string",
            description:
              "The picture URL. The initials show while it loads or when it fails.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "xl"',
            default: '"md"',
            description: "The diameter: 32, 44, 64, or 96 pixels.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "The picture uses `name` as its alternative text.",
      "Without a picture, screen readers read the full name, not the initials.",
      "When the name already shows next to the avatar, pass `aria-hidden` so screen readers do not read it twice.",
    ],
  },
  "avatar-group": {
    demos: ["avatar-group"],
    item: "avatar-group",
    lede: 'A stack of overlapping avatars with a "+N" count, for "3 friends are learning this".',
    notes: [
      'Pass `label` always: one sentence that says what the group means, such as "5 friends are learning Spanish". Screen readers read it, and not each name.',
      'Pass `max` to show a few avatars and a "+N" count for the rest. When you know more people than you have avatars for, pass `total` too.',
      "Pass `size` to the group, not to each avatar. The count takes the same size.",
      'Each avatar has a ring in the card color. On the page background, set `--avatar-ring`, for example `className="[--avatar-ring:var(--background)]"`.',
      "It is not pressable. To open a list of the people, wrap it in a `Button` or a link with its own name.",
    ],
    api: [
      {
        name: "AvatarGroup",
        description:
          "It renders a `div` with the `img` role. Put `Avatar`s in it.",
        props: [
          {
            name: "label",
            type: "string",
            description:
              'Required. One sentence that screen readers read for the whole group, such as "3 friends are learning this".',
          },
          {
            name: "max",
            type: "number",
            description:
              'The most avatars to show. The rest become a "+N" count. It shows every avatar by default.',
          },
          {
            name: "total",
            type: "number",
            description:
              'How many people there are in all, when you pass only some of their avatars. The "+N" count shows the people with no avatar on screen.',
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "xl"',
            default: '"md"',
            description:
              "The size of every avatar in the group and of the count.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "The group is one image with one name, from `label`. Screen readers do not read each name or the count.",
      "When the same sentence shows as text next to the group, pass `aria-hidden` to the group, so screen readers do not read it twice.",
      "The overlap uses logical margins, so the stack runs from the right in a right-to-left layout.",
    ],
  },
  badge: {
    demos: ["badge"],
    item: "badge",
    lede: "A small pill for a status, a count, or a label. It does not press.",
    notes: [
      "Use `soft` for most labels and `solid` for counts and rewards that need to stand out.",
      "Use the `xp` and `streak` tones only for XP and streaks, so they keep their meaning.",
    ],
    api: [
      {
        name: "Badge",
        description: "It renders a `span` and takes its props.",
        props: [
          {
            name: "tone",
            type: '"primary" | "neutral" | "success" | "warning" | "info" | "destructive" | "xp" | "streak"',
            default: '"primary"',
            description: "The color, and so what the badge means.",
          },
          {
            name: "variant",
            type: '"soft" | "solid"',
            default: '"soft"',
            description:
              "`soft` is a pastel tint. `solid` is a full candy fill for counts and alerts.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "Renders a plain `span` with no role. Screen readers read its text.",
      'Do not rely on color alone. The text must say what the badge means, such as "New" or "Done".',
      'For a bare count, add hidden text, such as `<span className="sr-only">unread</span>`.',
    ],
  },
  breadcrumb: {
    anatomy: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink />
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <Menu>
        <MenuTrigger asChild><BreadcrumbEllipsis /></MenuTrigger>
        <MenuContent />
      </Menu>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage />
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
    demos: ["breadcrumb", "breadcrumb-collapsed"],
    item: "breadcrumb",
    lede: "The trail of pages above the current one, such as Courses › Spanish › Unit 2. Each page is a small pill that tints on hover.",
    notes: [
      "Use it on desktop screens that sit deep in a tree, such as a lesson inside a unit inside a course. On a phone, a `TopAppBar` with a Back button is usually better.",
      "End the trail with a `BreadcrumbPage` for the current page. It is not a link.",
      "For a long trail, keep the first page and the last two, and put the rest behind a `BreadcrumbEllipsis` that opens a `Menu`, as in the second example. On a phone the menu is a sheet.",
      'Pass `asChild` with `<Link to="...">` inside to `BreadcrumbLink` to use your router\'s link.',
      "The chevrons point the way the trail reads, so they flip in right to left. The trail wraps onto a second line instead of scrolling sideways.",
    ],
    api: [
      {
        name: "Breadcrumb",
        description:
          'The landmark. It renders a `nav` named "Breadcrumb" and takes its props. Pass `aria-label` to name it in another language.',
        props: [],
      },
      {
        name: "BreadcrumbList",
        description:
          "The ordered list of pages. It renders an `ol` and wraps when it runs out of room.",
        props: [],
      },
      {
        name: "BreadcrumbItem",
        description: "One page. It renders an `li`.",
        props: [],
      },
      {
        name: "BreadcrumbLink",
        description:
          "A page above the current one. It renders an `a`, and shrinks a little when pressed.",
        props: [
          {
            name: "asChild",
            type: "boolean",
            description:
              'Renders its one child instead, with its props and styles. Use it for your router\'s link, such as `<Link to="/courses" />`.',
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "BreadcrumbPage",
        description:
          'The current page. It renders a `span` with `aria-current="page"`.',
        props: [],
      },
      {
        name: "BreadcrumbSeparator",
        description:
          "The chevron between two pages. It renders an `li` that screen readers skip. Pass children to use another mark.",
        props: [],
      },
      {
        name: "BreadcrumbEllipsis",
        baseUi: "Button",
        description:
          "Stands in for the hidden middle of a long trail. Use it as a menu trigger: `<MenuTrigger asChild><BreadcrumbEllipsis /></MenuTrigger>`.",
        props: [
          {
            name: "aria-label",
            type: "string",
            default: '"Show more pages"',
            description: "The name of the button, for screen readers.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action: "Moves focus through the links and the ellipsis button.",
      },
      { keys: "Enter", action: "Follows the link that has focus." },
      {
        keys: "Enter Space",
        action: "On the ellipsis, opens the menu of hidden pages.",
      },
    ],
    accessibility: [
      'The trail is a `nav` named "Breadcrumb", so screen reader users can jump to it, and an ordered list, so they hear how many pages it has.',
      'The current page has `aria-current="page"`.',
      "The separators are hidden from screen readers, so they hear only the pages.",
      'The ellipsis is a button named "Show more pages". Its menu takes its name from it.',
    ],
  },
  button: {
    demos: ["button", "button-sizes", "button-loading"],
    item: "button",
    lede: "The button that started it all. It shrinks a little when you press it and glides back when you let go.",
    notes: [
      "Use one `primary` button per screen for the main action.",
      "Use `IconButton` for a button with only an icon, and give it an `aria-label`.",
      "Pass `block` to fill the width, for example at the bottom of a phone screen.",
      "Use `buttonStyles()` to style a link as a button. In a Next.js server component, pass `asChild` with a `<Link>` inside instead, because `buttonStyles` lives in a client file.",
      'While the action runs, such as a save or a form submit, disable the button and change its label to say what is happening: `disabled={saving}` and "Saving…". Bloopy follows Emil Kowalski here (ADR-0015).',
      "The press works with touch, mouse, and keyboard (Space and Enter).",
    ],
    baseUi: "button",
    api: [
      {
        name: "Button",
        baseUi: "Button",
        props: [
          {
            name: "variant",
            type: '"primary" | "secondary" | "soft" | "success" | "warning" | "info" | "destructive" | "ghost"',
            default: '"primary"',
            description: "The color and weight of the button.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"',
            default: '"md"',
            description:
              "The height, padding, and corners. The icon sizes are round.",
          },
          {
            name: "block",
            type: "boolean",
            default: "false",
            description:
              "Stretches the button to the full width of its container.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Turns the button gray and stops presses.",
          },
        ],
      },
      {
        name: "IconButton",
        description:
          "A round button that holds only an icon. It takes every `Button` prop except `size` and `block`.",
        props: [
          {
            name: "aria-label",
            type: "string",
            description:
              "Required. The accessible name, because an icon alone does not say what the button does.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "The diameter: 40, 48, or 56 pixels.",
          },
        ],
      },
      {
        name: "buttonStyles",
        description:
          "A function that returns the button classes, for an element that is not a `Button`, such as a link.",
        props: [
          {
            name: "options",
            type: "{ variant?, size?, block? }",
            description: "The same options as the `Button` props.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Space Enter",
        action:
          "Presses the button. It shrinks a little while the key is down.",
      },
      { keys: "Tab", action: "Moves focus to the next control." },
    ],
    accessibility: [
      "Renders a native `button` element, so screen readers announce it as a button.",
      "A disabled button stays in the tab order with `aria-disabled` when you pass `focusableWhenDisabled`.",
      "Give an `IconButton` an `aria-label`. TypeScript requires it.",
    ],
  },
  "button-group": {
    anatomy: `<ButtonGroup>
  <Button />
  <ButtonGroupSeparator />
  <Button />
</ButtonGroup>`,
    demos: ["button-group", "button-group-split", "button-group-vertical"],
    item: "button-group",
    lede: "Related buttons joined into one chunky bar, such as Previous and Next, or a split button. The inner corners go square, and each button still presses on its own.",
    notes: [
      "Use it for two or three actions that belong together, such as Previous and Next, or Zoom in and Zoom out.",
      "For a split button, put the main action first, then a `ButtonGroupSeparator`, then a `MenuTrigger` that renders an icon `Button` with a chevron. Give the trigger an `aria-label`, such as “More ways to publish”.",
      "Use one variant for every button in a group. `secondary` buttons share their border, so they need no separator. Filled buttons, such as `primary`, need a `ButtonGroupSeparator` between them.",
      'Pass `orientation="vertical"` to stack the buttons, such as a zoom control.',
      "The group mirrors in a right-to-left layout: the first button sits on the right.",
      "To hold a set of tools that people move through with the arrow keys, use a `Toolbar`. To turn options on and off, use a `ToggleGroup`.",
    ],
    api: [
      {
        name: "ButtonGroup",
        description:
          "A `div` with the `group` role. Other props go on the `div`.",
        props: [
          {
            name: "aria-label",
            type: "string",
            description:
              "The name of the group, such as “Lessons”. Or pass `aria-labelledby`.",
          },
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "Lays the buttons in a row, or in a column.",
          },
        ],
      },
      {
        name: "ButtonGroupSeparator",
        description:
          "A line between two filled buttons. It runs across the group: up and down in a row, side to side in a column.",
        baseUi: "Separator",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action: "Moves to the next button. Each button is a stop.",
      },
      { keys: "Space Enter", action: "Presses the focused button." },
    ],
    accessibility: [
      "Renders a `div` with the `group` role. Name it with `aria-label` or `aria-labelledby`, so screen readers say what the buttons are for.",
      "Each button keeps its own name and tab stop. There is no roving focus, because the buttons run actions and do not share a state.",
      "A focused button rises above its neighbors, so its whole focus ring shows.",
      "An icon-only button in a group, such as the menu trigger of a split button, needs an `aria-label`.",
    ],
  },
  calendar: {
    demos: ["calendar", "calendar-range"],
    item: "calendar",
    lede: "A month of big round days. Each day shrinks a little when you press it, and the one you pick pops up as a raised candy bubble.",
    notes: [
      'Pass `mode="single"` with `selected` and `onSelect` to pick one day, or `mode="range"` to pick a start and an end.',
      "To pick a date in a form, use `DatePicker`. It opens this calendar from a field and closes it after a pick.",
      "Today has a soft tint. Days from the months before and after show muted, so every week is full. Pass `showOutsideDays={false}` to hide them.",
      "Block days with `disabled`, for example `disabled={{ before: new Date() }}` for days in the past. Limit the months with `startMonth` and `endMonth`.",
      "Calendar is built on DayPicker (`react-day-picker`) and takes all of its props. See daypicker.dev for the full list. To translate the month and the weekdays, pass a `locale` from `react-day-picker/locale`.",
      "It reads the direction from `DirectionProvider`, so the arrows and the arrow keys mirror in right-to-left text.",
    ],
    api: [
      {
        name: "Calendar",
        description:
          "Renders DayPicker with Bloopy styles, and takes every DayPicker prop.",
        props: [
          {
            name: "mode",
            type: '"single" | "multiple" | "range"',
            description: "How many days people can pick.",
          },
          {
            name: "selected",
            type: "Date | Date[] | { from, to }",
            description: "The picked day, days, or range, for the mode.",
          },
          {
            name: "onSelect",
            type: "(selected) => void",
            description: "Called when people pick a day.",
          },
          {
            name: "required",
            type: "boolean",
            default: "false",
            description:
              "Stops people from clearing the selection by pressing the picked day again.",
          },
          {
            name: "disabled",
            type: "Matcher | Matcher[]",
            description:
              "Days that people cannot pick, such as `{ before: new Date() }` or `{ dayOfWeek: [0, 6] }`.",
          },
          {
            name: "defaultMonth",
            type: "Date",
            description: "The month it shows first. It defaults to this month.",
          },
          {
            name: "startMonth",
            type: "Date",
            description: "The first month people can go to.",
          },
          {
            name: "endMonth",
            type: "Date",
            description: "The last month people can go to.",
          },
          {
            name: "showOutsideDays",
            type: "boolean",
            default: "true",
            description:
              "Shows the days of the months before and after, muted.",
          },
          {
            name: "locale",
            type: "DayPickerLocale",
            description:
              "Translates the month, the weekdays, and the screen reader names, for example `es` from `react-day-picker/locale`.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"pop"',
            description:
              "The feedback cue a day plays when pressed. Pass `false` for none. Needs a `FeedbackProvider`.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "ArrowLeft ArrowRight",
        action:
          "Moves to the day before or after. In right-to-left text, the keys swap.",
      },
      {
        keys: "ArrowUp ArrowDown",
        action: "Moves to the same day in the week before or after.",
      },
      {
        keys: "Home End",
        action: "Moves to the first or last day of the week.",
      },
      {
        keys: "PageUp PageDown",
        action: "Moves to the same day in the month before or after.",
      },
      {
        keys: "Shift+PageUp Shift+PageDown",
        action: "Moves to the same day in the year before or after.",
      },
      { keys: "Enter Space", action: "Picks the focused day." },
      {
        keys: "Tab Shift+Tab",
        action:
          "Moves between the month buttons and the grid. The grid is one tab stop.",
      },
    ],
    accessibility: [
      'The month is a `grid` named by its month, such as "December 2026". Each day is a button with a full name, such as "Today, Wednesday, December 9, 2026, selected". The name holds the number people see, so voice control can match it.',
      "The month name is in a polite live region, so screen readers announce the new month after people press a month button.",
      'The month buttons have names, such as "Go to the Next Month". A button at the `startMonth` or `endMonth` limit is `aria-disabled`.',
      "The picked day is a raised bubble with a heavier weight, and today has a tint, so neither relies on color alone.",
      "With reduced motion, the picked day appears without the pop.",
    ],
  },
  card: {
    anatomy: `<Card>
  <CardHeader>
    <CardTitle />
    <CardDescription />
  </CardHeader>
  <CardContent />
  <CardFooter />
</Card>`,
    demos: ["card"],
    item: "card",
    lede: "A soft, raised surface that groups content.",
    notes: [
      "Cards do not press. For a card people tap, put a `Button` inside it or use `Choice`.",
      "Compose with `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter`.",
    ],
    api: [
      {
        name: "Card",
        description:
          "The raised surface. It renders a `div`. Every card part takes the props of the element it renders.",
        props: [],
      },
      {
        name: "CardHeader",
        description: "Holds the title and the description. It renders a `div`.",
        props: [],
      },
      {
        name: "CardTitle",
        description: "The title. It renders an `h3`.",
        props: [],
      },
      {
        name: "CardDescription",
        description: "Muted text under the title. It renders a `p`.",
        props: [],
      },
      {
        name: "CardContent",
        description: "The main content, in a column. It renders a `div`.",
        props: [],
      },
      {
        name: "CardFooter",
        description: "A row for actions at the bottom. It renders a `div`.",
        props: [],
      },
    ],
    keyboard: [],
    accessibility: [
      "A card has no role. Screen readers read the content inside it.",
      "`CardTitle` is an `h3`. Check that it fits the heading levels of the page.",
      "A card does not take focus. Put a `Button` or a link inside it for an action, so keyboard users can reach it.",
    ],
  },
  carousel: {
    anatomy: `<Carousel>
  <CarouselContent>
    <CarouselItem />
  </CarouselContent>
  <CarouselPrevious />
  <CarouselDots />
  <CarouselNext />
</Carousel>`,
    demos: ["carousel", "carousel-cards"],
    item: "carousel",
    lede: "Slides that people swipe, such as welcome screens or a row of lesson cards. It scrolls with the platform's own snap, so a swipe feels native.",
    notes: [
      "Use it for a few slides that belong together, such as three welcome screens. Do not hide content that everyone needs on a later slide.",
      "Lay out the controls as you like. `CarouselPrevious`, `CarouselDots`, and `CarouselNext` can go anywhere inside `Carousel`.",
      "A slide fills the row by default. Give `CarouselItem` a basis, such as `basis-4/5`, to let the next slide peek in, as in the second example.",
      "Read the current slide with `useCarousel`, for example to turn Next into Get started on the last slide.",
      "It never moves by itself. Bloopy has no autoplay, because moving content is hard to read and to stop.",
      "It mirrors right to left: the first slide is on the right, and a swipe to the right goes back.",
    ],
    api: [
      {
        name: "Carousel",
        description:
          'The carousel. It renders a `section` with `aria-roledescription="carousel"` and takes its props.',
        props: [
          {
            name: "aria-label",
            type: "string",
            description: 'The name of the carousel, such as "Welcome".',
          },
          {
            name: "onIndexChange",
            type: "(index: number) => void",
            description:
              "Called when another slide becomes the current one, with its index from 0.",
          },
        ],
      },
      {
        name: "CarouselContent",
        description:
          "The row of slides. It scrolls sideways and snaps to each slide. It takes the props of a `div`.",
        props: [],
      },
      {
        name: "CarouselItem",
        description:
          'One slide. It is a group named by its place, such as "1 of 3", and takes the props of a `div`. Pass `aria-label` to name it yourself.',
        props: [],
      },
      {
        name: "CarouselPrevious",
        description:
          "An icon button that scrolls back one slide. It is disabled on the first slide. It takes the props of `IconButton`.",
        props: [
          {
            name: "aria-label",
            type: "string",
            default: '"Previous slide"',
            description: "The accessible name.",
          },
        ],
      },
      {
        name: "CarouselNext",
        description:
          "An icon button that scrolls on one slide. It is disabled on the last slide. It takes the props of `IconButton`.",
        props: [
          {
            name: "aria-label",
            type: "string",
            default: '"Next slide"',
            description: "The accessible name.",
          },
        ],
      },
      {
        name: "CarouselDots",
        description:
          "A dot per slide. The current one fills and grows. Each dot is a button that scrolls to its slide.",
        props: [
          {
            name: "getDotLabel",
            type: "(slide: number) => string",
            description:
              'The accessible name of each dot, from the slide number counted from 1. By default it is "Go to slide 2".',
          },
        ],
      },
      {
        name: "useCarousel",
        description:
          "Returns `index` (from 0), `count`, and `scrollTo(index)` for the nearest `Carousel`.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action:
          "Moves to the buttons and the dots. A link or button on a slide scrolls its slide into view when it gets focus.",
      },
      {
        keys: "Enter Space",
        action: "Presses Previous, Next, or a dot.",
      },
    ],
    accessibility: [
      'The carousel and each slide follow the WAI-ARIA carousel pattern, with `aria-roledescription` of "carousel" and "slide".',
      'Each slide is named by its place, such as "2 of 3", so screen readers say where people are.',
      'The current dot has `aria-current="true"`.',
      "A swipe is a shortcut. Previous, Next, and the dots do the same with a keyboard or a screen reader, so render at least one of them.",
      "With reduced motion, the buttons and dots jump to a slide instead of scrolling to it.",
    ],
  },
  celebration: {
    demos: ["celebration"],
    item: "celebration",
    lede: "A full-screen moment for a big win. It bursts confetti and plays the level-up cue when it opens.",
    notes: [
      "Use it rarely, for a level up or a finished course, so it stays special.",
      "Pass `art` to replace the cheering mascot, and children for stats.",
      "With reduced motion, it fades in without confetti or movement.",
    ],
    api: [
      {
        name: "Celebration",
        description:
          "A full-screen dialog. It always opens under your control, so `open` and `onOpenChange` are required.",
        props: [
          {
            name: "open",
            type: "boolean",
            description: "Required. Whether the celebration shows.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean) => void",
            description:
              "Required. Called when the celebration opens or closes, for example when the person presses the button or Esc.",
          },
          {
            name: "title",
            type: "ReactNode",
            description: 'Required. The big headline, such as "Level 5!".',
          },
          {
            name: "description",
            type: "ReactNode",
            description: "A line under the title.",
          },
          {
            name: "art",
            type: "ReactNode",
            default: '<Mascot mood="cheer" animated />',
            description: "The art at the top. Confetti bursts from its center.",
          },
          {
            name: "children",
            type: "ReactNode",
            description:
              "Extra content, such as stats, between the description and the button.",
          },
          {
            name: "actionLabel",
            type: "ReactNode",
            default: '"Continue"',
            description: "The label of the button that closes the celebration.",
          },
          {
            name: "className",
            type: "string",
            description: "Classes for the column that holds the content.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Enter Space",
        action:
          "Presses the focused button. The close button has focus when the celebration opens.",
      },
      { keys: "Esc", action: "Closes the celebration." },
      {
        keys: "Tab Shift+Tab",
        action:
          "Moves focus between the controls inside. Focus stays in the celebration while it is open.",
      },
    ],
    accessibility: [
      "Has the `dialog` role. Screen readers read the title as its name, and the description with it.",
      "Focus moves into the celebration when it opens, and goes back to where it was when it closes.",
      "With reduced motion, it opens without confetti, without the pop, and without a floating mascot.",
    ],
  },
  chart: {
    anatomy: `<ChartContainer>
  <BarChart>
    <CartesianGrid />
    <ChartXAxis />
    <ChartYAxis />
    <ChartTooltip />
    <ChartLegend />
    <ChartBar />
  </BarChart>
</ChartContainer>`,
    demos: ["chart", "chart-area", "chart-bar-horizontal"],
    item: "chart",
    lede: "Bar, line, and area charts on Recharts. Bars are rounded candy fills, lines are thick and round, and the tooltip is a popover bubble.",
    notes: [
      "Chart is built on Recharts 3. Import the chart itself (`BarChart`, `LineChart`, `AreaChart`) and `CartesianGrid` from `recharts`, and the Bloopy parts from `@/components/ui/chart`. Any other Recharts part works inside too.",
      'Name and color each series in `config`, by its data key: `{ xp: { label: "XP", color: "var(--chart-1)" } }`. The container sets `--color-xp`, so a mark takes `fill="var(--color-xp)"` or `stroke="var(--color-xp)"`.',
      "Use the chart colors `--chart-1` to `--chart-5` in order. They have 3:1 contrast on the background and the card in light and dark mode, and neighbors stay apart for color-blind readers. Each theme preset sets its own chart colors, led by its primary color. For one series that should follow a primary color changed in the theme editor, use `var(--primary)`.",
      "`ChartBar`, `ChartLine`, `ChartArea`, `ChartXAxis`, and `ChartYAxis` are the Recharts parts with Bloopy defaults, and take all of their props. Plain Recharts parts work too, as in shadcn/ui, but they do not mirror right to left.",
      "With two or more series, add a `ChartLegend`, so the colors are never the only way to tell the series apart.",
      "The container is 4:3 on a phone and 16:9 from 640px wide. Change it with an `aspect-*` or `h-*` class.",
      "On a touch screen, a tap shows the tooltip and a sideways drag moves it. Scrolling the page still works.",
      "Right to left, the categories run from the right and the value axis sits on the right. Bars and values still grow upward.",
      "Every chart needs a text alternative: a sentence that says what it shows, or a table of the same numbers. See Accessibility.",
      "Coming from shadcn/ui? `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, and `ChartConfig` work the same way.",
    ],
    api: [
      {
        name: "ChartContainer",
        description:
          "Sizes one Recharts chart to fit, sets a color variable for each series, and styles the axes, the grid, and the cursor. It renders a `div` with the `figure` role and takes its props.",
        props: [
          {
            name: "config",
            type: "ChartConfig",
            description:
              "Required. Each series by data key: its `label`, and a `color` or a `theme` with a `light` and a `dark` color. An `icon` replaces its dot.",
          },
          {
            name: "aria-label",
            type: "string",
            description:
              "Names the chart. Or pass `aria-labelledby` with the id of a visible title.",
          },
          {
            name: "aria-describedby",
            type: "string",
            description:
              "The id of the sentence or table that says what the chart shows.",
          },
          {
            name: "initialDimension",
            type: "{ width: number; height: number }",
            default: "{ width: 320, height: 200 }",
            description:
              "The size the chart draws at before the browser measures it, such as on the server.",
          },
        ],
      },
      {
        name: "ChartTooltip",
        description:
          "The Recharts `Tooltip`. It shows `ChartTooltipContent` by default, and opens toward the start of the line in a right-to-left layout.",
        props: [
          {
            name: "content",
            type: "ReactElement | (props) => ReactNode",
            default: "<ChartTooltipContent />",
            description:
              "What the tooltip shows. Pass `<ChartTooltipContent />` with props to change it.",
          },
        ],
      },
      {
        name: "ChartTooltipContent",
        description:
          "A popover bubble with the label and a row for each series: its mark, its name, and its value in tabular figures.",
        props: [
          {
            name: "indicator",
            type: '"dot" | "line" | "dashed"',
            default: '"dot"',
            description: "The mark next to each series.",
          },
          {
            name: "hideLabel",
            type: "boolean",
            default: "false",
            description: "Hides the label, such as the day.",
          },
          {
            name: "hideIndicator",
            type: "boolean",
            default: "false",
            description: "Hides the mark next to each series.",
          },
          {
            name: "labelFormatter",
            type: "(label, payload) => ReactNode",
            description: "Words the label yourself, such as a full date.",
          },
          {
            name: "formatter",
            type: "(value, name, item, index, payload) => ReactNode",
            description: "Renders a whole row yourself.",
          },
          {
            name: "nameKey",
            type: "string",
            description:
              "The data key that names each row, when the name is in the data, as in a chart with one bar for each course.",
          },
          {
            name: "labelKey",
            type: "string",
            description: "The data key or config key that holds the label.",
          },
        ],
      },
      {
        name: "ChartLegend",
        description:
          "The Recharts `Legend`. It shows `ChartLegendContent` by default.",
        props: [
          {
            name: "verticalAlign",
            type: '"top" | "middle" | "bottom"',
            default: '"bottom"',
            description: "Puts the legend above or below the chart.",
          },
        ],
      },
      {
        name: "ChartLegendContent",
        description:
          "A row of soft pills, one for each series, with its color and its name from the config.",
        props: [
          {
            name: "nameKey",
            type: "string",
            description:
              "The data key that names each series, when the name is in the data.",
          },
          {
            name: "hideIcon",
            type: "boolean",
            default: "false",
            description: "Hides the colored dot.",
          },
        ],
      },
      {
        name: "ChartBar",
        description:
          "The Recharts `Bar`, drawn as candy bars: a flat, rounded fill in the series color. The bars grow up when the chart loads.",
        props: [
          {
            name: "dataKey",
            type: "string",
            description: "Required. The data key of the series.",
          },
          {
            name: "fill",
            type: "string",
            description:
              'The color, such as `"var(--color-xp)"`. Leave it out when each data point has a `fill`.',
          },
          {
            name: "radius",
            type: "number",
            default: "10",
            description: "How round the corners are, in pixels.",
          },
          {
            name: "maxBarSize",
            type: "number",
            default: "44",
            description: "The widest a bar gets, in pixels.",
          },
        ],
      },
      {
        name: "ChartLine",
        description:
          "The Recharts `Line`, 4px thick with round ends. The active point gets a dot with a ring.",
        props: [
          {
            name: "dataKey",
            type: "string",
            description: "Required. The data key of the series.",
          },
          {
            name: "stroke",
            type: "string",
            description: 'The color, such as `"var(--color-xp)"`.',
          },
          {
            name: "dot",
            type: "boolean | object",
            default: "false",
            description: "Shows a dot on each point.",
          },
        ],
      },
      {
        name: "ChartArea",
        description:
          "The Recharts `Area`: a thick, round edge over a soft wash of its color.",
        props: [
          {
            name: "dataKey",
            type: "string",
            description: "Required. The data key of the series.",
          },
          {
            name: "stroke",
            type: "string",
            description: "The color of the edge.",
          },
          {
            name: "fill",
            type: "string",
            description: "The color of the wash, at 20% opacity.",
          },
          {
            name: "stackId",
            type: "string",
            description: "Stacks the areas that share it.",
          },
        ],
      },
      {
        name: "ChartXAxis",
        description:
          "The Recharts `XAxis`, with labels and no lines. Right to left, it runs from the right.",
        props: [
          {
            name: "dataKey",
            type: "string",
            description: "The data key of the categories, such as `day`.",
          },
          {
            name: "reversed",
            type: "boolean",
            default: "true right to left",
            description: "Runs the axis from the right.",
          },
        ],
      },
      {
        name: "ChartYAxis",
        description:
          "The Recharts `YAxis`, with labels and no lines, as wide as its longest label. It sits at the start.",
        props: [
          {
            name: "orientation",
            type: '"left" | "right"',
            default: '"left", or "right" right to left',
            description: "The side the axis sits on.",
          },
          {
            name: "width",
            type: 'number | "auto"',
            default: '"auto"',
            description: "The width of the axis.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action: "Moves focus to the chart.",
      },
      {
        keys: "ArrowLeft ArrowRight",
        action:
          "Shows the tooltip for the data point before or after. Right to left, the keys follow the reading direction.",
      },
      {
        keys: "Enter",
        action: "Hides or shows the tooltip of the focused point.",
      },
    ],
    accessibility: [
      "The container has the `figure` role. Name it with `aria-label`, or with `aria-labelledby` and the id of a visible title.",
      "A chart is a picture: screen readers do not read its bars or lines. Always add a text alternative. Write a sentence that says what it shows, such as the total and the best day, and link it with `aria-describedby`. For exact values, add a `Table` of the same numbers.",
      'The chart takes focus with Tab, through the Recharts accessibility layer, and the arrow keys move the tooltip. Pass `title` to the Recharts chart to name that focus stop, as in `<BarChart title="Weekly XP">`.',
      "The focus ring shows on the chart when it has keyboard focus.",
      "The series colors have 3:1 contrast with the background and the card. With two or more series, a legend names them, so color is never the only cue.",
      "With reduced motion, the bars, lines, and tooltip appear without animation.",
    ],
  },
  checkbox: {
    demos: ["checkbox"],
    item: "checkbox",
    lede: "A square that pops a check mark in when you tick it.",
    notes: [
      "Wrap it in a `label` with its text, so the whole row is a large target.",
      "It plays the toggle cues when feedback is on.",
    ],
    baseUi: "checkbox",
    api: [
      {
        name: "Checkbox",
        baseUi: "Checkbox.Root",
        props: [
          {
            name: "checked",
            type: "boolean",
            description: "Whether the checkbox is ticked, when you control it.",
          },
          {
            name: "defaultChecked",
            type: "boolean",
            default: "false",
            description:
              "Whether the checkbox starts ticked, when it controls itself.",
          },
          {
            name: "onCheckedChange",
            type: "(checked: boolean, details) => void",
            description: "Called when the checkbox is ticked or unticked.",
          },
          {
            name: "indeterminate",
            type: "boolean",
            default: "false",
            description:
              'Shows a dash for a mixed state, such as a "Select all" box when only some items are ticked.',
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the toggle sound when the checkbox changes. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the checkbox and stops changes.",
          },
          {
            name: "name",
            type: "string",
            description: "The field name, when the checkbox is part of a form.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Space",
        action:
          "Ticks or unticks the checkbox. Enter does not, the same as a native checkbox.",
      },
      { keys: "Tab", action: "Moves focus to the next control." },
    ],
    accessibility: [
      "Has the `checkbox` role, and screen readers announce whether it is ticked, unticked, or mixed.",
      "Give it a name: wrap it in a `label` with its text, or pass `aria-label`.",
      "With reduced motion, the check mark appears with a plain ease-out.",
    ],
  },
  "checkbox-group": {
    anatomy: `<CheckboxGroup>
  <CheckboxGroupLabel />
  <CheckboxGroupItem parent />
  <CheckboxGroupItem />
</CheckboxGroup>`,
    demos: ["checkbox-group"],
    item: "checkbox-group",
    lede: 'Chunky checkboxes that share one list of ticked values, with a label for the group and a "Select all" box.',
    notes: [
      "Use it when people tick any number of items from one list, such as which notifications to get.",
      "Give each `CheckboxGroupItem` a `value`. The group's value is the list of ticked values.",
      'For a "Select all" box, pass every value as `allValues`, and add a `CheckboxGroupItem` with `parent` first. It shows a dash when only some boxes are ticked, and the other boxes move in under it.',
      "In a `Form`, wrap the group in a `Field` with a `name`. The form submits the list of ticked values.",
      "For short options that look like buttons, such as topics, use `ChipGroup`.",
    ],
    baseUi: "checkbox-group",
    api: [
      {
        name: "CheckboxGroup",
        baseUi: "CheckboxGroup",
        description:
          "Holds the shared value. It renders a Base UI `Fieldset`, so `CheckboxGroupLabel` names the group.",
        props: [
          {
            name: "value",
            type: "string[]",
            description: "The ticked values, when you control them.",
          },
          {
            name: "defaultValue",
            type: "string[]",
            description:
              "The values ticked at the start, when the group controls itself.",
          },
          {
            name: "onValueChange",
            type: "(value: string[], details) => void",
            description: "Called when a box is ticked or unticked.",
          },
          {
            name: "allValues",
            type: "string[]",
            description: "Every value in the group. Needed for a `parent` box.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims every box and its label, and stops changes.",
          },
        ],
      },
      {
        name: "CheckboxGroupLabel",
        baseUi: "Fieldset.Legend",
        description:
          "The name of the group. Screen readers read it with each box.",
        props: [],
      },
      {
        name: "CheckboxGroupItem",
        description:
          "A `Checkbox` with its text in a `label`, so the whole row is a target. `className` goes on the row. Every other prop goes on the `Checkbox`.",
        props: [
          {
            name: "value",
            type: "string",
            description: "The value this box adds to the group when ticked.",
          },
          {
            name: "parent",
            type: "boolean",
            default: "false",
            description:
              'Makes it the "Select all" box. It ticks or unticks every box in `allValues`.',
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the toggle sound when the box changes. Needs a `FeedbackProvider`.",
          },
        ],
      },
    ],
    keyboard: [
      { keys: "Space", action: "Ticks or unticks the box in focus." },
      { keys: "Tab", action: "Moves focus to the next box." },
    ],
    accessibility: [
      "The group has the `group` role, named by `CheckboxGroupLabel`.",
      "Each box has the `checkbox` role, named by its text. The parent box is announced as mixed when only some boxes are ticked.",
      "With reduced motion, the check marks appear with a plain ease-out.",
    ],
  },
  chip: {
    anatomy: `<ChipGroup>
  <Chip />
  <Chip />
</ChipGroup>`,
    demos: ["chip"],
    item: "chip",
    lede: "Pills that people press to pick, such as topics to learn. Each chip shrinks a little when you press it, and its plus turns into a check mark when it is on.",
    notes: [
      "Use chips when people pick any number of options from a short list, such as topics or interests.",
      "To pick exactly one option, use a `SegmentedControl` or a `RadioGroup`. To show a status that people do not press, use a `Badge`.",
      "Give each `Chip` a `value`, then pass `value` or `defaultValue` to `ChipGroup` as an array.",
      "Label the group with `aria-label` or `aria-labelledby`.",
      "Keep labels to one or two words, so the row wraps neatly on a phone.",
    ],
    baseUi: "toggle-group",
    api: [
      {
        name: "ChipGroup",
        baseUi: "ToggleGroup",
        description: "A wrapping row of chips. People can pick many.",
        props: [
          {
            name: "value",
            type: "string[]",
            description:
              "The values of the chips that are on, when you control them.",
          },
          {
            name: "defaultValue",
            type: "string[]",
            description:
              "The values of the chips that are on at first, when the group keeps its own state.",
          },
          {
            name: "onValueChange",
            type: "(value: string[], details) => void",
            description: "Called with the values of the chips that are on.",
          },
          {
            name: "multiple",
            type: "boolean",
            default: "true",
            description: "Lets people pick more than one chip.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims every chip and stops changes.",
          },
        ],
      },
      {
        name: "Chip",
        baseUi: "Toggle",
        description: "One chip. It also works alone, outside a group.",
        props: [
          {
            name: "value",
            type: "string",
            description:
              "The value that the group reports when this chip is on. Required in a `ChipGroup`.",
          },
          {
            name: "pressed",
            type: "boolean",
            description:
              "Whether a chip on its own is on, when you control it.",
          },
          {
            name: "onPressedChange",
            type: "(pressed: boolean, details) => void",
            description: "Called when the chip turns on or off.",
          },
          {
            name: "indicator",
            type: "boolean",
            default: "true",
            description:
              "Shows a plus that turns into a check mark when the chip is on.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the toggle sound when the chip changes. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims the chip and stops presses.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "ArrowLeft ArrowRight",
        action: "Moves focus to the previous or next chip.",
      },
      { keys: "Home End", action: "Moves focus to the first or last chip." },
      { keys: "Space Enter", action: "Turns the focused chip on or off." },
      {
        keys: "Tab",
        action: "Moves focus into the group, and then to the next control.",
      },
    ],
    accessibility: [
      "The group has the `group` role, and each chip is a toggle button. Screen readers announce whether a chip is pressed.",
      "Give the group a name with `aria-label` or `aria-labelledby`.",
      "An on chip does not rely on color alone. Its plus turns into a check mark, and its border turns the primary color.",
      "Each chip is 44 pixels tall.",
    ],
  },
  "choice-group": {
    anatomy: `<ChoiceGroup>
  <Choice />
</ChoiceGroup>`,
    demos: ["choice-group"],
    item: "choice-group",
    lede: "Big answer tiles for quizzes and pickers. It is a radio group, so it works with arrow keys.",
    notes: [
      "Set `status` to `correct` or `incorrect` after the person checks their answer. A wrong answer shakes.",
      "Use `marker` for a number or a letter in front of each choice.",
      "Label the group with `aria-labelledby` that points at the question.",
    ],
    baseUi: "radio-group",
    api: [
      {
        name: "ChoiceGroup",
        baseUi: "RadioGroup",
        description:
          "Holds the choices in a grid. It is a `RadioGroup` with a different layout.",
        props: [
          {
            name: "value",
            type: "Value",
            description: "The chosen value, when you control it.",
          },
          {
            name: "defaultValue",
            type: "Value",
            description:
              "The value chosen at the start, when the group controls itself.",
          },
          {
            name: "onValueChange",
            type: "(value: Value, details) => void",
            description: "Called when the person picks a choice.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a pop when the choice changes. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description:
              "Stops changes, for example after the answer is checked.",
          },
        ],
      },
      {
        name: "Choice",
        baseUi: "Radio.Root",
        description: "One answer tile.",
        props: [
          {
            name: "value",
            type: "Value",
            description: "Required. The value that this choice stands for.",
          },
          {
            name: "status",
            type: '"correct" | "incorrect"',
            description:
              "Marks the choice after the answer is checked. It turns green or red, and an incorrect choice shakes.",
          },
          {
            name: "marker",
            type: "ReactNode",
            description:
              'A small key or number at the start, such as "A" or "1". Screen readers skip it.',
          },
          {
            name: "disabled",
            type: "boolean",
            description: "Stops this choice from being picked.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "ArrowDown ArrowRight",
        action:
          "Moves to the next choice and picks it. From the last choice, it wraps to the first.",
      },
      {
        keys: "ArrowUp ArrowLeft",
        action:
          "Moves to the previous choice and picks it. From the first choice, it wraps to the last.",
      },
      { keys: "Space", action: "Picks the focused choice." },
      {
        keys: "Tab",
        action:
          "Moves focus into the group, to the picked choice, and then out of the group.",
      },
    ],
    accessibility: [
      "The group has the `radiogroup` role, and each choice has the `radio` role.",
      "Label the group with `aria-labelledby` that points at the question.",
      '`status` changes only the color and the motion. Tell screen reader users the result in text too, such as a "Correct!" message in a live region.',
      "With reduced motion, a wrong answer does not shake. The red color still marks it.",
    ],
  },
  "coach-marks": {
    demos: ["coach-marks"],
    item: "coach-marks",
    lede: "A short tour that points at parts of a screen, one step at a time. The screen dims around a light on each part, and a bubble explains it.",
    notes: [
      "Use it once, the first time someone sees a screen with something new. Keep it to three or four steps.",
      "The app decides when to show it. Keep whether the person has seen the tour, for example in local storage, and set `open` from that.",
      'Point each step at an element with a ref, or with a function that returns it, such as `() => document.querySelector("#streak")`.',
      "The tour scrolls each target into view. A target that is missing puts the bubble in the middle of the screen.",
      "Next and Back move through the steps. Skip, Escape, or Done end the tour. Only Done calls `onComplete`.",
      "A tap outside the bubble does not end the tour, so a stray tap does not lose it.",
    ],
    baseUi: "popover",
    api: [
      {
        name: "CoachMarks",
        description: "The tour. It renders nothing while it is closed.",
        props: [
          {
            name: "steps",
            type: "CoachMarkStep[]",
            description:
              "Required. The steps, in order. Each has a `target`, a `title`, an optional `description`, and an optional `side` for the bubble.",
          },
          {
            name: "open",
            type: "boolean",
            description:
              "Required. Whether the tour shows. It starts from the first step each time it opens.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean) => void",
            description:
              "Required. Called with `false` when the person finishes or skips the tour, or presses Escape.",
          },
          {
            name: "onComplete",
            type: "() => void",
            description:
              "Called when the person presses Done on the last step, but not when they skip.",
          },
          {
            name: "onIndexChange",
            type: "(index: number) => void",
            description: "Called when the step changes, with its index from 0.",
          },
          {
            name: "nextLabel",
            type: "string",
            default: '"Next"',
            description:
              "The text of the Next button. `backLabel`, `skipLabel`, and `doneLabel` change the others.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab Shift+Tab",
        action:
          "Moves between Skip, Back, and Next. Focus stays in the bubble.",
      },
      {
        keys: "Enter Space",
        action: "Presses the focused button.",
      },
      {
        keys: "Esc",
        action: "Ends the tour.",
      },
    ],
    accessibility: [
      "Each step is a dialog named by its title and described by its text.",
      "When the tour opens, focus moves to Next, and it returns to where it was when the tour ends.",
      'The step count is a list of dots that screen readers read as "Step 2 of 3".',
      "The dim layer and the light are decoration. Screen readers skip them.",
      "With reduced motion, the bubble appears without the pop, and targets jump into view instead of scrolling.",
    ],
  },
  "code-block": {
    anatomy: `<CodeBlock>
  <CodeBlockHeader>
    <CodeBlockTitle />
    <CodeBlockLanguage />
    <CodeBlockCopyButton />
  </CodeBlockHeader>
  <CodeBlockContent />
</CodeBlock>`,
    demos: ["code-block", "code-block-lines", "code-block-terminal"],
    item: "code-block",
    lede: "Code in a raised card, colored with the candy inks. It has a file name, a language pill, and a copy button that presses.",
    notes: [
      "Use it for code people read or copy, such as a step in a coding lesson or an install command. For a short name in a sentence, use a `code` element.",
      "Pass the code and its `language` to `CodeBlock`. It highlights Python, JavaScript, TypeScript, JSX, TSX, HTML, CSS, SQL, shell, JSON, YAML, Markdown, C, C#, Go, Java, Kotlin, Rust, Swift, and diffs. `text` shows the code without colors.",
      "The code shows at once in plain text. Shiki and the grammar load the first time a language is used, then the colors appear without moving anything.",
      "To add a language, such as Ruby or C++, add one line to the `grammars` list at the top of `code-block.tsx`.",
      "The colors are the candy inks, so they follow light and dark mode and every theme preset.",
      "Long lines scroll sideways inside the block, so the page never does. Keep lines short in lessons, so people on phones do not have to scroll.",
      "Pass `lineNumbers` to number the lines, and `highlightLines` to mark the lines a lesson talks about. Say which lines in the text too, because the mark is only visual.",
      "Name a shell command `Terminal` with a `CodeBlockTitle`, and pass `value` to `CodeBlockCopyButton` to copy something other than the code, such as the command without its output.",
    ],
    api: [
      {
        name: "CodeBlock",
        description:
          "The card. It holds the code that the other parts show and copy. It renders a `div`.",
        props: [
          {
            name: "code",
            type: "string",
            description: "Required. The code. A newline at the end is dropped.",
          },
          {
            name: "language",
            type: "CodeLanguage",
            default: '"text"',
            description:
              'The language to highlight, such as `"python"` or `"tsx"`. Short names such as `"py"`, `"js"`, and `"sh"` work too. A name it does not know shows as plain text.',
          },
        ],
      },
      {
        name: "CodeBlockHeader",
        description:
          "The bar above the code, for the title, the language, and the copy button. It renders a `div`.",
        props: [],
      },
      {
        name: "CodeBlockTitle",
        description:
          "The name of the code, such as a file name. A long name ends with an ellipsis.",
        props: [],
      },
      {
        name: "CodeBlockLanguage",
        description:
          'A pill with the name of the language, such as "Python". Pass children to name it yourself.',
        props: [],
      },
      {
        name: "CodeBlockCopyButton",
        description:
          "A chunky button that copies the code. It shows Copied for two seconds. It takes the `Button` props.",
        props: [
          {
            name: "value",
            type: "string",
            description:
              "The text to copy. It is the code of the block by default.",
          },
          {
            name: "label",
            type: "ReactNode",
            default: '"Copy"',
            description: "The button text.",
          },
          {
            name: "copiedLabel",
            type: "string",
            default: '"Copied"',
            description:
              "The button text after copying, which screen readers also announce.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"pop"',
            description:
              "The cue to play once the code is copied. Pass `false` for none. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "CodeBlockContent",
        description:
          "The code. It renders a `pre` in a scroll area and always reads left to right.",
        props: [
          {
            name: "lineNumbers",
            type: "boolean",
            default: "false",
            description: "Shows a number in front of each line.",
          },
          {
            name: "startLine",
            type: "number",
            default: "1",
            description:
              "The number of the first line, for a snippet from the middle of a file.",
          },
          {
            name: "highlightLines",
            type: "number[]",
            description:
              "The lines to mark, such as `[2, 3]`, counted from `startLine`.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action:
          "Moves to the copy button, and to the code when its lines are too long to fit.",
      },
      {
        keys: "ArrowLeft ArrowRight",
        action: "Scrolls long lines when the code has focus.",
      },
      {
        keys: "Space Enter",
        action: "Copies the code when the copy button has focus.",
      },
    ],
    accessibility: [
      "The code is real text in a `pre`, so screen readers read it and people can select it.",
      'The copy button says "Copied" after copying, and a polite live region announces it.',
      "Line numbers are hidden from screen readers and from text selection, so copied code has no numbers in it.",
      "Marked lines are only visual. Say in the text which lines matter.",
      "The code reads left to right on a right-to-left page. The header mirrors.",
      "With reduced motion, the check mark on the copy button shows without popping in.",
    ],
  },
  collapsible: {
    anatomy: `<Collapsible>
  <CollapsibleTrigger />
  <CollapsiblePanel />
</Collapsible>`,
    demos: ["collapsible"],
    item: "collapsible",
    lede: 'One section that opens and closes, such as "Show more" under a tip. The trigger presses like a button, and the panel slides open.',
    notes: [
      "Use it for one section that people may want to see, such as the rest of a tip or the details of an order.",
      "For a set of sections, such as an FAQ, use `Accordion`. It puts each header in a heading and can keep one panel open at a time.",
      "The trigger is a `soft` button by default. Pass `variant` and `size` to match the screen.",
      'Pass `open` and `onOpenChange` to change the trigger\'s text, such as "Show more" and "Show less".',
      "Keep the main action of a screen out of the panel. People may never open it.",
      "Pass `hiddenUntilFound` to `CollapsiblePanel` so the browser's find in page can search and open it.",
    ],
    baseUi: "collapsible",
    api: [
      {
        name: "Collapsible",
        baseUi: "Collapsible.Root",
        description: "Holds the state. It renders a `div`.",
        props: [
          {
            name: "open",
            type: "boolean",
            description: "Whether the panel is open, when you control it.",
          },
          {
            name: "defaultOpen",
            type: "boolean",
            default: "false",
            description:
              "Whether the panel starts open, when it controls itself.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean, details) => void",
            description: "Called when the panel opens or closes.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Stops the trigger from opening or closing the panel.",
          },
        ],
      },
      {
        name: "CollapsibleTrigger",
        baseUi: "Collapsible.Trigger",
        description:
          "The button that opens and closes the panel. Its chevron flips when the panel opens.",
        props: [
          {
            name: "variant",
            type: '"primary" | "secondary" | "soft" | "ghost" | ...',
            default: '"soft"',
            description:
              "The look of the button. It takes the variants of `Button`.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"sm"',
            description: "The size of the button.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none.",
          },
        ],
      },
      {
        name: "CollapsiblePanel",
        baseUi: "Collapsible.Panel",
        description:
          "The content. Its height animates open and closed. `className` styles the box inside the panel.",
        props: [
          {
            name: "hiddenUntilFound",
            type: "boolean",
            default: "false",
            description:
              "Lets the browser's find in page search the closed panel and open it.",
          },
          {
            name: "keepMounted",
            type: "boolean",
            default: "false",
            description:
              "Keeps the content in the page while the panel is closed.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Enter Space",
        action: "On the trigger, opens or closes the panel.",
      },
    ],
    accessibility: [
      "The trigger is a `button` with `aria-expanded` and `aria-controls`, so screen readers announce whether the panel is open.",
      "A closed panel is hidden from screen readers and from Tab.",
      "With reduced motion, the panel opens and closes at once, and the chevron flips with a plain ease-out.",
    ],
  },
  "color-picker": {
    anatomy: `<ColorPicker />
<ColorSwatch />`,
    demos: ["color-picker", "color-picker-custom", "color-picker-popover"],
    item: "color-picker",
    lede: "Lets people pick a color, such as an avatar or a team color. Big round swatches press like candy, and the picked one gets a check. Sliders and a hex field mix any color.",
    notes: [
      'Name it with `aria-labelledby` that points at a visible title, such as "Team color", or with `aria-label`.',
      'The value is a lowercase hex code, such as `"#815ae4"`, so you can store it and send it anywhere. `null` means no color yet.',
      "The default swatches are the six palette colors. They follow the theme: a swatch gives the hex code of its color in the current theme and mode. Pass `swatches` with your own `label` and `color` for other colors. A color can be a palette name, a hex code, or any CSS color, such as `var(--brand)`.",
      "Pass `custom` for sliders and a hex field. The sliders are hue, saturation, and lightness (HSL), not OKLCH. A hex code holds exactly the sRGB colors, and HSL covers exactly those, so every slider position is a real color and the sliders never get stuck at the edge of what a screen can show. Lightness and chroma would feel more even, but many OKLCH positions have no hex code.",
      "There is no square saturation area. It needs a two-dimensional keyboard control that Base UI does not have, and Bloopy does not write one by hand. The three sliders do the same job with the keyboard and screen readers.",
      "Put it in a `Popover` for a compact trigger, as the last demo does. On a phone, a `Sheet` works too.",
      "Show a picked color with `ColorSwatch`, such as next to a team name. Give it a `label` when no text says the color.",
      "Pass `name` to submit the hex code with a form.",
    ],
    baseUi: "radio-group",
    api: [
      {
        name: "ColorPicker",
        description:
          "Swatches in a `RadioGroup`, and an optional custom section of Base UI `Slider`s and a hex field. All the props of a `div` pass through.",
        props: [
          {
            name: "value",
            type: "string | null",
            description:
              "The picked color as a hex code, when you control it. `null` is no color.",
          },
          {
            name: "defaultValue",
            type: "string | null",
            default: "null",
            description:
              "The color at the start, when the picker controls itself.",
          },
          {
            name: "onValueChange",
            type: "(value: string) => void",
            description:
              'Called with the new color as a lowercase hex code, such as `"#815ae4"`.',
          },
          {
            name: "swatches",
            type: "{ label: string; color: string }[]",
            default: "colorPickerSwatches",
            description:
              "The colors to pick from. `color` is a palette name, a hex code, or any CSS color. `label` is the name screen readers hear.",
          },
          {
            name: "custom",
            type: "boolean",
            default: "false",
            description:
              "Shows the hue, saturation, and lightness sliders and the hex field.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims the picker and stops changes.",
          },
          {
            name: "name",
            type: "string",
            description: "Submits the hex code with a form, under this name.",
          },
          {
            name: "labels",
            type: "{ swatches, hue, saturation, lightness, hex }",
            description:
              'The words for screen readers and the hex field. By default, "Colors", "Hue", "Saturation", "Lightness", and "Hex code". Pass them to translate.',
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a pop when people pick a swatch, and ticks while they slide. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "ColorSwatch",
        description:
          "A round blob of one color on a soft shadow. It is not pressable.",
        props: [
          {
            name: "color",
            type: "string",
            description:
              'Required. A palette name, such as `"grape"`, or any CSS color, such as `"#ff8800"`.',
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "24px, 32px, or 48px.",
          },
          {
            name: "label",
            type: "string",
            description:
              "The name of the color for screen readers. Without it, the swatch is hidden from them.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action:
          "Moves to the picked swatch, or the first one, then to each slider, then to the hex field.",
      },
      {
        keys: "ArrowRight ArrowDown ArrowLeft ArrowUp",
        action:
          "On a swatch, moves to the next or previous swatch and picks it. On a slider, changes the value by 1. Left and right swap in right-to-left text.",
      },
      {
        keys: "PageUp PageDown",
        action: "On a slider, changes the value by 10.",
      },
      {
        keys: "Home End",
        action: "On a slider, moves to the lowest or highest value.",
      },
      {
        keys: "Enter",
        action:
          "In the hex field, applies the code. A full six-digit code applies as you type, and a three-digit one, such as `#f80`, on Enter or when you leave the field.",
      },
    ],
    accessibility: [
      'The picker is a group with your name. The swatches are a radio group named "Colors", and each swatch is a radio named by its `label`, such as "Grape".',
      "The picked swatch shows a check in a white bubble, so the choice does not rely on color alone.",
      'Each slider has the `slider` role, a name such as "Hue", and a value such as "200 degrees" or "60%". The gradient on each track shows what each position gives.',
      'The hex field has a visible label, "Hex code". A code that is not valid goes back to the picked color when you leave the field.',
      "With reduced motion, the check appears with a plain ease-out and the slider knob does not grow.",
    ],
  },
  combobox: {
    anatomy: `<Combobox>
  <ComboboxInput />
  <ComboboxContent>
    <ComboboxEmpty />
    <ComboboxList>
      <ComboboxItem />
      <ComboboxSeparator />
      <ComboboxGroup>
        <ComboboxGroupLabel />
        <ComboboxCollection>
          <ComboboxItem />
        </ComboboxCollection>
      </ComboboxGroup>
    </ComboboxList>
  </ComboboxContent>
</Combobox>

<Combobox multiple>
  <ComboboxChips>
    <ComboboxValue>
      <ComboboxChip />
    </ComboboxValue>
    <ComboboxChipsInput />
  </ComboboxChips>
  <ComboboxContent />
</Combobox>`,
    demos: ["combobox", "combobox-multiple", "combobox-groups"],
    item: "combobox",
    lede: "Type to find an option in a long list, such as a country. The input sits in a soft well with a chunky chevron, and the list is a raised card of big options that filters as you type.",
    notes: [
      "Use a combobox when the list is long enough that people would rather type than scroll, such as countries or languages. For a short list, use a select.",
      "Pass `items` to `Combobox`, and render each one with a function inside `ComboboxList`. Only the items that match the typed text show.",
      "Put the combobox in a `Field` with a `FieldLabel`. The label names the input.",
      "Write a kind `ComboboxEmpty` message that says what to try next, such as “No country matches that. Try another spelling.”",
      "The list stays a dropdown on phones too. The on-screen keyboard takes half the screen, so a sheet would cover the input. The list flips above the input when there is more room there, and each option is 48 pixels tall.",
      "Pass `multiple` and use `ComboboxChips` to let people pick several options. Each pick becomes a chip with a remove button, and Backspace removes the last chip.",
      "When the items are objects, give them `label` and `value` keys, or pass `itemToStringLabel`, so the input shows the label.",
    ],
    baseUi: "combobox",
    api: [
      {
        name: "Combobox",
        baseUi: "Combobox.Root",
        props: [
          {
            name: "items",
            type: "Item[] | { value, items }[]",
            description:
              "The options. Pass groups, each with `value` and `items`, to show headings.",
          },
          {
            name: "value",
            type: "Value | Value[] | null",
            description: "The chosen value, when you control it.",
          },
          {
            name: "defaultValue",
            type: "Value | Value[] | null",
            description:
              "The value chosen at first, when the combobox keeps its own state.",
          },
          {
            name: "onValueChange",
            type: "(value, details) => void",
            description: "Called when someone picks or clears an option.",
          },
          {
            name: "multiple",
            type: "boolean",
            default: "false",
            description: "Lets people pick several options, shown as chips.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a pop when the value changes. Needs a `FeedbackProvider`.",
          },
          {
            name: "autoHighlight",
            type: "boolean",
            default: "false",
            description:
              "Highlights the first match as people type, so Enter picks it.",
          },
          {
            name: "name",
            type: "string",
            description: "The field name, when the combobox is part of a form.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the input and stops the list from opening.",
          },
        ],
      },
      {
        name: "ComboboxInput",
        description:
          "The text input in a soft well, with a clear button and a chevron. `className` goes on the well; other props go on the input.",
        baseUi: "Combobox.Input",
        props: [
          {
            name: "placeholder",
            type: "string",
            description: "Shown when the input is empty.",
          },
          {
            name: "showClear",
            type: "boolean",
            default: "true",
            description:
              "Shows a button that clears the value. It appears only when there is a value.",
          },
          {
            name: "showTrigger",
            type: "boolean",
            default: "true",
            description: "Shows the chevron button that opens the list.",
          },
          {
            name: "clearLabel",
            type: "string",
            default: '"Clear"',
            description: "The name of the clear button, for screen readers.",
          },
          {
            name: "triggerLabel",
            type: "string",
            default: '"Show options"',
            description:
              "The name of the chevron button, for screen readers. In a `Field`, the button takes the field's label instead.",
          },
        ],
      },
      {
        name: "ComboboxContent",
        description:
          "The popup that holds the empty message and the list. It grows open below the input.",
        baseUi: "Combobox.Popup",
        props: [
          {
            name: "side",
            type: '"top" | "bottom"',
            default: '"bottom"',
            description: "The side of the input that the list opens on.",
          },
          {
            name: "align",
            type: '"start" | "center" | "end"',
            default: '"start"',
            description: "How the list lines up with the input.",
          },
          {
            name: "sideOffset",
            type: "number",
            default: "10",
            description: "The gap between the input and the list, in pixels.",
          },
        ],
      },
      {
        name: "ComboboxList",
        description:
          "The scrolling list. Pass a function that renders one item, or one group.",
        baseUi: "Combobox.List",
        props: [
          {
            name: "children",
            type: "(item, index) => ReactNode",
            description: "Renders each item that matches the typed text.",
          },
        ],
      },
      {
        name: "ComboboxItem",
        description: "One option, with its check mark.",
        baseUi: "Combobox.Item",
        props: [
          {
            name: "value",
            type: "Value",
            description:
              "The value that the combobox reports when this option is chosen. Pass the item itself.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the option and stops it from being picked.",
          },
        ],
      },
      {
        name: "ComboboxEmpty",
        description:
          "The message that shows when nothing matches. Screen readers announce it.",
        baseUi: "Combobox.Empty",
        props: [
          {
            name: "children",
            type: "ReactNode",
            default: '"Nothing matches that. Try another word."',
            description: "The message.",
          },
        ],
      },
      {
        name: "ComboboxGroup",
        description: "Groups related options under a heading.",
        baseUi: "Combobox.Group",
        props: [
          {
            name: "items",
            type: "Item[]",
            description:
              "The items in this group. Render them with `ComboboxCollection`.",
          },
        ],
      },
      {
        name: "ComboboxGroupLabel",
        description: "A small heading above a group of options.",
        baseUi: "Combobox.GroupLabel",
        props: [],
      },
      {
        name: "ComboboxCollection",
        description: "Renders the items of a group that match the typed text.",
        baseUi: "Combobox.Collection",
        props: [],
      },
      {
        name: "ComboboxSeparator",
        description: "A line between groups.",
        baseUi: "Combobox.Separator",
        props: [],
      },
      {
        name: "ComboboxChips",
        description:
          "The well of a `multiple` combobox. It holds the chips and the input, and grows onto more lines.",
        baseUi: "Combobox.Chips",
        props: [
          {
            name: "showTrigger",
            type: "boolean",
            default: "true",
            description: "Shows the chevron button that opens the list.",
          },
          {
            name: "triggerLabel",
            type: "string",
            default: '"Show options"',
            description: "The name of the chevron button, for screen readers.",
          },
        ],
      },
      {
        name: "ComboboxValue",
        description:
          "Gives you the chosen value. Pass a function that renders a chip for each chosen option.",
        baseUi: "Combobox.Value",
        props: [],
      },
      {
        name: "ComboboxChip",
        description:
          "One chosen option, with a button that removes it. It pops in when it is added.",
        baseUi: "Combobox.Chip",
        props: [
          {
            name: "removeLabel",
            type: "string",
            default: '"Remove"',
            description:
              'The verb of the remove button. Screen readers hear it with the chip\'s text, for example "Remove Japan".',
          },
        ],
      },
      {
        name: "ComboboxChipsInput",
        description: "The text input inside `ComboboxChips`.",
        baseUi: "Combobox.Input",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "ArrowDown ArrowUp",
        action:
          "Opens the list, then moves to the next or previous option. Focus stays in the input.",
      },
      {
        keys: "Enter",
        action: "Picks the highlighted option and closes the list.",
      },
      {
        keys: "Escape",
        action:
          "Closes the list. When the list is closed, clears the value and the typed text.",
      },
      {
        keys: "Home End",
        action: "Moves the cursor to the start or end of the input.",
      },
      {
        keys: "Backspace",
        action:
          "In a `multiple` combobox with an empty input, removes the last chip.",
      },
      {
        keys: "ArrowLeft ArrowRight",
        action:
          "In a `multiple` combobox, moves from the start of the input to the chips, and between them.",
      },
    ],
    accessibility: [
      "The input is a combobox, and the list is a listbox of options. Focus stays in the input while the arrow keys move a highlight through the list, so people can keep typing.",
      "Screen readers announce the empty message when nothing matches.",
      "Give the combobox a name with `FieldLabel`, or `aria-label` on `ComboboxInput` or `ComboboxChipsInput`.",
      "The clear button is named with `clearLabel`. The chevron takes the field's label in a `Field`, and `triggerLabel` outside one. Each remove button on a chip is named after its chip. These buttons are for pointers and touch; keyboard users stay in the input.",
      "The chosen option has a check mark, not only a tint. Every button has a touch area of at least 44 pixels.",
    ],
  },
  "command-palette": {
    anatomy: `<CommandPalette>
  <CommandPaletteTrigger />
  <CommandPaletteContent>
    <CommandPaletteInput />
    <CommandPaletteList>
      <CommandPaletteEmpty />
      <CommandPaletteGroup>
        <CommandPaletteItem />
      </CommandPaletteGroup>
    </CommandPaletteList>
    <CommandPaletteFooter />
  </CommandPaletteContent>
</CommandPalette>`,
    demos: ["command-palette"],
    item: "command-palette",
    lede: "Search for any action, such as New lesson or Dark mode. People type to filter the commands and press Enter to run one. It is a dialog on a desktop and a bottom sheet on a phone. It is built on cmdk.",
    notes: [
      "Use it in a desktop app with many actions or pages, as a shortcut. Keep each action reachable without it too.",
      "Put each command in `CommandPaletteList` as a `CommandPaletteItem`, alone or in a `CommandPaletteGroup` with a `heading`. cmdk filters them as people type and puts the best match first.",
      "Give each item a `value` when its text is not what people search for. Add other words with `keywords`.",
      "Run the command in the item's `onSelect`, which a click and Enter both call. Picking a command closes the palette. Pass `closeOnSelect={false}` to keep it open.",
      "To open it with Ctrl K, or ⌘ K on a Mac, control it with `open` and listen for the keys on `document`, as in the example. Show the shortcut on the trigger with a `KbdGroup`.",
      "Show a command's own shortcut at the end of its row with a `KbdGroup`. Hide shortcuts on touch screens with `pointer-coarse:hidden`.",
      "On a phone (a screen narrower than 640px, or a touch screen shorter than 500px) it is a tall bottom sheet. Pass `sheet` or `sheet={false}` to choose yourself.",
    ],
    api: [
      {
        name: "CommandPalette",
        description:
          "Holds the open state, and picks the dialog or the sheet. It renders nothing.",
        props: [
          {
            name: "open",
            type: "boolean",
            description: "Whether the palette is open, when you control it.",
          },
          {
            name: "defaultOpen",
            type: "boolean",
            default: "false",
            description:
              "Whether the palette starts open, when it controls itself.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean) => void",
            description: "Called when the palette opens or closes.",
          },
          {
            name: "sheet",
            type: "boolean",
            description:
              "Shows the palette as a bottom sheet (`true`) or a dialog (`false`). By default it is a sheet on phones and a dialog elsewhere.",
          },
        ],
      },
      {
        name: "CommandPaletteTrigger",
        baseUi: "Dialog.Trigger",
        description:
          "Opens the palette. Pass `asChild` with a `Button` inside to make it a Bloopy button.",
        props: [],
      },
      {
        name: "CommandPaletteContent",
        description:
          "The palette: a raised card near the top of the screen, or a bottom sheet. It is cmdk's `Command`, and takes its props.",
        props: [
          {
            name: "filter",
            type: "(value, search, keywords) => number",
            description:
              "Your own ranking, such as fuzzy search. Return 0 to hide a command.",
          },
          {
            name: "shouldFilter",
            type: "boolean",
            default: "true",
            description:
              "Pass `false` to filter the commands yourself, such as on a server.",
          },
          {
            name: "aria-label",
            type: "string",
            default: '"Command palette"',
            description: "The name of the dialog, for screen readers.",
          },
          {
            name: "searchLabel",
            type: "string",
            default: '"Search commands"',
            description: "The name of the search input, for screen readers.",
          },
        ],
      },
      {
        name: "CommandPaletteInput",
        description:
          "The search input, with a magnifier. It has focus when the palette opens, and its text is 16px, so iOS does not zoom in.",
        props: [
          {
            name: "placeholder",
            type: "string",
            description: 'A hint, such as "Search for a command".',
          },
        ],
      },
      {
        name: "CommandPaletteList",
        description:
          "The list of matching commands. Put the items and groups inside it. In a dialog it scrolls under the input.",
        props: [],
      },
      {
        name: "CommandPaletteEmpty",
        description:
          'The message when nothing matches. It says "No commands match that. Try another word." unless you pass children. Put it in `CommandPaletteList`.',
        props: [],
      },
      {
        name: "CommandPaletteGroup",
        description:
          "A group of commands under a small muted heading. It hides when none of its commands match.",
        props: [
          {
            name: "heading",
            type: "ReactNode",
            description:
              "The heading over the group. It names the group for screen readers.",
          },
        ],
      },
      {
        name: "CommandPaletteItem",
        description:
          "One command: a big row with an optional icon, a label, and a shortcut. The highlighted command is tinted.",
        props: [
          {
            name: "value",
            type: "string",
            description:
              "The text the search matches. By default, the text of the row.",
          },
          {
            name: "keywords",
            type: "string[]",
            description: "More words that find the command.",
          },
          {
            name: "onSelect",
            type: "(value: string) => void",
            description: "Runs the command. A click and Enter both call it.",
          },
          {
            name: "closeOnSelect",
            type: "boolean",
            default: "true",
            description: "Closes the palette when the command is picked.",
          },
          {
            name: "disabled",
            type: "boolean",
            description: "Shows the command, but people cannot pick it.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "CommandPaletteFooter",
        description:
          "A strip of keyboard hints under the list: Move, Pick, and Close. Pass children for your own. It hides on touch screens.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Ctrl+K ⌘+K",
        action: "Opens the palette, when your app listens for it.",
      },
      {
        keys: "ArrowDown ArrowUp",
        action:
          "Moves the highlight to the next or previous command. It wraps around at the ends.",
      },
      {
        keys: "Home End",
        action: "Moves the highlight to the first or last command.",
      },
      {
        keys: "Enter",
        action: "Runs the highlighted command and closes the palette.",
      },
      {
        keys: "Esc",
        action: "Closes the palette. Focus goes back to where it was.",
      },
    ],
    accessibility: [
      'The palette is a modal dialog named "Command palette". Focus moves to the search input when it opens and stays inside until it closes.',
      "The input is a combobox, and the list is a listbox of options, so screen readers announce the highlighted command as people move.",
      "A group's heading names the group for screen readers.",
      "A hidden Close button lets screen reader users on touch screens leave without picking.",
      "The palette opens and closes at once, without animation, because people open it many times a day, often with a key.",
    ],
  },
  confetti: {
    demos: ["confetti"],
    item: "confetti",
    lede: "A burst of candy confetti. It is a function, not a component, so call it from any event.",
    notes: [
      "Pass `from` with an element to burst from its center, or `origin` with fractions of the viewport.",
      "It uses the theme colors by default and does nothing when the person prefers reduced motion.",
    ],
    api: [
      {
        name: "confetti",
        description:
          "A function. Call `confetti(options)` from any event. Every option is optional.",
        props: [
          {
            name: "origin",
            type: "{ x: number; y: number }",
            default: "{ x: 0.5, y: 0.5 }",
            description:
              "Where the burst starts, as fractions of the viewport.",
          },
          {
            name: "from",
            type: "Element | null",
            description:
              "Starts the burst from the center of this element instead of `origin`.",
          },
          {
            name: "count",
            type: "number",
            default: "90",
            description: "How many pieces.",
          },
          {
            name: "spread",
            type: "number",
            default: "70",
            description: "The spread of the burst, in degrees.",
          },
          {
            name: "colors",
            type: "string[]",
            description:
              "CSS colors. The default is the candy colors of the theme.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "The confetti draws on a canvas that is hidden from screen readers and lets clicks pass through.",
      "It does nothing when the person prefers reduced motion, so do not put information only in the confetti.",
    ],
  },
  "context-menu": {
    anatomy: `<ContextMenu>
  <ContextMenuTrigger />
  <ContextMenuContent>
    <MenuItem />
    <MenuSeparator />
    <MenuItem />
  </ContextMenuContent>
</ContextMenu>`,
    demos: ["context-menu"],
    item: "context-menu",
    lede: "A menu that opens where people right-click, or where they long-press on a touch screen. It looks and feels like `Menu`.",
    notes: [
      "Use it as a shortcut for the actions of one thing, such as a lesson card or a photo. Offer the same actions in a visible `Menu` too, because people may not know to right-click or long-press.",
      "Fill it with the `Menu` parts: `MenuItem`, `MenuSeparator`, `MenuGroup`, and `MenuGroupLabel`. Items take the same `variant`, `closeOnClick`, and `cue`.",
      "It opens at the pointer on every screen, also on phones. A long press on the trigger does not select text or show the browser's own menu.",
    ],
    baseUi: "context-menu",
    api: [
      {
        name: "ContextMenu",
        baseUi: "ContextMenu.Root",
        description: "Holds the state of the menu. It renders nothing.",
        props: [
          {
            name: "open",
            type: "boolean",
            description: "Whether the menu is open, when you control it.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean, details) => void",
            description: "Called when the menu opens or closes.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Lets the browser's own menu open instead.",
          },
        ],
      },
      {
        name: "ContextMenuTrigger",
        baseUi: "ContextMenu.Trigger",
        description:
          "The area that opens the menu on right-click or long press. It renders a `div`. Style it as the thing it stands for, such as a card.",
        props: [],
      },
      {
        name: "ContextMenuContent",
        baseUi: "ContextMenu.Popup",
        description:
          "The list: the same raised card as `MenuContent`, which grows open at the pointer.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "ArrowDown ArrowUp",
        action: "Moves to the next or previous item.",
      },
      { keys: "Enter Space", action: "Picks the item and closes the menu." },
      { keys: "Esc", action: "Closes the menu." },
    ],
    accessibility: [
      "The popup has the `menu` role, and each item the `menuitem` role, as in `Menu`.",
      "A context menu is hard to find for keyboard, screen reader, and touch users. Never make it the only way to an action.",
      "With reduced motion, the menu appears without the pop.",
    ],
  },
  "copy-button": {
    demos: ["copy-button", "copy-button-icon"],
    item: "copy-button",
    lede: "A chunky button that copies a value, such as an invite code or a link. It turns into a check and “Copied” for a moment, and plays the success cue.",
    notes: [
      "Pass the text to copy as `value`. Show the same text on the screen, so people can see what they copy, and select it by hand if the copy fails.",
      'Use an icon size, such as `size="icon-sm"`, for a button with only an icon. `label` then becomes its name, so make it say what it copies, such as “Copy link”.',
      "The browser can block the clipboard, for example on a page without HTTPS, or when people deny the permission. The button then shows “Couldn't copy” with a warning icon, plays the error cue, and tells screen readers.",
      "The labels share one space, so the button keeps its width when the text changes.",
      "Use `useCopyToClipboard` to copy from your own control. It returns `copy`, `state` (`idle`, `copied`, or `failed`), and `reset`.",
      "`CodeBlockCopyButton` is a `CopyButton` that copies the code of its block.",
    ],
    api: [
      {
        name: "CopyButton",
        description:
          "A `Button`. Its other props, such as `variant` and `block`, pass through.",
        props: [
          {
            name: "value",
            type: "string",
            description: "The text to copy.",
          },
          {
            name: "label",
            type: "ReactNode",
            default: '"Copy"',
            description:
              "The button text. With an icon size, it is the name screen readers hear.",
          },
          {
            name: "copiedLabel",
            type: "string",
            default: '"Copied"',
            description:
              "The text after copying, which screen readers also announce.",
          },
          {
            name: "failedLabel",
            type: "string",
            default: '"Couldn\'t copy"',
            description:
              "The text when the browser blocks the clipboard, which screen readers also announce.",
          },
          {
            name: "variant",
            type: "ButtonVariant",
            default: '"secondary"',
            description: "The same variants as `Button`.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"',
            default: '"md"',
            description:
              "The same sizes as `Button`. The `icon` sizes show only the icon.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"success"',
            description:
              "The cue to play once the text is on the clipboard. A failed copy plays `error`. Pass `false` for none. Needs a `FeedbackProvider`.",
          },
          {
            name: "resetAfter",
            type: "number",
            default: "2000",
            description:
              "How long “Copied” or the failure shows, in milliseconds.",
          },
          {
            name: "onCopyResult",
            type: "(copied: boolean) => void",
            description:
              "Called after each copy, with `true` when the text is on the clipboard.",
          },
        ],
      },
      {
        name: "useCopyToClipboard",
        description:
          "A hook that copies text and remembers how it went. `copy(text)` resolves to `true` when the text is on the clipboard. It returns `{ copy, state, reset }`.",
        props: [
          {
            name: "resetAfter",
            type: "number",
            default: "2000",
            description:
              "How long `state` stays `copied` or `failed` before it goes back to `idle`, in milliseconds.",
          },
        ],
      },
    ],
    keyboard: [{ keys: "Space Enter", action: "Copies the value." }],
    accessibility: [
      "After each copy, a polite live region says “Copied” or “Couldn't copy”, so screen reader users hear the result without moving focus.",
      "A button with only an icon keeps the same name, such as “Copy link”, while the result is announced. The name does not flip to “Copied”.",
      "The result shows as text and an icon, not only as a color.",
      "With reduced motion, the check mark does not pop and the warning icon does not shake.",
    ],
  },
  countdown: {
    demos: ["countdown", "countdown-text"],
    item: "countdown",
    lede: "A timer for a timed quiz or a limited offer, as a ring that drains or as text. It turns yellow as time runs out and can tick in the last seconds.",
    notes: [
      "The app owns the clock. Pass the seconds left as `value` and the full time as `max`, and lower `value` as time passes, for example once a second. To pause, stop lowering it. To start again, raise it.",
      "For an offer that ends at a set time, work out the seconds left from the end time on each tick: `(endsAt - Date.now()) / 1000`. A fraction shows as the next whole second.",
      "`onComplete` runs once when the time reaches zero on screen. Stop your clock there, and show what happens next.",
      'Use the ring for a timed question. Use `variant="text"` in a top bar, or for an offer that lasts hours. The text shows "0:42", or "1:02:05" from one hour.',
      "It turns to the warning color in the last quarter of the time. Pass `warningAt` to change when.",
      "With a `FeedbackProvider`, it plays a tick each second in the last 5 seconds, and the time bumps. Pass `tickFrom` to change how many, or `cue={false}` to stay silent.",
      "Give people a way to pause or get more time when the content needs it. A timer is stressful, so keep it for quizzes that are meant to be fast.",
    ],
    api: [
      {
        name: "Countdown",
        description: "The timer. It renders a `div` with the `timer` role.",
        props: [
          {
            name: "value",
            type: "number",
            description:
              "Required. Seconds left. Your app lowers it as time passes.",
          },
          {
            name: "max",
            type: "number",
            description:
              "Required. The full time in seconds. The ring is full at `max`.",
          },
          {
            name: "variant",
            type: '"ring" | "text"',
            default: '"ring"',
            description:
              "`ring` drains a progress ring with the time in the middle. `text` shows the time in a pill with a stopwatch.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "The size of the ring: 64px, 128px, or 176px.",
          },
          {
            name: "tone",
            type: '"primary" | "success" | "warning" | "info" | "xp" | "streak"',
            default: '"primary"',
            description: "The color of the ring while there is time.",
          },
          {
            name: "warningAt",
            type: "number",
            default: "a quarter of `max`",
            description: "Seconds left when it turns to the warning color.",
          },
          {
            name: "tickFrom",
            type: "number",
            default: "5",
            description:
              "The last seconds that tick and bump the time. Pass `0` for none.",
          },
          {
            name: "announceAt",
            type: "number[]",
            default: "[60, 30, 10]",
            description:
              "Seconds left when screen readers hear the time. They also hear when the time runs out.",
          },
          {
            name: "getAnnouncement",
            type: "(seconds: number) => string",
            description:
              'What screen readers hear. By default, "10 seconds left", and "Time\'s up" at zero, in the language of `LocaleProvider`.',
          },
          {
            name: "label",
            type: "ReactNode",
            description:
              "A visible label that names the timer: under the ring, or before the time in the pill. Without it, pass `aria-label`.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a tick in the last seconds. Needs a `FeedbackProvider`.",
          },
          {
            name: "onComplete",
            type: "() => void",
            description: "Called once when the time runs out on screen.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "Has the `timer` role, named by `label` or `aria-label`. Screen readers read the time when people move to it.",
      'A timer is not live, so screen readers do not hear every second. A polite live region outside it says the time at `announceAt`, and "Time\'s up" at zero.',
      "The ring is hidden from screen readers. The time in the middle is the text they read.",
      "The warning color comes with the time itself, so the change does not rely on color alone.",
      "With reduced motion, the ring moves with a plain ease-out and the time does not bump.",
      "Timed content is hard for many people. WCAG 2.2.1 asks that people can turn a time limit off, change it, or extend it, unless the limit is essential, as in a timed quiz.",
    ],
  },
  "data-table": {
    anatomy: `<DataTable>
  <DataTableToolbar>
    <DataTableSearch />
    <DataTableColumnToggle />
  </DataTableToolbar>
  <DataTableContent />
  <DataTableFooter>
    <DataTableSelectionCount />
    <DataTablePagination />
  </DataTableFooter>
</DataTable>`,
    demos: ["data-table", "data-table-sorting"],
    item: "data-table",
    lede: "A table that people sort, search, and select. Headers press to sort, a list hides columns, and the pagination follows the table. It runs on TanStack Table.",
    notes: [
      "Use `Table` for data that only shows. Use `DataTable` when people sort, search, select, or page through the rows.",
      "Make the table with `useDataTable({ data, columns, getRowId })` and pass it to `DataTable`. It is TanStack Table's `useTable` with the features that the parts need, so every TanStack option and method works.",
      "Keep `data` and `columns` outside the component, or in state or a memo. A new array on every render makes the table redo its work.",
      "Type the columns as `DataTableColumnDef<Row>[]`. A column with an `accessorKey` sorts by itself. Pass `enableSorting: false` to turn that off.",
      'Pass `meta: { align: "end" }` on a column of numbers, so the header and the cells line up at the end. Pass `meta: { label }` when the header is not plain text, so the column list can name it.',
      'For a selection column, render `DataTableSelectAll` as the header and `DataTableSelectRow` as the cell, with `enableSorting: false` and `enableHiding: false`. Give each row checkbox a name, such as "Select Ana".',
      "Give `DataTableContent` a `min-w-*` class so its columns do not squeeze on a phone. It then scrolls sideways inside its card, while the toolbar and the footer stack above and below it.",
      "It shows 10 rows a page. Pass `initialState: { pagination: { pageIndex: 0, pageSize: 25 } }` for another size. A search goes back to the first page.",
      "For data from a server, pass TanStack's `manualSorting`, `manualFiltering`, and `manualPagination` with `rowCount`, and send the table state with each request.",
    ],
    api: [
      {
        name: "useDataTable",
        description:
          "Makes the table. It takes TanStack Table's options without `features`, and returns its table. The search looks for the text in text and number columns.",
        props: [
          {
            name: "data",
            type: "Row[]",
            description: "Required. The rows. Keep the array stable.",
          },
          {
            name: "columns",
            type: "DataTableColumnDef<Row>[]",
            description: "Required. The columns. Keep the array stable.",
          },
          {
            name: "getRowId",
            type: "(row: Row) => string",
            description:
              "The id of a row. Give it, so a selection follows its rows when they sort or move.",
          },
          {
            name: "initialState",
            type: "object",
            default: "{ pagination: { pageIndex: 0, pageSize: 10 } }",
            description:
              "The state the table starts with, such as `sorting`, `columnVisibility`, or `pagination`.",
          },
        ],
      },
      {
        name: "DataTable",
        description:
          "Holds the table for the parts inside it. It renders a `div` that stacks its parts.",
        props: [
          {
            name: "table",
            type: "DataTableInstance<Row>",
            description: "Required. The table from `useDataTable`.",
          },
        ],
      },
      {
        name: "DataTableToolbar",
        description:
          "The row of controls over the table. It stacks on a phone. It renders a `div`.",
        props: [],
      },
      {
        name: "DataTableSearch",
        description:
          "A `SearchInput` that filters the rows as people type. Name it with `aria-label`.",
        props: [
          {
            name: "column",
            type: "string",
            description:
              "The id of one column to search. Without it, the search looks in every column of text or numbers.",
          },
        ],
      },
      {
        name: "DataTableColumnToggle",
        description:
          'A "Columns" button that opens a checkbox for each column that people may hide. The last column that shows cannot be hidden. It takes the `Button` props.',
        props: [
          {
            name: "title",
            type: "string",
            default: '"Show columns"',
            description: "The name of the list of columns.",
          },
          {
            name: "sheet",
            type: "boolean",
            description:
              "Shows the list in a bottom sheet (`true`) or a popover (`false`). By default it is a sheet on phones and a popover elsewhere.",
          },
        ],
      },
      {
        name: "DataTableContent",
        description:
          "The `Table`, with a header row and the rows of the current page. A selected row takes a primary tint. It takes the `Table` props. Put a `TableCaption` inside to name it.",
        props: [
          {
            name: "empty",
            type: "ReactNode",
            default: '"No results."',
            description: "What the table shows when no row matches.",
          },
        ],
      },
      {
        name: "DataTableHead",
        description:
          "One column header, for your own header row. A column that sorts gets a `DataTableSortButton`, and `aria-sort` while it is sorted.",
        props: [
          {
            name: "header",
            type: "Header",
            description: "Required. A header from `table.getHeaderGroups()`.",
          },
        ],
      },
      {
        name: "DataTableCell",
        description: "One cell, for your own rows.",
        props: [
          {
            name: "cell",
            type: "Cell",
            description: "Required. A cell from `row.getVisibleCells()`.",
          },
        ],
      },
      {
        name: "DataTableSortButton",
        description:
          "The button in a sortable header. Its arrows show the order, and it tints on hover.",
        props: [
          {
            name: "column",
            type: "Column",
            description: "Required. The column that it sorts.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description: "The feedback cue to play on press.",
          },
        ],
      },
      {
        name: "DataTableSelectAll",
        description:
          "The checkbox in the header of a selection column. It selects or clears every row on the page, and shows a dash when only some are selected. It takes the `Checkbox` props.",
        props: [],
      },
      {
        name: "DataTableSelectRow",
        description:
          "The checkbox in a row of a selection column. It takes the `Checkbox` props.",
        props: [
          {
            name: "row",
            type: "Row",
            description: "Required. The row from the cell, `({ row })`.",
          },
        ],
      },
      {
        name: "DataTableFooter",
        description:
          "The row under the table, for the selection count and the pagination. It stacks on a phone. It renders a `div`.",
        props: [],
      },
      {
        name: "DataTableSelectionCount",
        description: '"2 of 24 rows selected". It renders a `p`.',
        props: [
          {
            name: "children",
            type: "(selected: number, total: number) => ReactNode",
            description: "The words, for another language.",
          },
        ],
      },
      {
        name: "DataTablePagination",
        description:
          'A `Pagination` with buttons, wired to the table: Previous, the page numbers, and Next. On a phone it shows "Page 2 of 4" in place of the numbers.',
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Enter Space",
        action:
          "On a header, sorts by its column: the first order, then the other, then no sort.",
      },
      {
        keys: "Space",
        action: "On a checkbox, selects or clears its row, or the whole page.",
      },
      {
        keys: "Esc",
        action:
          "In the search, clears the text. In the column list, closes it.",
      },
    ],
    accessibility: [
      "It is a native `table`. Name it with `aria-label` on `DataTableContent`, or with a `TableCaption` inside it.",
      'Each sortable header is a button inside the `th`. The `th` has `aria-sort="ascending"` or `"descending"` while its column sorts, so screen readers read the order.',
      'Give each row checkbox a name that says which row it selects, such as "Select Ana". The header checkbox is named "Select all rows on this page", and reads as "mixed" when only some rows are selected.',
      "`DataTableSelectionCount` is a polite live region, so screen readers hear the new count after a change.",
      'Previous and Next stay focusable on the first and last page, with `aria-disabled`, so focus does not jump away. The current page has `aria-current="page"`.',
      "The column list is a group of labelled checkboxes, in a popover or a sheet named by `title`.",
      "Shift and a click on a row checkbox selects every row between it and the one clicked before. Keyboard users select rows one at a time.",
    ],
  },
  "date-field": {
    anatomy: `<Field>
  <FieldLabel />
  <DateField />
  <FieldError />
</Field>`,
    demos: ["date-field"],
    item: "date-field",
    lede: "Three number boxes for a date that people know by heart, such as a birthday. They follow the order of the reader's language, and move on to the next box when one is full.",
    notes: [
      "Use it for a known date, such as a birthday or the date on a card. People type it faster than they page back through years in a calendar. For a day near today, such as a booking, use `DatePicker`.",
      "The boxes follow the language: day, month, year in `en-GB` and `id`, month, day, year in `en-US`, and year, month, day in `ja`. Set the language with `locale` or `LocaleProvider`.",
      "Each box opens the number keyboard on phones. A full box moves on to the next one, and Backspace in an empty box moves back. A slash, a dot, or a dash also moves on, so people can type 9/3/1990.",
      "Pasting a whole date, such as 09/03/1990 or 1990-03-09, fills every box.",
      'Pass `autoComplete="bday"` for a birthday, so browsers can fill it in.',
      "It works like an input in a `Field` and a `Form`: `name`, `required`, and `FieldError`. The form gets the date as `YYYY-MM-DD`.",
      'It checks for a real date (no February 30) and for `min` and `max`. Show those errors with `<FieldError match="customError" />`, and the empty error with `<FieldError match="valueMissing">`.',
    ],
    baseUi: "field",
    api: [
      {
        name: "DateField",
        description:
          "A group of three boxes, and a hidden input that carries the date for the field. It renders a `div` with the `group` role. Change the element with `asChild`.",
        props: [
          {
            name: "value",
            type: "string",
            description:
              "The date as `YYYY-MM-DD`, when you control it. An empty string means no date.",
          },
          {
            name: "defaultValue",
            type: "string",
            description:
              "The date it starts with, as `YYYY-MM-DD`, when it controls itself.",
          },
          {
            name: "onValueChange",
            type: "(value: string) => void",
            description:
              "Called with the date as `YYYY-MM-DD` when the boxes make a real date, and with an empty string when they stop making one.",
          },
          {
            name: "min",
            type: "string",
            description: "The first date people may enter, as `YYYY-MM-DD`.",
          },
          {
            name: "max",
            type: "string",
            description: "The last date people may enter, as `YYYY-MM-DD`.",
          },
          {
            name: "required",
            type: "boolean",
            default: "false",
            description: "Asks for a date before the form submits.",
          },
          {
            name: "name",
            type: "string",
            description:
              "Submits the date as `YYYY-MM-DD` under this name. A `Field`'s `name` wins.",
          },
          {
            name: "autoComplete",
            type: '"bday" | "off"',
            description:
              'Pass `"bday"` for a birthday. Each box gets `bday-day`, `bday-month`, or `bday-year`.',
          },
          {
            name: "locale",
            type: "string",
            description:
              "Sets the order of the boxes and the format of dates in errors. It defaults to the `locale` of `LocaleProvider`, then the browser's.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the boxes and stops typing.",
          },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves to the next box." },
      {
        keys: "0 1 2 3 4 5 6 7 8 9",
        action: "Types a digit. A full box moves on to the next one.",
      },
      {
        keys: "/ . -",
        action: "Moves on to the next box, when the box has a digit.",
      },
      {
        keys: "Backspace",
        action:
          "Deletes a digit. In an empty box, moves back to the box before.",
      },
    ],
    accessibility: [
      'The boxes sit in a `group` named by the `FieldLabel`, and each box has its own visible label, so screen readers read "Date of birth, group", then "Day, edit text".',
      "It is three native inputs, not a spin button, so every screen reader and voice control reads and types into it as usual.",
      'The boxes use `inputMode="numeric"`, so phones show the number keyboard, and 16px text, so iOS does not zoom.',
      "A click on the label, or a form that finds an error, moves focus to the first empty box.",
      "When the field is invalid, each box gets `aria-invalid`, and the error is linked to the group.",
    ],
  },
  "date-picker": {
    anatomy: `<Field>
  <FieldLabel />
  <DatePicker />
  <FieldDescription />
</Field>`,
    demos: ["date-picker", "date-picker-sheet", "date-picker-range"],
    item: "date-picker",
    lede: "A field for picking a day or a range of days. It sits in a soft well with a chunky calendar button, and opens a calendar that pops a bubble on the day you pick.",
    notes: [
      "On a phone (a screen narrower than 640px, or a touch screen shorter than 500px) the calendar slides up in a sheet with a title. Elsewhere it opens in a popover under the field. Pass `sheet` or `sheet={false}` to choose the look yourself.",
      'Picking a day closes the calendar. The field shows the date in the reader\'s language, such as "Dec 9, 2026". Change it with `locale` and `formatOptions`.',
      'In a `Field`, render the label as a `div`: `<FieldLabel nativeLabel={false} asChild><div>…</div></FieldLabel>`. The field then reads as the label and the date, such as "Start date, Dec 9, 2026".',
      "Pass `title` to name the calendar. It is the title of the sheet on phones.",
      "Pass `calendarProps` for the calendar, for example `{ disabled: { before: new Date() } }` to block days in the past.",
      "Pass `name` to submit the date with a form as `YYYY-MM-DD`.",
      'Pass `mode="range"` to pick a first and a last day, such as a report filter. The value is `{ from, to }`. The first press starts the range, the second ends it and closes the calendar. The field shows the range in the reader\'s language, such as "Dec 3 – 9, 2026".',
      "A range shows two months side by side on screens 768px wide and up, and one month on smaller screens and in the sheet.",
      'Pass `presets` to a range for one-press ranges, such as "Last 7 days" and "This month". They sit beside the calendar on a desktop and in a row above it on a phone.',
      "A range submits with a form as `YYYY-MM-DD/YYYY-MM-DD`.",
      "Use it for a day near today, such as a booking or an exam day. For a date that people know by heart, such as a birthday, use `DateField`: typing it is faster than paging back through years.",
    ],
    api: [
      {
        name: "DatePicker",
        description:
          "The field and its calendar. It renders a button that opens a `Popover` or a `Sheet`.",
        props: [
          {
            name: "mode",
            type: '"single" | "range"',
            default: '"single"',
            description:
              'Picks one day, or a first and a last day. With `"range"`, `value`, `defaultValue`, and `onValueChange` take `{ from: Date; to: Date }`.',
          },
          {
            name: "value",
            type: "Date | null",
            description:
              "The picked day, when you control it. `null` means none yet.",
          },
          {
            name: "defaultValue",
            type: "Date | null",
            default: "null",
            description: "The day it starts with, when it controls itself.",
          },
          {
            name: "onValueChange",
            type: "(value: Date) => void",
            description: "Called when people pick a different day.",
          },
          {
            name: "placeholder",
            type: "ReactNode",
            default: '"Pick a date"',
            description: "What the field shows before a day is picked.",
          },
          {
            name: "title",
            type: "string",
            default: '"Pick a date"',
            description:
              "Names the calendar for screen readers, and titles the sheet on phones.",
          },
          {
            name: "sheet",
            type: "boolean",
            description:
              "Shows the calendar in a bottom sheet (`true`) or a popover (`false`). By default it is a sheet on phones and a popover elsewhere.",
          },
          {
            name: "locale",
            type: "string",
            description:
              'The language of the date in the field, such as `"en-GB"`. It defaults to the `locale` of `LocaleProvider`, then the browser\'s.',
          },
          {
            name: "formatOptions",
            type: "Intl.DateTimeFormatOptions",
            default: '{ dateStyle: "medium" }',
            description: "How the field formats the date.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims the field, so people cannot open it.",
          },
          {
            name: "calendarProps",
            type: "DatePickerCalendarProps",
            description:
              "Props for the calendar, such as `disabled` days, `startMonth`, `endMonth`, and a DayPicker `locale`.",
          },
          {
            name: "presets",
            type: "{ label: ReactNode; value: { from: Date; to: Date } }[]",
            description:
              'With `mode="range"`, ranges that people pick with one press, such as "Last 7 days".',
          },
          {
            name: "name",
            type: "string",
            description:
              "Submits the date with a form as `YYYY-MM-DD`, under this name.",
          },
          {
            name: "open",
            type: "boolean",
            description: "Whether the calendar is open, when you control it.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean) => void",
            description: "Called when the calendar opens or closes.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a pop when people pick a day. Needs a `FeedbackProvider`.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Enter Space",
        action:
          "On the field, opens the calendar and moves focus to the picked day, or to today.",
      },
      {
        keys: "ArrowLeft ArrowRight ArrowUp ArrowDown",
        action:
          "Moves between days. Left and right swap in right-to-left text.",
      },
      {
        keys: "PageUp PageDown",
        action: "Moves to the same day in the month before or after.",
      },
      {
        keys: "Enter Space",
        action:
          "In the calendar, picks the focused day and closes the calendar.",
      },
      {
        keys: "Esc",
        action:
          "Closes the calendar without a change. Focus goes back to the field.",
      },
    ],
    accessibility: [
      'The field is a button. In a `Field`, its name is the label and the date, such as "Start date Dec 9, 2026". Outside a `Field`, give it a name with `aria-label`.',
      "The popover and the sheet are dialogs named by `title`. Focus moves into the calendar when it opens, and back to the field when it closes.",
      "The calendar is a `grid` with a full name for each day. See the Calendar page.",
      "The sheet has a hidden Close button, so screen reader users on touch screens can leave without picking.",
      'In a range, a polite status above the calendar says which day the next press picks: "Pick the first day", then "Now pick the last day". The presets are a group of toggle buttons, and the one that matches the range is pressed.',
      "With reduced motion, the popover and the sheet fade in place, and the picked day appears without the pop.",
    ],
  },
  dialog: {
    anatomy: `<Dialog>
  <DialogTrigger />
  <DialogContent>
    <DialogTitle />
    <DialogDescription />
    <DialogFooter>
      <DialogClose />
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    demos: ["dialog"],
    item: "dialog",
    lede: "A card that pops in over the page for a question that needs an answer.",
    notes: [
      "Always give it a `DialogTitle`.",
      "Put the safe choice first in `DialogFooter`.",
      "On phones, think about a `Sheet` instead. It is easier to reach.",
    ],
    baseUi: "dialog",
    api: [
      {
        name: "Dialog",
        baseUi: "Dialog.Root",
        description: "Holds the state of the dialog. It renders nothing.",
        props: [
          {
            name: "open",
            type: "boolean",
            description: "Whether the dialog is open, when you control it.",
          },
          {
            name: "defaultOpen",
            type: "boolean",
            default: "false",
            description:
              "Whether the dialog starts open, when it controls itself.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean, details) => void",
            description: "Called when the dialog opens or closes.",
          },
        ],
      },
      {
        name: "DialogTrigger",
        baseUi: "Dialog.Trigger",
        description:
          "The button that opens the dialog. Pass `asChild` with `<Button>` inside to make it a Bloopy button.",
        props: [],
      },
      {
        name: "DialogContent",
        baseUi: "Dialog.Popup",
        description:
          "The dialog card, with its backdrop. It scales in from 96%.",
        props: [
          {
            name: "showClose",
            type: "boolean",
            default: "true",
            description: "Shows a round close button in the top corner.",
          },
        ],
      },
      {
        name: "DialogTitle",
        baseUi: "Dialog.Title",
        description:
          "The title. Screen readers read it as the name of the dialog.",
        props: [],
      },
      {
        name: "DialogDescription",
        baseUi: "Dialog.Description",
        description:
          "Muted text under the title. Screen readers read it with the title.",
        props: [],
      },
      {
        name: "DialogFooter",
        description:
          "A row for the action buttons. On narrow screens, the buttons stack and the last one sits on top. It renders a `div`.",
        props: [],
      },
      {
        name: "DialogClose",
        baseUi: "Dialog.Close",
        description:
          "A button that closes the dialog. Pass `asChild` with `<Button>` inside to make it a Bloopy button.",
        props: [],
      },
    ],
    keyboard: [
      { keys: "Enter Space", action: "On the trigger, opens the dialog." },
      { keys: "Esc", action: "Closes the dialog." },
      {
        keys: "Tab Shift+Tab",
        action:
          "Moves focus to the next or previous control. Focus stays in the dialog while it is open.",
      },
    ],
    accessibility: [
      "Has the `dialog` role. `DialogTitle` gives it its name, and `DialogDescription` its description.",
      "Focus moves into the dialog when it opens, and goes back to the trigger when it closes.",
      'The close button has the name "Close". With `showClose={false}`, keep a `DialogClose` in the dialog, so screen reader users on touch screens can leave it.',
      "With reduced motion, the dialog appears and goes away without the pop.",
    ],
  },
  "empty-state": {
    anatomy: `<EmptyState>
  <EmptyStateArt />
  <EmptyStateTitle />
  <EmptyStateDescription />
  <EmptyStateActions />
</EmptyState>`,
    demos: ["empty-state", "empty-state-art"],
    item: "empty-state",
    lede: "What to show when there is nothing here yet: Bloop, a short title, what to do next, and a button to do it.",
    notes: [
      'Say what is missing and how to fill it: "No friends yet" and "Find friends", not "No data".',
      "Match the mascot's mood to the moment: `sleepy` (the default) for nothing here yet, `sad` for an error, and `happy` or `cheer` for all done.",
      "Put one main action in `EmptyStateActions`. Add a `ghost` button for a way out.",
      "Pass children to `EmptyStateArt` to replace Bloop with your own picture or icon.",
      "Wrap it in a `Card` to give it a surface, or place it on the page as it is.",
    ],
    api: [
      {
        name: "EmptyState",
        description:
          "The centered column that holds the other parts. It takes every `div` prop.",
        props: [],
      },
      {
        name: "EmptyStateArt",
        description:
          "The art at the top. It shows a floating Bloop by default.",
        props: [
          {
            name: "mood",
            type: '"happy" | "cheer" | "wow" | "sad" | "sleepy"',
            default: '"sleepy"',
            description: "The mood of the default mascot.",
          },
          {
            name: "color",
            type: '"grape" | "bubblegum" | "tangerine" | "lemon" | "mint" | "sky"',
            default: '"grape"',
            description: "The color of the default mascot.",
          },
          {
            name: "children",
            type: "ReactNode",
            description: "Your own art. It replaces the mascot.",
          },
        ],
      },
      {
        name: "EmptyStateTitle",
        description: "The title, as an `h3`.",
        props: [],
      },
      {
        name: "EmptyStateDescription",
        description: "One or two sentences about what to do next.",
        props: [],
      },
      {
        name: "EmptyStateActions",
        description:
          "Holds the buttons. On phones they stack and fill the width.",
        props: [],
      },
    ],
    keyboard: [],
    accessibility: [
      "The title is an `h3`, so screen reader users can jump to it by heading.",
      "The default mascot is decoration, so screen readers skip it. When you pass art that carries meaning, give it alt text.",
      "With reduced motion, Bloop stops floating and blinking.",
    ],
  },
  fab: {
    demos: ["fab", "fab-extended"],
    item: "fab",
    lede: "One big round button for the main action of a screen, such as New lesson. It floats over the content and pops in when it appears.",
    notes: [
      "Use one per screen, for the action people take most, such as creating something. Do not use it for Back, Settings, or a destructive action.",
      "It floats at the bottom end of the screen and keeps clear of the home indicator. Above a `TabBar`, set `--fab-offset` to the height of the bar, for example `[--fab-offset:5.5rem]` on the screen.",
      "Give it a label when the icon alone could mean several things. A label makes a wide pill instead of a circle.",
      'Pass `className="absolute"` to float it inside a box with `position: relative`, such as a phone frame, instead of the whole screen.',
      "Leave room at the end of a scrolling list, so the button does not cover the last row.",
    ],
    baseUi: "button",
    api: [
      {
        name: "Fab",
        baseUi: "Button",
        description:
          "The button. It is a Bloopy `Button` and takes its props, such as `variant`, `cue`, and `onClick`.",
        props: [
          {
            name: "icon",
            type: "ReactNode",
            description:
              "Required. The icon, such as a plus. It shows at 28px.",
          },
          {
            name: "children",
            type: "ReactNode",
            description:
              "A short label next to the icon. Without it, the button is a circle and needs an `aria-label`.",
          },
          {
            name: "aria-label",
            type: "string",
            description:
              "The accessible name. Required when there is no label.",
          },
          {
            name: "variant",
            type: '"primary" | "secondary" | "soft" | "success" | "warning" | "info" | "destructive" | "ghost"',
            default: '"primary"',
            description: "The color, as on `Button`.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Enter Space",
        action:
          "Presses the button. It shrinks a little while the key is down.",
      },
    ],
    accessibility: [
      "It is a native `button`. A button with only an icon must have an `aria-label`, and TypeScript asks for one.",
      "It comes after the content in the reading order, so put it after the content in the code. Screen readers and Tab reach it where it sits in the code, not where it floats.",
      "With reduced motion, it appears without the pop.",
    ],
  },
  field: {
    anatomy: `<Field>
  <FieldLabel />
  <Input />
  <FieldDescription />
  <FieldCount />
  <FieldError />
</Field>`,
    demos: ["field", "field-count"],
    item: "field",
    lede: "A text input with its label, a description, and errors. Errors shake once to get attention.",
    notes: [
      "Wrap each input in a `Field`. It connects the label, description, and errors for screen readers.",
      "`FieldError` takes `match`, such as `valueMissing`, to show a message for one kind of error.",
      "Inputs use 16 pixel text, so phones do not zoom in when you tap them.",
      'Put a `FieldCount` after an `Input` or a `Textarea` with a `maxLength` to show "12/140". It turns the warning color near the limit and the destructive color past it.',
      "With `maxLength`, the browser stops people at the limit. To let them type past it, for example to paste and then trim, leave out `maxLength`, pass `max` to `FieldCount`, and give the `Field` a `validate` function that returns an error past the limit.",
      "Pass `count` to `FieldCount` to count something else, such as words.",
    ],
    baseUi: "field",
    api: [
      {
        name: "Field",
        baseUi: "Field.Root",
        description:
          "Groups a label, an input, a description, and errors, and connects them for screen readers.",
        props: [
          {
            name: "name",
            type: "string",
            description: "The field name, when it is part of a form.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Disables the input and dims the label.",
          },
          {
            name: "invalid",
            type: "boolean",
            description:
              "Marks the field as invalid, for example after the server rejects the value.",
          },
        ],
      },
      {
        name: "FieldLabel",
        baseUi: "Field.Label",
        description: "The label. It names the input.",
        props: [],
      },
      {
        name: "FieldDescription",
        baseUi: "Field.Description",
        description:
          "Help text for the input. Screen readers read it with the input.",
        props: [],
      },
      {
        name: "FieldError",
        baseUi: "Field.Error",
        description:
          "A validation message. It shows when the field is invalid, and shakes once.",
        props: [
          {
            name: "match",
            type: 'boolean | "valid" | "badInput" | "customError" | "patternMismatch" | "rangeOverflow" | "rangeUnderflow" | "stepMismatch" | "tooLong" | "tooShort" | "typeMismatch" | "valueMissing"',
            description:
              "Shows the message only for one kind of error, such as `valueMissing`. Pass `true` to always show it.",
          },
        ],
      },
      {
        name: "Input",
        description:
          "A text input in a soft well. It wraps Base UI `Input`, so it takes the props of a native `input` and the ones below.",
        props: [
          {
            name: "value",
            type: "string | number | string[]",
            description: "The text, when you control it.",
          },
          {
            name: "defaultValue",
            type: "string | number | string[]",
            description:
              "The text at the start, when the input controls itself.",
          },
          {
            name: "onValueChange",
            type: "(value: string, details) => void",
            description: "Called when the text changes.",
          },
        ],
      },
      {
        name: "FieldCount",
        description:
          'Shows the count of characters out of the limit, such as "12/140". It renders a `div`. Change the element with `asChild`.',
        props: [
          {
            name: "max",
            type: "number",
            description:
              "The limit. It defaults to the `maxLength` of the `Input` or `Textarea` in the field.",
          },
          {
            name: "count",
            type: "number",
            description:
              "The count, when you count something else, such as words. It defaults to the length of the text.",
          },
          {
            name: "warningAt",
            type: "number",
            description:
              "The count where it turns the warning color and starts to tell screen readers. It defaults to 20 before `max`, or 20% before a short `max`.",
          },
          {
            name: "locale",
            type: "string",
            description:
              "The number format. It defaults to the `locale` of `LocaleProvider`.",
          },
        ],
      },
    ],
    keyboard: [{ keys: "Tab", action: "Moves focus to the next control." }],
    accessibility: [
      "`Field` links the label to the input, and links the description and the error to the input with `aria-describedby`.",
      'With a `FieldCount`, screen readers hear the limit with the input, such as "You can enter up to 140 characters". They hear the count only near the limit, and only after typing pauses for a second, such as "12 characters left", so they do not hear every key.',
      "The count changes color near and past the limit, and its number says the same, so the state does not rely on color alone.",
      "When the field is invalid, the input gets `aria-invalid`, so screen readers announce it.",
      "Inputs use 16 pixel text, so phones do not zoom in when the input gets focus.",
      "With reduced motion, errors appear without the shake.",
    ],
  },
  fieldset: {
    anatomy: `<Fieldset>
  <FieldsetLegend />
  <Field />
</Fieldset>`,
    demos: ["fieldset"],
    item: "fieldset",
    lede: "Groups related fields under one title, such as an address.",
    notes: [
      'Use it when a form has more than one part, such as "Your account" and "Your address".',
      "`disabled` on the `Fieldset` disables every field in it.",
      "For a single field, a `FieldLabel` is enough. For a list of checkboxes, use `CheckboxGroup`.",
    ],
    baseUi: "fieldset",
    api: [
      {
        name: "Fieldset",
        baseUi: "Fieldset.Root",
        description: "A native `fieldset` with no border.",
        props: [
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Disables every field in the group.",
          },
        ],
      },
      {
        name: "FieldsetLegend",
        baseUi: "Fieldset.Legend",
        description: "The title of the group, in the display font.",
        props: [],
      },
    ],
    keyboard: [],
    accessibility: [
      "The fieldset is a group, named by its legend. Screen readers read the legend when focus enters the group.",
    ],
  },
  "file-upload": {
    anatomy: `<Field>
  <FieldLabel />
  <FileUpload>
    <FileUploadDropzone>
      <FileUploadTrigger />
    </FileUploadDropzone>
    <FileUploadError />
    <FileUploadList>
      <FileUploadItem />
    </FileUploadList>
  </FileUpload>
  <FieldDescription />
</Field>`,
    demos: ["file-upload", "file-upload-multiple"],
    item: "file-upload",
    lede: "Lets people add files, such as a profile photo or homework. A big button opens the file dialog, and on a desktop people can drop files on the dashed zone too.",
    notes: [
      'Put it in a `Field` with a `FieldLabel`. The trigger is a button, so give the label `nativeLabel={false}` and `asChild` with a `<div>` inside, as for `DatePicker`. The label and the button text name it together, such as "Profile photo, Choose a photo".',
      'On a phone, the whole zone is one big target and the button says what happens, such as "Choose a photo". Drag and drop is only an extra, so hide words such as "or drop it here" on touch screens with `pointer-coarse:hidden`.',
      'Pass `accept`, `maxSize` in bytes, and `maxFiles` with `multiple`. Files that break a rule are not added, and `FileUploadError` says why, such as "photo.heic is not a type of file you can add here." Read them with `onFileReject`.',
      "Without `multiple`, a new pick replaces the file. With `multiple`, each pick adds to the files already there, and the same file is not added twice.",
      "It does not upload. Send the files from `onValueChange`, and pass each file's `progress` from 0 to 100 to its `FileUploadItem`, through the `renderItem` prop of `FileUploadList`. Pass `error` when an upload fails.",
      'Pass `capture="user"` or `capture="environment"` to open the camera on a phone. People can then only take a new photo, so leave it out when they may want one from their gallery.',
      "Pass `name` to submit the files with a native form, or read them with `new FormData(form)`. Base UI `Form` gives `onFormSubmit` the file names only, so keep the files in state, as the second demo does.",
      "It plays a pop when files are added and the error cue when some are not. Pass `cue={false}` to turn them off.",
    ],
    api: [
      {
        name: "FileUpload",
        description:
          'Holds the files and a hidden `<input type="file">`. All the props of a `div` pass through.',
        props: [
          {
            name: "value",
            type: "File[]",
            description: "The files, when you control them.",
          },
          {
            name: "defaultValue",
            type: "File[]",
            description:
              "The files at the start, when the upload controls itself.",
          },
          {
            name: "onValueChange",
            type: "(files: File[]) => void",
            description:
              "Called with all the files after people add or remove some.",
          },
          {
            name: "accept",
            type: "string",
            description:
              'The file types people can pick, as in `<input accept>`, such as `"image/*"` or `".pdf,.docx"`. Dropped files are checked too.',
          },
          {
            name: "multiple",
            type: "boolean",
            default: "false",
            description:
              "Lets people pick more than one file. Each pick adds to the files already there.",
          },
          {
            name: "maxFiles",
            type: "number",
            description:
              "The most files people can add. It is 1 without `multiple`.",
          },
          {
            name: "maxSize",
            type: "number",
            description:
              "The biggest file in bytes. For 5 MB, pass `5_000_000`.",
          },
          {
            name: "name",
            type: "string",
            description:
              "Submits the files with a native form, under this name.",
          },
          {
            name: "capture",
            type: '"user" | "environment"',
            description:
              "Opens the front or the back camera on a phone, instead of the file list.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description:
              "Grays out the zone and stops picks, drops, and removes.",
          },
          {
            name: "onFileReject",
            type: '(rejections: { file: File; reason: "type" | "size" | "count" }[]) => void',
            description: "Called with the files that were not added, and why.",
          },
          {
            name: "getErrorMessage",
            type: "(rejections, limits) => string",
            description:
              "The message for files that were not added. Pass it to translate the words.",
          },
          {
            name: "getAnnouncement",
            type: '(change: { type: "add"; files } | { type: "remove"; file }) => string',
            description:
              'What screen readers hear when files are added or removed, such as "Added photo.png." Pass it to translate the words.',
          },
          {
            name: "getRemoveLabel",
            type: "(file: File) => string",
            description:
              'The name of each remove button. By default, "Remove photo.png".',
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a pop when files are added, and the error cue when some are not. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "FileUploadDropzone",
        description:
          "The dashed zone people drop files on. A click anywhere in it opens the file dialog. It lights up while files are dragged over it, and turns red after a rejected pick.",
        props: [],
      },
      {
        name: "FileUploadTrigger",
        description:
          "The button that opens the file dialog. It is a `Button` and the control of its `Field`, so it takes `variant`, `size`, and `block`.",
        props: [
          {
            name: "variant",
            type: "ButtonVariant",
            default: '"soft"',
            description: "The look of the button.",
          },
        ],
      },
      {
        name: "FileUploadError",
        baseUi: "Field.Error",
        description:
          "Says why the last files were not added. It shakes in and describes the trigger. Pass `children` to replace the message.",
        props: [],
      },
      {
        name: "FileUploadList",
        description:
          "A list of the files, with a `FileUploadItem` for each. It shows nothing when there are no files.",
        props: [
          {
            name: "renderItem",
            type: "(file: File, index: number) => ReactNode",
            description:
              "Returns the item for a file, to add `progress` or an `error`, such as `(file) => <FileUploadItem file={file} progress={progress} />`.",
          },
        ],
      },
      {
        name: "FileUploadItem",
        description:
          "One file: a thumbnail, the name, the size, an optional progress bar, and a remove button.",
        props: [
          {
            name: "file",
            type: "File",
            description: "Required. The file to show.",
          },
          {
            name: "progress",
            type: "number",
            description:
              "The upload progress from 0 to 100. Leave it out when nothing is uploading. The bar turns green at 100.",
          },
          {
            name: "preview",
            type: "boolean",
            default: "true",
            description:
              "Shows a thumbnail of an image. Other files show a file icon.",
          },
          {
            name: "error",
            type: "ReactNode",
            description:
              'A message in place of the size, such as "Upload failed". It turns the item red.',
          },
          {
            name: "removable",
            type: "boolean",
            default: "true",
            description: "Shows the remove button.",
          },
          {
            name: "children",
            type: "ReactNode",
            description:
              "Extra content before the remove button, such as a Retry button.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action: "Moves to the trigger, then to each remove button.",
      },
      {
        keys: "Enter Space",
        action:
          "On the trigger, opens the file dialog. On a remove button, removes the file.",
      },
    ],
    accessibility: [
      'The file input is a real `<input type="file">`, hidden, and the trigger button opens it. Keyboard and screen reader users never need to drag.',
      'In a `Field`, the trigger\'s name is the label and its text, such as "Profile photo, Choose a photo". `FieldDescription` and `FileUploadError` describe it.',
      'A polite live region says what changed, such as "Added 2 files.", "Removed photo.png.", or why files were not added.',
      'Each remove button is named after its file, such as "Remove photo.png". After a remove, focus moves to the next remove button, or to the trigger.',
      "Each progress bar has the `progressbar` role, named after its file.",
      "With reduced motion, the zone does not grow while files are dragged over it, and the error does not shake.",
    ],
  },
  form: {
    anatomy: `<Form>
  <Field>
    <FieldLabel />
    <Input />
    <FieldError />
  </Field>
</Form>`,
    demos: ["form"],
    item: "form",
    lede: "A form that checks its fields before it submits, and puts each server error on the field it belongs to.",
    notes: [
      "Give each `Field` a `name`. `onFormSubmit` gets the values as an object keyed by those names.",
      'Check values with native rules, such as `required`, `type="email"`, and `minLength`. Show a message for each rule with `FieldError` and `match`.',
      'After the server answers, pass its errors as `errors`, such as `{ username: "That name is taken." }`. A `FieldError` without `match` shows it. The error goes away when the person changes the field.',
      "On submit, focus moves to the first field with an error.",
      'While the server works, disable the submit `Button` and change its label, such as "Saving…", so the form does not submit twice.',
      "To use React Hook Form or TanStack Form, see the forms guide.",
    ],
    baseUi: "form",
    api: [
      {
        name: "Form",
        baseUi: "Form",
        description: "A native `form` with a gap between its fields.",
        props: [
          {
            name: "onFormSubmit",
            type: "(values: Record<string, any>, details) => void",
            description:
              "Called with the values when every field is valid. It stops the page from reloading.",
          },
          {
            name: "errors",
            type: "Record<string, string | string[]>",
            description:
              "Errors from the server, keyed by each `Field`'s `name`.",
          },
          {
            name: "validationMode",
            type: '"onSubmit" | "onBlur" | "onChange"',
            default: '"onSubmit"',
            description:
              "When fields check their values. After the first submit, they check again on each change.",
          },
          {
            name: "actionsRef",
            type: "RefObject<{ validate: (name?: string) => void }>",
            description: "Lets you check all fields, or one, from your code.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Enter",
        action: "Submits the form from a text input.",
      },
    ],
    accessibility: [
      "Each invalid input gets `aria-invalid`, and its `FieldError` is linked to it with `aria-describedby`.",
      "On a submit with errors, focus moves to the first invalid field, so screen reader users hear what to fix.",
    ],
  },
  hearts: {
    demos: ["hearts"],
    item: "hearts",
    lede: "Lives, as plump candy hearts. When a life is lost, its heart pops off and the row shakes.",
    notes: [
      "Use it for lives that a wrong answer costs. For progress toward a goal, use the progress ring.",
      'Pass `variant="compact"` for one heart and the count, which fits a top bar.',
      "It plays the error cue when a life is lost. Pass `cue={false}` when the screen already plays one for the wrong answer.",
      "Losing the last life is a gentle moment: show a sad mascot and a clear next step, such as a refill.",
    ],
    baseUi: "meter",
    api: [
      {
        name: "Hearts",
        baseUi: "Meter.Root",
        props: [
          {
            name: "value",
            type: "number",
            description: "Required. Lives left.",
          },
          {
            name: "max",
            type: "number",
            default: "5",
            description: "Lives when full.",
          },
          {
            name: "variant",
            type: '"row" | "compact"',
            default: '"row"',
            description:
              "`row` shows one heart per life. `compact` shows one heart and the count.",
          },
          {
            name: "size",
            type: '"sm" | "md"',
            default: '"md"',
            description: "The size of the hearts and the count.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the error cue when a life is lost. Needs a `FeedbackProvider`.",
          },
          {
            name: "aria-label",
            type: "string",
            default: '"Lives"',
            description: "The name that screen readers read.",
          },
          {
            name: "getAriaValueText",
            type: "(formattedValue: string, value: number) => string",
            description:
              'The value that screen readers read. By default, "3 of 5 lives", in the language of `LocaleProvider`.',
          },
        ],
      },
      {
        name: "Heart",
        description:
          "The heart icon alone. It renders an `svg` that is hidden from screen readers.",
        props: [
          {
            name: "filled",
            type: "boolean",
            default: "true",
            description: "A full heart is candy red. An empty heart is gray.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      'Has the `meter` role, with the name "Lives" and a value such as "3 of 5 lives".',
      "Each change is read from a polite live region that stays in the page.",
      "Empty hearts are gray with an outline, so the count does not rely on color alone.",
      "With reduced motion, the row does not shake, and a lost heart turns gray without popping off.",
    ],
  },
  "hold-button": {
    demos: ["hold-button", "hold-button-variants"],
    item: "hold-button",
    lede: "A button that people press and hold to confirm. A fill sweeps across while they hold, and goes back if they let go early.",
    notes: [
      'Use it for an action that is hard to undo but does not need a dialog, such as "Hold to delete" or "Hold to reset your streak". For an action that loses a lot, use an alert dialog.',
      'Write the label as the instruction: "Hold to delete course". When it is done, change the label to what happened, such as "Course deleted".',
      "It confirms after `duration`, 1.5 seconds by default: three times as long as a long press, so a tap never confirms by mistake.",
      "It stays done after it confirms. Pass `done` to control it, and set it back to `false` to let people hold again, for example after an error.",
      "A tick plays at each quarter while people hold, and the success cue when it is done, with a `FeedbackProvider`.",
      "It takes the `variant`, `size`, and `block` of a `Button`. The gesture design is in docs/design/gestures.md in the repository.",
    ],
    baseUi: "button",
    api: [
      {
        name: "HoldButton",
        baseUi: "Button",
        props: [
          {
            name: "onConfirm",
            type: "() => void",
            description:
              "Called once, when people have held the button for the whole `duration`.",
          },
          {
            name: "duration",
            type: "number",
            default: "1500",
            description: "How long people hold, in milliseconds.",
          },
          {
            name: "done",
            type: "boolean",
            description:
              "Whether the button is done, when you control it. Without it, the button stays done after it confirms.",
          },
          {
            name: "variant",
            type: '"primary" | "secondary" | "soft" | "success" | "warning" | "info" | "destructive" | "ghost"',
            default: '"primary"',
            description: "The color, as on a `Button`.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "The height and text size.",
          },
          {
            name: "block",
            type: "boolean",
            default: "false",
            description: "Stretches the button to the full width.",
          },
          {
            name: "holdLabel",
            type: "string",
            default: '"Press and hold"',
            description:
              "The description that screen readers read after the name. Translate it with your app.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays ticks while people hold and the success cue when it is done. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims the button and stops the hold.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Space Enter",
        action:
          "Hold the key to fill the button. Let go early to cancel. The key repeat does not restart it.",
      },
      { keys: "Escape", action: "Cancels a hold in progress." },
    ],
    accessibility: [
      'It is a button. Its name is the label, and its description is "Press and hold". Change the words with `holdLabel`.',
      "Holding Space or Enter fills it, as a finger or a mouse does. Moving focus away cancels the hold.",
      "With VoiceOver and TalkBack, double-tap and hold. For people who cannot hold, keep another way to do the same thing, such as a setting with an alert dialog, or keep the action easy to undo.",
      "A touch that turns into a scroll cancels the hold, and so does a pointer that slides off the button.",
      "With reduced motion, the fill still sweeps at a steady speed, because it shows the progress. Letting go fades it back, and the check does not pop.",
    ],
  },
  indicator: {
    demos: ["indicator", "indicator-tab-bar"],
    item: "indicator",
    lede: "A dot or a count on the corner of another element: unread messages on a tab or an icon button, or “online” on an avatar. It pops when the count changes.",
    notes: [
      "Wrap the element: `<Indicator count={3}><IconButton /></Indicator>`. Leave out `count` for a dot.",
      "A count over `max` (99) shows as 99+. A count of 0 hides the indicator, unless you pass `showZero`.",
      "Pass `round` for a round element, such as an `Avatar`, so the indicator sits on the edge of the circle and not off its corner.",
      "`placement` is `top-end` by default. Start and end follow the reading direction, so it moves to the other corner in right to left.",
      "Pick the color with `tone`: `destructive` for unread counts, `success` for “online”.",
      "The ring around it has the page color. On a card or a `TabBar`, set `--indicator-ring` to `var(--card)`.",
      "For a status in text, such as “New” next to a title, use a `Badge`.",
    ],
    api: [
      {
        name: "Indicator",
        description:
          "A `span` that wraps the element, with the dot or count on its corner.",
        props: [
          {
            name: "count",
            type: "number",
            description: "The number to show. Leave it out for a dot.",
          },
          {
            name: "max",
            type: "number",
            default: "99",
            description:
              "The highest count to show. A higher count shows as 99+.",
          },
          {
            name: "showZero",
            type: "boolean",
            default: "false",
            description: "Shows a count of 0.",
          },
          {
            name: "visible",
            type: "boolean",
            default: "true",
            description: "Hides the dot or count, and keeps the element.",
          },
          {
            name: "tone",
            type: '"primary" | "neutral" | "success" | "warning" | "info" | "destructive" | "xp" | "streak"',
            default: '"destructive"',
            description: "The color.",
          },
          {
            name: "placement",
            type: '"top-end" | "top-start" | "bottom-end" | "bottom-start"',
            default: '"top-end"',
            description: "The corner it sits on.",
          },
          {
            name: "round",
            type: "boolean",
            default: "false",
            description: "The element is round, such as an `Avatar`.",
          },
          {
            name: "label",
            type: "string | null",
            description:
              'What screen readers hear, such as "3 unread" or "Online". The default is "3 new" for a count and "New" for a dot. Pass `null` when the element\'s name already says it.',
          },
          {
            name: "asChild",
            type: "boolean",
            description:
              "Renders its one child instead, with its props and styles. Use it for another element in place of the `span`.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "The dot and the number are hidden from screen readers. They hear the `label` after the element instead, such as “3 new”.",
      'Screen readers do not read text after a button when it has focus. On a control, put the count in its name, such as `aria-label="Inbox, 3 unread"`, and pass `label={null}`.',
      "The icon of a `TabBarItem` is hidden from screen readers, so add the count to its `label` in a `sr-only` span, as in the tab bar example. Keep the visible label first, so voice control still finds it.",
      "With reduced motion, the count changes without the pop.",
    ],
  },
  "infinite-scroll": {
    demos: ["infinite-scroll", "infinite-scroll-pull"],
    item: "infinite-scroll",
    lede: "Loads the next page as people scroll near the end of a list. A spinner shows while it loads, a Load more button works for everyone, and a message shows at the end.",
    notes: [
      "Wrap the list in it. It puts a Load more button, or the end message, below the list.",
      "Set `loading` while a page loads and `hasMore` while there are more pages. It calls `onLoadMore` once when the end of the list comes within `rootMargin` of the box that scrolls, and not again until `loading` is `false`.",
      "It finds the box that scrolls on its own: the nearest `ScrollArea`, `PullToRefresh`, or other scrolling ancestor, or the window. Pass `root` to pick another one.",
      "If a page fails, set `loading` back to `false` and show the error, for example in an `Alert`. It does not ask again until people scroll back to the end or press Load more, so a failing request does not repeat forever.",
      "Use it with `PullToRefresh` for a feed: pull down for new items at the top, scroll down for older items at the end.",
      "Use `Pagination` instead when people need to come back to a place in the list, or to reach the footer of the page.",
    ],
    api: [
      {
        name: "InfiniteScroll",
        description:
          "Holds the list, the Load more button or the end message, and a live region. It renders a `div` and takes its props.",
        props: [
          {
            name: "hasMore",
            type: "boolean",
            description: "Whether there is more to load. Required.",
          },
          {
            name: "loading",
            type: "boolean",
            description:
              "Whether a page is loading. It marks the list busy and shows the spinner. Required.",
          },
          {
            name: "onLoadMore",
            type: "() => void",
            description: "Loads the next page. Required.",
          },
          {
            name: "root",
            type: "Element | RefObject<Element | null> | null",
            description:
              "The box that scrolls. Leave it out to use the nearest scrolling ancestor, or pass `null` for the window.",
          },
          {
            name: "rootMargin",
            type: "string",
            default: '"0px 0px 400px 0px"',
            description:
              "How far below the box the end of the list may be when the next page starts to load, as CSS margins.",
          },
          {
            name: "loadMoreLabel",
            type: "ReactNode",
            default: '"Load more"',
            description: "The text of the button.",
          },
          {
            name: "loadingLabel",
            type: "string",
            default: '"Loading more"',
            description:
              "The text of the button, and what screen readers announce, while a page loads.",
          },
          {
            name: "endMessage",
            type: "ReactNode",
            default: '"You have reached the end"',
            description:
              "What shows when there is no more. Pass `null` for nothing.",
          },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves to the Load more button after the list." },
      { keys: "Enter Space", action: "Loads the next page." },
    ],
    accessibility: [
      "Scrolling is a shortcut. The Load more button stays visible below the list, so keyboard, switch, and screen reader users load pages on purpose. It is also the way to load more where the browser has no IntersectionObserver.",
      'While a page loads, the box around the list has `aria-busy`, and a polite live region says "Loading more". Change the words with `loadingLabel`.',
      "The button stays in place while it loads, with `aria-disabled`, so it keeps focus. Tab from it reaches the new items' controls in order.",
      "With reduced motion, the spinner's dots fade instead of hopping.",
    ],
  },
  kbd: {
    anatomy: `<KbdGroup>
  <Kbd />
  <Kbd />
</KbdGroup>`,
    demos: ["kbd"],
    item: "kbd",
    lede: "A keyboard key, such as Esc, as a small raised key. Group keys for a shortcut, such as Ctrl K.",
    notes: [
      "Use it to show a shortcut next to an action, in a `MenuItem`, a `CommandPaletteItem`, or a tooltip. Push it to the end of a row with `ms-auto`.",
      "Write the key as it is printed on the keyboard: `Ctrl`, `Shift`, `Enter`, `K`. Macs use symbols, such as ⌘ for Command.",
      "Give a symbol a hidden name, as in the example, so screen readers say Command and not the symbol's name.",
      "Hide shortcuts on touch screens, which have no keys, with `pointer-coarse:hidden`.",
      "It does not press. To make a key that people press, use `Button`.",
    ],
    api: [
      {
        name: "Kbd",
        description: "One key. It renders a `kbd` and takes its props.",
        props: [],
      },
      {
        name: "KbdGroup",
        description:
          "Keys pressed together. It renders a `kbd` around the keys, as HTML marks a shortcut.",
        props: [],
      },
    ],
    keyboard: [],
    accessibility: [
      "It renders `kbd`, the HTML element for keyboard input. A group nests the keys in one more `kbd`.",
      "Screen readers read the key's text. Add a hidden name to a symbol, such as ⌘ or ↑.",
    ],
  },
  leaderboard: {
    anatomy: `<Leaderboard>
  <LeaderboardItem />
  <LeaderboardZone />
  <LeaderboardItem />
</Leaderboard>`,
    demos: ["leaderboard"],
    item: "leaderboard",
    lede: "The gamified table: people ranked by XP in chunky rows. The top three get medals, and the current person's row stands out.",
    notes: [
      'Give the leaderboard a name with `aria-label`, such as "Ruby league".',
      'Pass `current` to the row of the person who is looking. Name it "You", or show their own name.',
      'Put a `LeaderboardZone` under the people who move up, and one above the people who move down. Say the rule in its label, such as "Top 3 move up".',
      "When XP changes, the number counts to it, like a `NumberTicker`.",
      'It is a `List`, so it takes `variant="separate"` for a stack of tiles.',
    ],
    api: [
      {
        name: "Leaderboard",
        description:
          "The list. It renders an `ol`, because the order means something. It takes the `List` props.",
        props: [
          {
            name: "variant",
            type: '"grouped" | "separate"',
            default: '"grouped"',
            description:
              "`grouped` puts the rows in one card. `separate` makes each row its own tile.",
          },
        ],
      },
      {
        name: "LeaderboardItem",
        description:
          "One row: the rank, the avatar, the name, and the XP. It renders an `li`.",
        props: [
          {
            name: "rank",
            type: "number",
            description:
              "Required. The person's place, from 1. The top three get a medal.",
          },
          {
            name: "name",
            type: "string",
            description:
              "Required. The person's name. It also picks the avatar's color.",
          },
          {
            name: "xp",
            type: "number",
            description:
              "Required. Their XP. When it changes, the number counts to it.",
          },
          {
            name: "src",
            type: "string",
            description:
              "The avatar picture. Without it, the avatar shows initials.",
          },
          {
            name: "current",
            type: "boolean",
            default: "false",
            description:
              "Marks the person who is looking. The row gets a grape tint and `aria-current`.",
          },
          {
            name: "description",
            type: "ReactNode",
            description:
              'A second line under the name, such as "12 day streak".',
          },
          {
            name: "unit",
            type: "string",
            default: '"XP"',
            description:
              "The word after the number. By default it comes from `LocaleProvider`.",
          },
        ],
      },
      {
        name: "LeaderboardZone",
        description: "A labeled divider between rows. It renders a plain `li`.",
        props: [
          {
            name: "tone",
            type: '"promotion" | "demotion"',
            description:
              "Required. `promotion` is green with an up arrow. `demotion` is red with a down arrow.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "It is an ordered list with a name. Screen readers read each row as the rank, the name, and the XP. They skip the avatar, because the name is already there.",
      'The current person\'s row has `aria-current="true"`. Its tint is not the only sign: name the row "You", or add a description.',
      "Each zone is a plain list item, because an ordered list may only own list items. Screen readers read its label in place, between the rows it divides. Each row says its rank, so the extra items do not change the ranks people hear.",
      "With reduced motion, a new XP value appears without counting.",
    ],
  },
  "input-group": {
    anatomy: `<InputGroup>
  <InputGroupAddon />
  <InputGroupInput />
  <InputGroupAddon>
    <InputGroupButton />
  </InputGroupAddon>
</InputGroup>`,
    demos: ["input-group", "password-input", "search-input"],
    item: "input-group",
    lede: "An input with an icon, text, or a button at the start or the end. It ships with a password input and a search input.",
    notes: [
      "Put `InputGroupAddon`s before or after the `InputGroupInput`. Their place sets their side, and it mirrors right to left.",
      "Wrap it in a `Field` with a `FieldLabel`, as you would an `Input`. The label names the input inside.",
      'In an addon, use `InputGroupButton` for a short word, or an `IconButton` with `size="sm"` and an `aria-label` for an icon.',
      '`PasswordInput` has a "Show" button that shows the password as text. Focus and the caret stay put, so people can keep typing.',
      "`SearchInput` has a search icon and a clear button that shows while there is text. Escape clears the text too. Give it an `aria-label` when it has no `FieldLabel`.",
      "For an input that picks from a list, use `Combobox`.",
    ],
    baseUi: "input",
    api: [
      {
        name: "InputGroup",
        description:
          "The soft well around the input and its addons. A click on an icon or text in it focuses the input.",
        props: [],
      },
      {
        name: "InputGroupInput",
        baseUi: "Input",
        description:
          "The input inside the well. It takes every prop of `Input`.",
        props: [],
      },
      {
        name: "InputGroupAddon",
        description:
          "An icon, text, or a button at the start or the end. A button at the edge moves closer to the edge of the well.",
        props: [],
      },
      {
        name: "InputGroupButton",
        description: "A small chunky `Button` that fits in the well.",
        props: [
          {
            name: "size",
            type: '"sm" | "icon"',
            default: '"sm"',
            description:
              "`sm` holds a short word. `icon` holds only an icon and needs an `aria-label`.",
          },
          {
            name: "variant",
            type: "ButtonVariant",
            default: '"soft"',
            description: "The color, as on `Button`.",
          },
        ],
      },
      {
        name: "PasswordInput",
        description:
          'A password input with a "Show" button. `className` goes on the well. Every other prop goes on the input.',
        props: [
          {
            name: "showLabel",
            type: "string",
            default: '"Show"',
            description: "The button text while the password is hidden.",
          },
          {
            name: "hideLabel",
            type: "string",
            default: '"Hide"',
            description: "The button text while the password shows.",
          },
          {
            name: "showAriaLabel",
            type: "string",
            default: '"Show password"',
            description:
              "The name of the button for screen readers while the password is hidden. Start it with the button text.",
          },
          {
            name: "hideAriaLabel",
            type: "string",
            default: '"Hide password"',
            description:
              "The name of the button for screen readers while the password shows. Start it with the button text.",
          },
          {
            name: "shownMessage",
            type: "string",
            default: '"Your password is visible"',
            description: "What screen readers hear after the password shows.",
          },
          {
            name: "hiddenMessage",
            type: "string",
            default: '"Your password is hidden"',
            description:
              "What screen readers hear after the password hides again.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Disables the input and the button.",
          },
        ],
      },
      {
        name: "SearchInput",
        description:
          "A search input with a search icon and a clear button. `className` goes on the well. Every other prop goes on the input.",
        props: [
          {
            name: "value",
            type: "string",
            description: "The text, when you control it.",
          },
          {
            name: "onValueChange",
            type: "(value: string, details) => void",
            description:
              "Called when the text changes, including when it is cleared.",
          },
          {
            name: "clearLabel",
            type: "string",
            default: '"Clear search"',
            description: "The name of the clear button, for screen readers.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Escape",
        action:
          "In `SearchInput`, clears the text. When it is already empty, Escape goes on to close a dialog around it.",
      },
      {
        keys: "Space Enter",
        action: 'Presses the button in focus, such as "Show".',
      },
      { keys: "Tab", action: "Moves focus from the input to its buttons." },
    ],
    accessibility: [
      "The input takes its name from the `FieldLabel`. Icons and text in addons are decoration, so give the input a label that says what to type.",
      'The button\'s name changes with its text, from "Show password" to "Hide password", so the visible word is always part of the name. A status message says whether the password is visible. This follows the GOV.UK password input.',
      '`SearchInput` is a native `type="search"` input, so it has the `searchbox` role, and phones show a search key.',
      "The clear button returns focus to the input, so keyboard users do not lose their place.",
    ],
  },
  link: {
    demos: ["link"],
    item: "link",
    lede: "A link inside text, such as “Forgot password?”. It is always underlined, and the underline gets thicker on hover.",
    notes: [
      'Pass `asChild` with `<NextLink href="/learn">` inside, or your router\'s link, to keep client-side navigation.',
      "Pass `external` for a link to another site. It opens a new tab, adds an arrow, and tells screen readers.",
      "Use it for links in text. For a link that looks like a button, style your link with `buttonStyles()`.",
      "`Prose` gives links in Markdown the same look. For an `a` that you cannot swap, use `linkStyles()`.",
      "Write link text that makes sense alone: “Read how streaks work”, not “Click here”.",
    ],
    api: [
      {
        name: "Link",
        description: "It renders an `a` and takes its props.",
        props: [
          {
            name: "tone",
            type: '"primary" | "neutral" | "success" | "warning" | "info" | "destructive"',
            default: '"primary"',
            description: "The color of the text and the underline.",
          },
          {
            name: "external",
            type: "boolean",
            default: "false",
            description:
              'Opens a new tab with `target="_blank"` and `rel="noopener noreferrer"`, and adds an arrow.',
          },
          {
            name: "visited",
            type: "boolean",
            default: "false",
            description:
              "Shows links that people already opened in another color, for long lists of links.",
          },
          {
            name: "newTabLabel",
            type: "string",
            description:
              'What screen readers hear after an external link. The default is "(opens in a new tab)".',
          },
          {
            name: "asChild",
            type: "boolean",
            description:
              "Renders its one child instead, with its props and styles. Use it for your router's link in place of the `a`.",
          },
        ],
      },
      {
        name: "linkStyles",
        description:
          "A function that returns the classes of a link, for an `a` that you cannot swap for `Link`.",
        props: [
          {
            name: "tone",
            type: '"primary" | "neutral" | "success" | "warning" | "info" | "destructive"',
            default: '"primary"',
            description: "The color.",
          },
          {
            name: "visited",
            type: "boolean",
            default: "false",
            description: "Colors visited links.",
          },
        ],
      },
    ],
    keyboard: [{ action: "Opens the link.", keys: "Enter" }],
    accessibility: [
      "It is always underlined, so people who do not see color can still find it.",
      "An external link says “(opens in a new tab)” after its text, in the language of the `LocaleProvider`.",
      "The focus ring shows at once. A link in a line of text may be smaller than 44px, as WCAG allows for links in text.",
    ],
  },
  list: {
    anatomy: `<List>
  <ListItem>
    <ListItemButton>
      <ListItemStart />
      <ListItemContent>
        <ListItemTitle />
        <ListItemDescription />
      </ListItemContent>
      <ListItemEnd />
    </ListItemButton>
  </ListItem>
</List>`,
    demos: ["list", "list-separate"],
    item: "list",
    lede: "Chunky rows for an inbox, a list of lessons, or settings. Rows that people press tint, and each tile in a list of tiles shrinks a little when pressed.",
    notes: [
      'Use `variant="grouped"` (the default) for rows that belong together, such as messages or settings. Use `variant="separate"` for a short list of big things, such as lessons.',
      "Put `ListItemButton` in a row that runs an action, and `ListItemLink` in a row that goes to another page. Leave both out for a row that only shows something, or that holds its own control, such as a `Switch`.",
      "Put an `Avatar` or an icon in `ListItemStart`, and a `Badge`, a time, or a chevron in `ListItemEnd`. Flip a chevron with `rtl:-scale-x-100`.",
      "A row is at least 64px tall, so it is easy to hit on a phone.",
      "To show actions when people swipe a row, use `SwipeItem` in place of `ListItem`. See Swipe actions.",
    ],
    baseUi: "button",
    api: [
      {
        name: "List",
        description:
          "The list. It renders a `ul`, and keeps one swipe row open at a time.",
        props: [
          {
            name: "asChild",
            type: "boolean",
            description:
              "Renders its one child instead, with its props and styles. Use it for another element. Pass `<ol />` for a list whose order means something, as `Leaderboard` does.",
          },
          {
            name: "variant",
            type: '"grouped" | "separate"',
            default: '"grouped"',
            description:
              "`grouped` puts the rows in one card, divided by lines. `separate` makes each row its own chunky tile.",
          },
        ],
      },
      {
        name: "ListItem",
        description:
          "One row. It renders an `li`. Without a `ListItemButton` or `ListItemLink`, it lays out its parts as a plain row.",
        props: [],
      },
      {
        name: "ListItemButton",
        baseUi: "Button",
        description:
          "Makes the whole row a button. In a `grouped` list it tints. In a `separate` list it is a chunky tile that shrinks a little when pressed.",
        props: [
          {
            name: "onClick",
            type: "(event) => void",
            description: "Runs the action.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "ListItemLink",
        description:
          "Makes the whole row a link, with the same press as `ListItemButton`. It renders an `a`.",
        props: [
          {
            name: "href",
            type: "string",
            description: "Where the row goes.",
          },
          {
            name: "asChild",
            type: "boolean",
            description:
              'Renders its one child instead, with its props and styles. Use it for your router\'s link instead of an `a`, for example `<Link to="/lessons/food">`.',
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none.",
          },
        ],
      },
      {
        name: "ListItemStart",
        description:
          "Something at the start of the row, such as an `Avatar` or an icon. It renders a `div`.",
        props: [],
      },
      {
        name: "ListItemContent",
        description:
          "Holds the title and the description, and takes the space left in the row. It renders a `div`.",
        props: [],
      },
      {
        name: "ListItemTitle",
        description:
          "The main line. It renders a `p` and cuts long text with an ellipsis.",
        props: [],
      },
      {
        name: "ListItemDescription",
        description:
          "A muted second line, up to two lines long. It renders a `p`.",
        props: [],
      },
      {
        name: "ListItemEnd",
        description:
          "Something at the end of the row, such as a `Badge`, a time, or a chevron. It renders a `div`.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Tab Shift+Tab",
        action: "Moves to the next or previous row that people press.",
      },
      {
        keys: "Enter Space",
        action: "Presses the row button. Enter follows a row link.",
      },
    ],
    accessibility: [
      "The list is a `ul` of `li` elements, so screen readers say how many rows there are. Give it an `aria-label` when the heading above it does not name it.",
      "`ListItemButton` is a `button` and `ListItemLink` is an `a`. Their name is the text of the row, so keep the title first.",
      "A control inside a plain row, such as a `Switch`, needs its own name. Point its `aria-labelledby` at the row's `ListItemTitle`.",
      "Do not put a button inside a `ListItemButton`. A button cannot hold another control.",
    ],
  },
  mascot: {
    demos: ["mascot"],
    item: "mascot",
    lede: "Bloop, a friendly blob. Use Bloop to cheer people on, to fill empty states, or to say sorry.",
    notes: [
      "Pick a `mood`: happy, cheer, wow, sad, or sleepy.",
      "Pass `label` when Bloop means something. Leave it out when Bloop is decoration.",
      "`animated` makes Bloop float and blink. It stops with reduced motion.",
    ],
    api: [
      {
        name: "Mascot",
        description: "It renders an `svg` and takes its props.",
        props: [
          {
            name: "mood",
            type: '"happy" | "cheer" | "wow" | "sad" | "sleepy"',
            default: '"happy"',
            description: "The face Bloop makes.",
          },
          {
            name: "color",
            type: '"grape" | "bubblegum" | "tangerine" | "lemon" | "mint" | "sky"',
            default: '"grape"',
            description: "The candy color of Bloop's body.",
          },
          {
            name: "animated",
            type: "boolean",
            default: "false",
            description: "Makes Bloop float and blink.",
          },
          {
            name: "label",
            type: "string",
            description:
              "Describes Bloop for screen readers. Leave it out when Bloop is decoration.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "With `label`, Bloop has the `img` role and the label as its name.",
      "Without `label`, Bloop is hidden from screen readers.",
      "With reduced motion, Bloop does not float or blink.",
    ],
  },
  menu: {
    anatomy: `<Menu>
  <MenuTrigger />
  <MenuContent>
    <MenuGroup>
      <MenuGroupLabel />
      <MenuItem />
    </MenuGroup>
    <MenuSeparator />
    <MenuItem />
  </MenuContent>
</Menu>`,
    demos: ["menu", "menu-sheet", "menu-action-sheet"],
    item: "menu",
    lede: "A list of actions behind a button. It drops down on a desktop and slides up as a bottom sheet on a phone, from the same code.",
    notes: [
      "Use it for the extra actions of a screen or a card, such as Share and Report. Keep the main action on the screen as a `Button`.",
      "On a phone (a screen narrower than 640px, or a touch screen shorter than 500px) the menu is a sheet with taller items, and people swipe it down to close it. Pass `sheet` or `sheet={false}` to choose the look yourself.",
      "For an action sheet, pass `sheet`. The menu then slides up from the bottom on every screen, as in the third example. Use it for a few actions on one thing, such as a photo.",
      "Picking an item closes the menu. Pass `closeOnClick={false}` to keep it open.",
      'Mark an item that removes or ends something with `variant="destructive"`, and put it last, after a `MenuSeparator`.',
      "Group related items in a `MenuGroup` with a `MenuGroupLabel`.",
      "To open a dialog from an item, control the dialog with `open`, and open it from the item's `onClick`.",
    ],
    baseUi: "menu",
    api: [
      {
        name: "Menu",
        baseUi: "Menu.Root",
        description:
          "Holds the state of the menu, and picks the dropdown or the sheet. It renders nothing.",
        props: [
          {
            name: "sheet",
            type: "boolean",
            description:
              "Shows the menu as a bottom sheet (`true`) or a dropdown (`false`). By default it is a sheet on phones and a dropdown elsewhere.",
          },
          {
            name: "open",
            type: "boolean",
            description: "Whether the menu is open, when you control it.",
          },
          {
            name: "defaultOpen",
            type: "boolean",
            default: "false",
            description:
              "Whether the menu starts open, when it controls itself.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean) => void",
            description: "Called when the menu opens or closes.",
          },
        ],
      },
      {
        name: "MenuTrigger",
        baseUi: "Menu.Trigger",
        description:
          "The button that opens the menu. Pass `asChild` with an `IconButton` or a `Button` inside to make it a Bloopy button. In a sheet, its name is the name of the sheet.",
        props: [],
      },
      {
        name: "MenuContent",
        baseUi: "Menu.Popup",
        description:
          "The list. On a desktop, a raised card that grows open from the trigger. On a phone, a bottom sheet with a grab handle.",
        props: [
          {
            name: "side",
            type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
            default: '"bottom"',
            description:
              "The side of the trigger that the dropdown shows on. A sheet ignores it.",
          },
          {
            name: "align",
            type: '"start" | "center" | "end"',
            default: '"start"',
            description:
              "How the dropdown lines up with the trigger. Use `end` for a trigger at the end of a row. A sheet ignores it.",
          },
          {
            name: "sideOffset",
            type: "number",
            default: "10",
            description:
              "The gap between the trigger and the dropdown, in pixels.",
          },
        ],
      },
      {
        name: "MenuItem",
        baseUi: "Menu.Item",
        description:
          "One action: a big row that tints when highlighted. Put an icon before the text if you like.",
        props: [
          {
            name: "variant",
            type: '"default" | "destructive"',
            default: '"default"',
            description:
              "`destructive` colors an item that removes or ends something.",
          },
          {
            name: "onClick",
            type: "(event) => void",
            description: "Runs the action.",
          },
          {
            name: "closeOnClick",
            type: "boolean",
            default: "true",
            description: "Closes the menu when the item is picked.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims the item, so people cannot pick it.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "MenuSeparator",
        baseUi: "Separator",
        description: "A line between groups of items.",
        props: [],
      },
      {
        name: "MenuGroup",
        baseUi: "Menu.Group",
        description: "Groups related items under a `MenuGroupLabel`.",
        props: [],
      },
      {
        name: "MenuGroupLabel",
        baseUi: "Menu.GroupLabel",
        description:
          "A small muted heading over a group. Screen readers read it as the name of the group.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Enter Space ArrowDown",
        action: "On the trigger, opens the menu and moves to the first item.",
      },
      {
        keys: "ArrowDown ArrowUp",
        action: "In the dropdown, moves to the next or previous item.",
      },
      {
        keys: "Home End",
        action: "In the dropdown, moves to the first or last item.",
      },
      { keys: "Enter Space", action: "Picks the item and closes the menu." },
      {
        keys: "A–Z",
        action:
          "In the dropdown, jumps to the next item that starts with the typed letters.",
      },
      {
        keys: "Tab Shift+Tab",
        action:
          "In the sheet, moves between the items. Focus stays in the sheet while it is open.",
      },
      {
        keys: "Esc",
        action: "Closes the menu. Focus goes back to the trigger.",
      },
    ],
    accessibility: [
      "The dropdown has the `menu` role, and each item the `menuitem` role. The trigger has `aria-haspopup` and `aria-expanded`.",
      "The sheet has the `dialog` role, and each item is a button, as in a native action sheet. The trigger's name is the sheet's name. A hidden Close button lets screen reader users on touch screens leave without picking.",
      'Give an icon trigger an `aria-label`, such as "Lesson options". It names the menu too.',
      "A group's label names the group for screen readers.",
      "With reduced motion, the dropdown and the sheet fade in place.",
    ],
  },
  menubar: {
    anatomy: `<Menubar>
  <MenubarMenu>
    <MenubarTrigger />
    <MenubarContent>
      <MenuItem />
      <MenuSeparator />
      <MenuItem />
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
    demos: ["menubar"],
    item: "menubar",
    lede: "A bar of menus at the top of a desktop app, such as File, Edit, and View. Each menu looks like `Menu`, and the arrow keys move along the bar.",
    notes: [
      "Use it in a desktop app with many commands, such as an editor. For a few actions, use one `Menu` behind a button.",
      "Fill each `MenubarContent` with the `Menu` parts: `MenuItem`, `MenuSeparator`, `MenuGroup`, and `MenuGroupLabel`.",
      "Show a command's shortcut at the end of its item with a `KbdGroup` and `ms-auto`.",
      "Its menus always drop down, also on phones, because the bar keeps them in a row. On a phone, prefer a `Menu`, which becomes a sheet.",
      "Once one menu is open, moving the pointer to the next trigger opens that menu.",
    ],
    baseUi: "menubar",
    api: [
      {
        name: "Menubar",
        baseUi: "Menubar",
        description: "The bar: a raised card that holds the menus in a row.",
        props: [
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "Lays the menus out in a row or a column.",
          },
          {
            name: "loopFocus",
            type: "boolean",
            default: "true",
            description: "Moves focus from the last menu back to the first.",
          },
        ],
      },
      {
        name: "MenubarMenu",
        baseUi: "Menu.Root",
        description:
          "One menu in the bar. It takes the props of `Menu`, except `sheet`.",
        props: [],
      },
      {
        name: "MenubarTrigger",
        baseUi: "Menu.Trigger",
        description:
          'The name of a menu, such as "File". It tints on hover and while its menu is open.',
        props: [
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "MenubarContent",
        baseUi: "Menu.Popup",
        description:
          "The list under a trigger. It is `MenuContent`, and takes its `side`, `align`, and `sideOffset`.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "ArrowRight ArrowLeft",
        action:
          "Moves to the next or previous menu. With a menu open, opens the next one instead.",
      },
      {
        keys: "Enter Space ArrowDown",
        action: "Opens the menu and moves to its first item.",
      },
      {
        keys: "ArrowDown ArrowUp",
        action: "In a menu, moves to the next or previous item.",
      },
      { keys: "Enter Space", action: "Picks the item and closes the menu." },
      {
        keys: "Esc",
        action: "Closes the menu. Focus goes back to its trigger.",
      },
    ],
    accessibility: [
      "The bar has the `menubar` role, and each trigger the `menuitem` role, with `aria-haspopup` and `aria-expanded`.",
      "Only one trigger is in the tab order. The arrow keys move between them, as in a desktop app.",
      "Arrow keys follow the reading direction in right to left, inside a `DirectionProvider`.",
      "With reduced motion, the menus appear without the pop.",
    ],
  },
  "native-select": {
    anatomy: `<NativeSelect>
  <NativeSelectOption />
  <NativeSelectOptGroup>
    <NativeSelectOption />
  </NativeSelectOptGroup>
</NativeSelect>`,
    demos: ["native-select", "native-select-form"],
    item: "native-select",
    lede: "The browser's own select, in the soft well of the `Select` trigger, with a chunky chevron. Phones open their own picker: a wheel on iOS and a sheet on Android.",
    notes: [
      "Use it on phones when the platform picker is better than a dropdown, such as a long list of time zones, or a value people scroll to with their thumb. Use it in forms that must work before JavaScript loads.",
      "Use `Select` when you want the Bloopy list, with big options and check marks. Use `Combobox` when people would rather type to find an option.",
      'Start with an option that has `value=""` and `disabled`, such as “Pick a time zone”. It shows in the gray placeholder color, and `required` then makes people pick a real option.',
      "Group options under headings with `NativeSelectOptGroup` and its `label`.",
      "Put it in a `Field` with a `name`. It takes the field's label, and shows `FieldError` when the browser's validation fails, as `Input` does.",
      "The popup list is drawn by the browser, so it does not take the Bloopy style. It follows light and dark mode.",
      "It picks one option. For several, use a `CheckboxGroup` or a `Combobox` with `multiple`.",
    ],
    api: [
      {
        name: "NativeSelect",
        description:
          "A `select` element. Inside a `Field`, it is a `Field.Control`. Other props go on the `select`.",
        baseUi: "Field.Control",
        props: [
          {
            name: "value",
            type: "string",
            description: "The chosen option, when you control it.",
          },
          {
            name: "defaultValue",
            type: "string",
            description:
              "The option chosen at first, when the select keeps its own state.",
          },
          {
            name: "onChange",
            type: "(event) => void",
            description: "Called when people pick an option.",
          },
          {
            name: "required",
            type: "boolean",
            default: "false",
            description:
              "Makes people pick an option with a value before the form submits.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the select and stops it from opening.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a pop when the value changes. Needs a `FeedbackProvider`.",
          },
          {
            name: "className",
            type: "string",
            description:
              "Classes for the wrapper around the select and its chevron.",
          },
          {
            name: "selectClassName",
            type: "string",
            description: "Classes for the `select` element itself.",
          },
        ],
      },
      {
        name: "NativeSelectOption",
        description: "An `option` element.",
        props: [
          {
            name: "value",
            type: "string",
            description: "The value the form gets when this option is chosen.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Stops people from picking the option.",
          },
        ],
      },
      {
        name: "NativeSelectOptGroup",
        description: "An `optgroup` element.",
        props: [
          {
            name: "label",
            type: "string",
            description: "The heading of the group.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Space Enter ArrowDown",
        action:
          "Opens the browser's list. On macOS, Space and the arrow keys open it.",
      },
      {
        keys: "ArrowUp ArrowDown",
        action:
          "Moves through the options. On Windows and Linux, this changes the value without opening the list.",
      },
      {
        keys: "A-Z",
        action: "Jumps to the next option that starts with the typed letter.",
      },
      { keys: "Escape", action: "Closes the list without a change." },
    ],
    accessibility: [
      "It is a real `select`, so every screen reader, keyboard, and switch device knows it. Phones read it with their own picker.",
      "Name it with `FieldLabel`, or with `aria-label` outside a `Field`.",
      "In a `Field`, it gets `aria-invalid` and is tied to `FieldError` and `FieldDescription`.",
      "The chevron is decoration, hidden from screen readers. The text is 16 pixels, so iOS does not zoom in.",
    ],
  },
  "navigation-menu": {
    anatomy: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger />
      <NavigationMenuContent>
        <NavigationMenuLink />
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink />
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
    demos: ["navigation-menu"],
    item: "navigation-menu",
    lede: "The links of a site header, such as Courses and Pricing. A trigger opens a panel of links that grows open below it, and the panel glides and resizes as people move to the next trigger.",
    notes: [
      "Use it in the header of a website or a desktop app. On a phone, show the same links in a `Sidebar` or a `Sheet` behind a menu button, and hide the navigation menu.",
      "In a panel, give each `NavigationMenuLink` a title in a `span` and a short description in a second `span`. Lay several out in a grid, as in the example.",
      'For a page with no panel, such as Pricing, put a `NavigationMenuLink` with `variant="trigger"` in its own item. It looks like a trigger.',
      "Pass `active` to the link of the current page.",
      'Pass `asChild` with `<Link to="...">` inside to `NavigationMenuLink` to use your router\'s link.',
      "A panel opens on hover and on press. Picking a link does not close it unless you pass `closeOnClick`.",
    ],
    baseUi: "navigation-menu",
    api: [
      {
        name: "NavigationMenu",
        baseUi: "NavigationMenu.Root",
        description:
          "The menu. It renders a `nav`, and the floating panel that shows the open item's content. Give it an `aria-label`.",
        props: [
          {
            name: "align",
            type: '"start" | "center" | "end"',
            default: '"start"',
            description: "How the panel lines up with its trigger.",
          },
          {
            name: "sideOffset",
            type: "number",
            default: "10",
            description:
              "The gap between the trigger and the panel, in pixels.",
          },
          {
            name: "value",
            type: "string | null",
            description: "The open item, when you control it.",
          },
          {
            name: "delay",
            type: "number",
            default: "50",
            description:
              "How long the pointer rests on a trigger before its panel opens, in milliseconds.",
          },
        ],
      },
      {
        name: "NavigationMenuList",
        baseUi: "NavigationMenu.List",
        description: "The row of items. It renders a `ul`.",
        props: [],
      },
      {
        name: "NavigationMenuItem",
        baseUi: "NavigationMenu.Item",
        description:
          "One item: a trigger with its content, or a single link. It renders an `li`.",
        props: [],
      },
      {
        name: "NavigationMenuTrigger",
        baseUi: "NavigationMenu.Trigger",
        description:
          "Opens the panel of its item. It shrinks a little when pressed, is tinted while open, and its chevron flips.",
        props: [
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "NavigationMenuContent",
        baseUi: "NavigationMenu.Content",
        description:
          "The links of an item. They show in the panel. It is as wide as the screen on a phone, and fits its links on a desktop.",
        props: [],
      },
      {
        name: "NavigationMenuLink",
        baseUi: "NavigationMenu.Link",
        description:
          "A link to a page. A row in a panel tints on hover. A link in the bar shrinks a little when pressed.",
        props: [
          {
            name: "variant",
            type: '"default" | "trigger"',
            default: '"default"',
            description:
              "`default` is a row in a panel, with a title and a description. `trigger` is a link in the row itself, and looks like a trigger.",
          },
          {
            name: "active",
            type: "boolean",
            default: "false",
            description: "Marks the current page. It is tinted.",
          },
          {
            name: "closeOnClick",
            type: "boolean",
            default: "false",
            description: "Closes the panel when the link is picked.",
          },
          {
            name: "asChild",
            type: "boolean",
            description:
              'Renders its one child instead, with its props and styles. Use it for your router\'s link, such as `<Link to="/pricing" />`.',
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none. Needs a `FeedbackProvider`.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Enter Space",
        action: "On a trigger, opens or closes its panel.",
      },
      {
        keys: "ArrowRight ArrowLeft",
        action:
          "Moves to the next or previous trigger or link in the row, and between the links in an open panel.",
      },
      {
        keys: "Tab Shift+Tab",
        action:
          "From an open trigger, moves into its panel and through its links.",
      },
      {
        keys: "Esc",
        action: "Closes the panel. Focus goes back to its trigger.",
      },
    ],
    accessibility: [
      'The menu is a `nav`. Name it with `aria-label`, such as "Site", so screen reader users can tell it from other navigation.',
      "Each trigger is a button with `aria-expanded`.",
      'The link of the current page has `aria-current="page"` when you pass `active`.',
      "With reduced motion, the panel fades in place and changes size at once.",
    ],
  },
  meter: {
    demos: ["meter"],
    item: "meter",
    lede: "A thick, round bar for an amount in a known range, such as storage used or minutes practiced today.",
    notes: [
      "Use `Meter` for an amount that can go up and down, such as storage, a battery, or a daily limit. Use `Progress` for how far people are through a task, such as a lesson or a download.",
      "Screen readers read a meter as a measurement and a progress bar as a task that finishes, so pick the one that fits, even though they look alike.",
      "Pass `label` for a visible label, or `aria-label` when there is none.",
      'Pass a function to `showValue` to word the value yourself, such as "3.2 of 5 GB".',
      "Pick a `tone` that matches the amount. Use `warning` or `destructive` when it runs out.",
    ],
    baseUi: "meter",
    api: [
      {
        name: "Meter",
        baseUi: "Meter.Root",
        props: [
          {
            name: "value",
            type: "number",
            description: "Required. The current amount.",
          },
          {
            name: "min",
            type: "number",
            default: "0",
            description: "The amount of an empty bar.",
          },
          {
            name: "max",
            type: "number",
            default: "100",
            description: "The amount of a full bar.",
          },
          {
            name: "tone",
            type: '"primary" | "success" | "warning" | "info" | "destructive" | "xp" | "streak"',
            default: '"primary"',
            description: "The color of the fill.",
          },
          {
            name: "label",
            type: "ReactNode",
            description:
              "A visible label above the bar. Without it, pass `aria-label`.",
          },
          {
            name: "showValue",
            type: "boolean | ((formattedValue: string, value: number) => ReactNode)",
            default: "false",
            description:
              "Shows the value next to the label, as a percent or in your own words.",
          },
          {
            name: "format",
            type: "Intl.NumberFormatOptions",
            description: "How to format the value, such as a unit.",
          },
          {
            name: "getAriaValueText",
            type: "(formattedValue: string, value: number) => string",
            description:
              'The value as screen readers read it, such as "3.2 of 5 gigabytes".',
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "Has the `meter` role, with its value, minimum, and maximum.",
      "Give it a name: pass `label` for a visible label, or pass `aria-label`.",
      "Pass `getAriaValueText` when the percent is not what people need to hear.",
      "With reduced motion, the fill moves at once.",
    ],
  },
  "number-stepper": {
    demos: ["number-stepper"],
    item: "number-stepper",
    lede: "A number with big round minus and plus buttons. Each button shrinks a little when you press it, and each step ticks when feedback is on.",
    notes: [
      "Use it for small counts that people change one step at a time, such as lessons a day. For a wide range, use a slider.",
      "Pass `min` and `max`. The button at each end turns gray when the value gets there.",
      "Press and hold a button to keep stepping.",
      "Put it in a `Field` with a `FieldLabel`, or pass `aria-label`.",
    ],
    baseUi: "number-field",
    api: [
      {
        name: "NumberStepper",
        baseUi: "NumberField.Root",
        props: [
          {
            name: "value",
            type: "number | null",
            description: "The number, when you control it.",
          },
          {
            name: "defaultValue",
            type: "number",
            description:
              "The number at first, when the stepper keeps its own state.",
          },
          {
            name: "onValueChange",
            type: "(value: number | null, details) => void",
            description:
              'Called when the number changes. `details.reason` says how, for example `"increment-press"` or `"keyboard"`.',
          },
          {
            name: "min",
            type: "number",
            description: "The lowest number. The minus button turns gray here.",
          },
          {
            name: "max",
            type: "number",
            description: "The highest number. The plus button turns gray here.",
          },
          {
            name: "step",
            type: "number",
            default: "1",
            description: "How much each press or arrow key changes the number.",
          },
          {
            name: "aria-label",
            type: "string",
            description:
              "Names the number when there is no visible label. Inside a `Field`, use `FieldLabel` instead.",
          },
          {
            name: "decrementLabel",
            type: "string",
            default: '"Decrease"',
            description: "The accessible name of the minus button.",
          },
          {
            name: "incrementLabel",
            type: "string",
            default: '"Increase"',
            description: "The accessible name of the plus button.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a tick at each step. Typing a number plays nothing. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the stepper and stops changes.",
          },
        ],
      },
    ],
    keyboard: [
      { keys: "ArrowUp ArrowDown", action: "Adds or takes away one step." },
      {
        keys: "Shift+ArrowUp Shift+ArrowDown",
        action: "Adds or takes away a large step (10 by default).",
      },
      {
        keys: "Home End",
        action: "Goes to `min` or `max`, when they are set.",
      },
      {
        keys: "Tab",
        action:
          "Moves focus to the number. The minus and plus buttons are not in the tab order, because the arrow keys do the same thing.",
      },
    ],
    accessibility: [
      "The number is a text box that screen readers announce as a number field.",
      'The buttons are named "Decrease" and "Increase". Change the names with `decrementLabel` and `incrementLabel`.',
      "At `min` or `max`, the button at that end is disabled.",
    ],
  },
  "number-ticker": {
    demos: ["number-ticker"],
    item: "number-ticker",
    lede: "A number that counts up to its value, then bumps. Use it for XP, coins, gems, and streaks.",
    notes: [
      "It counts when `value` changes. Pass `from={0}` to count up when it first appears, such as on a lesson-complete screen.",
      "It formats with `Intl.NumberFormat`. Pass `locale` and `format` for other languages, currencies, or percentages.",
      "With feedback on, it ticks while it counts. It ticks only when `value` changes, never when it first appears. Pass `cue={false}` to turn it off.",
      'Put a label next to it, visible or `sr-only`, such as "XP" or "gems". A number alone does not say what it counts.',
      "With reduced motion, it jumps straight to the value.",
    ],
    api: [
      {
        name: "NumberTicker",
        description: "A `span`. It takes every `span` prop except `children`.",
        props: [
          {
            name: "value",
            type: "number",
            description:
              "The number to show. When it changes, the ticker counts to it.",
          },
          {
            name: "from",
            type: "number",
            default: "value",
            description:
              "The number to count from when the ticker first appears.",
          },
          {
            name: "duration",
            type: "number",
            default: "900",
            description: "How long one count takes, in milliseconds.",
          },
          {
            name: "locale",
            type: "string",
            description:
              "The locale for `Intl.NumberFormat`. The default is the `locale` of `LocaleProvider`, then the browser's.",
          },
          {
            name: "format",
            type: "Intl.NumberFormatOptions",
            description:
              'Options for `Intl.NumberFormat`, such as `{ style: "percent" }`.',
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Ticks while it counts after `value` changes. Needs a `FeedbackProvider`.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "Screen readers read only the final value. The counting digits have `aria-hidden`, and a visually hidden copy of the final value sits beside them.",
      'It does not announce changes on its own, because the action that changed the number usually announces its result, for example with a toast. To announce the new value, wrap the ticker and its label in an element with `role="status"`. The hidden copy changes once, so screen readers hear the final value and not each frame.',
      "The digits use tabular numbers, and the ticker keeps the width of the larger number, so the text around it does not jump.",
    ],
  },
  "otp-field": {
    anatomy: `<Field>
  <FieldLabel />
  <OtpField>
    <OtpFieldSlot index={0} />
    <OtpFieldSeparator />
    <OtpFieldSlot index={1} />
  </OtpField>
  <FieldError />
</Field>`,
    demos: ["otp-field", "otp-field-grouped"],
    item: "otp-field",
    lede: "Big slots for a one-time code, such as a sign-in code from an email. The active slot lifts, and the whole row shakes when the code is wrong. It is built on input-otp.",
    notes: [
      "Put it in a `Field` with a `FieldLabel`, so the label names the code. Add a `FieldDescription` that says where the code was sent.",
      "Pass `length`. Leave out `children` to get one slot for each character, or compose `OtpFieldSlot` and `OtpFieldSeparator` to split the code into groups. Give each slot its `index`, from 0.",
      'It is one text box under the slots, so people can paste the whole code at once. It has `autocomplete="one-time-code"`, so phones offer the code from a text message, and password managers fill it.',
      "When the server rejects the code, pass `invalid` to the `Field`, and pass the same flag to the `match` prop of a `FieldError`. Clear `invalid` when people type again, so the next wrong code shakes too.",
      "Use `onValueComplete` to check the code as soon as the last slot fills. Pass `autoSubmit` to submit the form instead.",
      "Slots use 24 pixel text, so phones do not zoom in when you tap them.",
    ],
    api: [
      {
        name: "OtpField",
        description:
          "The text box that takes the code, and the row of slots that shows it. It is input-otp's `OTPInput`, in a Base UI `Field.Control`.",
        props: [
          {
            name: "length",
            type: "number",
            description: "Required. How many characters the code has.",
          },
          {
            name: "value",
            type: "string",
            description: "The code, when you control it.",
          },
          {
            name: "defaultValue",
            type: "string",
            description:
              "The code at first, when the field keeps its own state.",
          },
          {
            name: "onValueChange",
            type: "(value: string) => void",
            description: "Called when the code changes.",
          },
          {
            name: "onValueComplete",
            type: "(value: string) => void",
            description: "Called when every slot is filled.",
          },
          {
            name: "validationType",
            type: '"numeric" | "alpha" | "alphanumeric" | "none"',
            default: '"numeric"',
            description:
              "Which characters the code takes. It also picks the phone keyboard.",
          },
          {
            name: "autoSubmit",
            type: "boolean",
            default: "false",
            description: "Submits the form when every slot is filled.",
          },
          {
            name: "mask",
            type: "boolean",
            default: "false",
            description: "Hides the characters, as a password field does.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the slots and stops typing.",
          },
        ],
      },
      {
        name: "OtpFieldSlot",
        description:
          "Shows one character of the code, with a caret in the active slot. Screen readers skip it and read the text box instead.",
        props: [
          {
            name: "index",
            type: "number",
            description: "Required. The slot's place in the code, from 0.",
          },
        ],
      },
      {
        name: "OtpFieldSeparator",
        description: "A short dash between two groups of slots.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "ArrowLeft ArrowRight",
        action: "Moves the caret to the previous or next character.",
      },
      {
        keys: "Backspace",
        action: "Clears the character before the caret.",
      },
      { keys: "Tab", action: "Moves focus out of the field." },
    ],
    accessibility: [
      "The code is one text box, named by the field label, so screen readers read it as one field and not as a row of boxes.",
      "Inside a `Field`, the description and errors connect to the text box, and an invalid field marks it with `aria-invalid`.",
      "A wrong code does not rely on color alone: show a `FieldError` that says what to do next.",
      "With reduced motion, the row does not shake and the active slot does not lift.",
    ],
  },
  pagination: {
    anatomy: `<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink />
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationStatus />
    <PaginationItem>
      <PaginationNext />
    </PaginationItem>
  </PaginationContent>
</Pagination>`,
    demos: ["pagination", "pagination-compact"],
    item: "pagination",
    lede: 'Round page links that press like buttons, with Previous and Next. On a phone it shows "Page 2 of 9" instead.',
    notes: [
      "Use it to move through the pages of a long list or a `Table`. For a feed, load more as people scroll instead.",
      "Show the first page, the last page, and one page on each side of the current one. Put a `PaginationEllipsis` in each gap.",
      "Mark the current page with `active`. Turn off Previous on the first page and Next on the last with `disabled`.",
      "When the pagination is narrower than 32rem, as on a phone, the page links and ellipses hide, and `PaginationStatus` shows. Always add a `PaginationStatus`.",
      "Previous and Next show only their arrows until there is room for their text. Screen readers always read the text.",
      'Each link is an `a`. Pass `asChild` with `<Link to="...">` inside to use your router\'s link.',
    ],
    api: [
      {
        name: "Pagination",
        description:
          'The landmark. It renders a `nav` named "Pagination". Pass `aria-label` to name what it pages through.',
        props: [],
      },
      {
        name: "PaginationContent",
        description: "The row of items. It renders a `ul`.",
        props: [],
      },
      {
        name: "PaginationItem",
        description: "One item of the row. It renders an `li`.",
        props: [],
      },
      {
        name: "PaginationLink",
        description:
          "A link to one page, as a round button. It renders an `a` and takes its props.",
        props: [
          {
            name: "active",
            type: "boolean",
            default: "false",
            description:
              'Marks the current page. It fills the link and sets `aria-current="page"`.',
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Turns the link off and drops its `href`.",
          },
          {
            name: "asChild",
            type: "boolean",
            description:
              "Renders its one child instead, with its props and styles. Use it for your router's link instead of an `a`.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none.",
          },
        ],
      },
      {
        name: "PaginationPrevious",
        description:
          "The link to the page before, with an arrow toward the start. It takes the props of `PaginationLink`, except `active`.",
        props: [
          {
            name: "children",
            type: "ReactNode",
            default: '"Previous"',
            description: "The text next to the arrow.",
          },
        ],
      },
      {
        name: "PaginationNext",
        description:
          "The link to the page after, with an arrow toward the end. It takes the props of `PaginationLink`, except `active`.",
        props: [
          {
            name: "children",
            type: "ReactNode",
            default: '"Next"',
            description: "The text next to the arrow.",
          },
        ],
      },
      {
        name: "PaginationEllipsis",
        description:
          'Stands for the pages that the row skips. Screen readers read "More pages".',
        props: [],
      },
      {
        name: "PaginationStatus",
        description:
          'The text of the compact form, such as "Page 2 of 9". It renders an `li` and shows only when the pagination is narrower than 32rem.',
        props: [
          {
            name: "page",
            type: "number",
            description: "Required. The current page, from 1.",
          },
          {
            name: "total",
            type: "number",
            description: "Required. The number of pages.",
          },
          {
            name: "children",
            type: "ReactNode",
            description:
              "Other words for the status, such as in another language.",
          },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves focus to the next link." },
      { keys: "Enter", action: "Opens the page." },
    ],
    accessibility: [
      "It is a `navigation` landmark. Give it an `aria-label` when the page has more than one.",
      'The current page has `aria-current="page"`, so screen readers announce it.',
      "A turned-off link keeps the `link` role and has `aria-disabled`, so screen readers read it as dimmed. It has no `href`, so it does not take focus.",
      "The arrows mirror in a right-to-left layout.",
    ],
  },
  "points-counter": {
    demos: ["points-counter"],
    item: "points-counter",
    lede: "An icon and an amount for the top bar of a game, such as gems, coins, or energy, next to the streak. The icon pops and the number counts up when it changes.",
    notes: [
      'Put it in the top bar next to `StreakCounter`. Use `size="sm"` there.',
      'Give the icon its candy color, such as `<GemIcon className="text-sky" />`, and the number the matching `color`.',
      "Pass `label` with the amount and the name of your currency, such as “120 gems”. The default says “120 points”.",
      "It counts with `NumberTicker` and plays its tick. Pass `cue={false}` to turn the tick off.",
      "It stays still when it first appears, so a screen does not pop on each visit.",
      "For lives that a wrong answer costs, use `Hearts`. For days in a row, use `StreakCounter`.",
    ],
    api: [
      {
        name: "PointsCounter",
        description: "It renders an `output` and takes its props.",
        props: [
          {
            name: "value",
            type: "number",
            description: "Required. The amount.",
          },
          {
            name: "icon",
            type: "ReactNode",
            description: "Required. The icon of the currency.",
          },
          {
            name: "label",
            type: "string",
            description:
              'What screen readers hear, such as "120 gems". The default is "120 points".',
          },
          {
            name: "color",
            type: '"grape" | "bubblegum" | "tangerine" | "lemon" | "mint" | "sky"',
            description: "A palette color for the number. It wins over `tone`.",
          },
          {
            name: "tone",
            type: '"primary" | "neutral" | "success" | "warning" | "info" | "destructive" | "xp" | "streak"',
            description:
              "A semantic color for the number. Leave both out for the text color around it.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "The size of the icon and the number.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a tick while it counts. Needs a `FeedbackProvider`.",
          },
          {
            name: "locale",
            type: "string",
            description:
              "The locale of the number format. The default is the locale of the `LocaleProvider`.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      'It has the `status` role and a name such as "120 gems". Screen readers do not hear the numbers in between while it counts.',
      "Screen readers do not hear when the amount changes. Tell them about a reward with a `toast()`.",
      "With reduced motion, the number jumps to the new amount and the icon does not pop.",
    ],
  },
  poll: {
    anatomy: `<Poll>
  <PollQuestion />
  <PollOption />
  <PollTotal />
</Poll>`,
    demos: ["poll", "poll-revealed"],
    item: "poll",
    lede: "A question people vote on with one tap. Then each option becomes a bar that fills to its share, with the percentage, the count, and a check on their own vote.",
    notes: [
      "Your app owns the counts. Pass them as `results`, keyed by each option's `value`. In `onValueChange`, add the vote to `results` and send it to your server.",
      "One tap votes, so there is no Submit button. Use it for quick, low-stakes questions. For a quiz answer, use `ChoiceGroup` and a Check button.",
      "Pass `value` when the person voted before, so the poll opens on the results. Pass `revealed` to show the results without a vote, such as after the poll closes.",
      "The percentages are whole numbers that add up to 100. The bars fill when the results appear, and move when `results` change.",
      'Add a `PollTotal` for the total line, such as "128 votes". Pass `children` to say more, such as "1,284 votes · Poll closed".',
      'Pass `getCountLabel` and `yourVoteLabel` to translate the words, such as "128 votes" and "Your vote".',
      "People pick one option. A poll with many answers needs a Submit step, so it is not built in. Use a `CheckboxGroup` and a `Button`.",
      "It plays a pop on the vote. Pass `cue={false}` to turn it off.",
    ],
    api: [
      {
        name: "Poll",
        description:
          "Holds the question, the options, and the results. All the props of a `div` pass through.",
        props: [
          {
            name: "results",
            type: "Record<string, number>",
            description:
              "Required. The count of votes for each option, keyed by its `value`.",
          },
          {
            name: "value",
            type: "string | null",
            description:
              "The option the person voted for, when you control it. Pass it for a vote cast before.",
          },
          {
            name: "defaultValue",
            type: "string | null",
            default: "null",
            description:
              "The vote at the start, when the poll controls itself.",
          },
          {
            name: "onValueChange",
            type: "(value: string) => void",
            description:
              "Called when the person votes. Add the vote to `results` here.",
          },
          {
            name: "revealed",
            type: "boolean",
            default: "false",
            description:
              "Shows the results without a vote. People cannot vote.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description:
              "Dims the options and stops votes, such as before people sign in.",
          },
          {
            name: "getCountLabel",
            type: "(count: number) => string",
            description:
              'How a count reads. By default, "1 vote" and "128 votes".',
          },
          {
            name: "yourVoteLabel",
            type: "string",
            default: '"Your vote"',
            description:
              "The words that mark the person's own choice for screen readers.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description: "Plays a pop on the vote. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "PollQuestion",
        description:
          "The question. It names the poll. It is a `p`. Pass `asChild` with `<h2>` inside to make it a heading.",
        props: [],
      },
      {
        name: "PollOption",
        description:
          "One option. Before the vote it is a big button. After the vote it shows its bar, percentage, and count.",
        props: [
          {
            name: "value",
            type: "string",
            description: "Required. The key of this option in `results`.",
          },
        ],
      },
      {
        name: "PollTotal",
        description:
          'The total line, such as "128 votes". Pass `children` to replace the words.',
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action: "Moves between the options.",
      },
      {
        keys: "Enter Space",
        action: "Votes for the focused option.",
      },
    ],
    accessibility: [
      "The poll is a group named by `PollQuestion`. Before the vote, each option is a button.",
      'Right after the vote, focus stays on the poll, and a status region reads the results once, such as "Before school or work, 31%, 45 votes, Your vote".',
      'Each result also reads as one line in browse mode, with its percentage, count, and "Your vote" on the person\'s choice. The bars are hidden from screen readers.',
      "The person's own choice has a check and a colored edge, so it does not rely on color alone.",
      "With reduced motion, the bars jump to their share.",
    ],
  },
  popover: {
    anatomy: `<Popover>
  <PopoverTrigger />
  <PopoverContent>
    <PopoverTitle />
    <PopoverDescription />
    <PopoverClose />
  </PopoverContent>
</Popover>`,
    demos: ["popover"],
    item: "popover",
    lede: "A bubble with a tail for extra detail next to its trigger.",
    notes: [
      "Use a popover for content people read or interact with. For a short label, use a tooltip.",
    ],
    baseUi: "popover",
    api: [
      {
        name: "Popover",
        baseUi: "Popover.Root",
        description: "Holds the state of the popover. It renders nothing.",
        props: [
          {
            name: "open",
            type: "boolean",
            description: "Whether the popover is open, when you control it.",
          },
          {
            name: "defaultOpen",
            type: "boolean",
            default: "false",
            description:
              "Whether the popover starts open, when it controls itself.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean, details) => void",
            description: "Called when the popover opens or closes.",
          },
        ],
      },
      {
        name: "PopoverTrigger",
        baseUi: "Popover.Trigger",
        description:
          "The button that opens and closes the popover. Pass `asChild` with `<Button>` inside to make it a Bloopy button.",
        props: [],
      },
      {
        name: "PopoverContent",
        baseUi: "Popover.Popup",
        description: "The bubble, with its tail. It pops in from the trigger.",
        props: [
          {
            name: "side",
            type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
            default: '"bottom"',
            description: "The side of the trigger that the bubble shows on.",
          },
          {
            name: "align",
            type: '"start" | "center" | "end"',
            default: '"center"',
            description: "How the bubble lines up with the trigger.",
          },
          {
            name: "sideOffset",
            type: "number",
            default: "12",
            description:
              "The gap between the trigger and the bubble, in pixels.",
          },
        ],
      },
      {
        name: "PopoverTitle",
        baseUi: "Popover.Title",
        description:
          "A bold title. Screen readers read it as the name of the popover.",
        props: [],
      },
      {
        name: "PopoverDescription",
        baseUi: "Popover.Description",
        description: "Muted text. Screen readers read it with the title.",
        props: [],
      },
      {
        name: "PopoverClose",
        baseUi: "Popover.Close",
        description: "A button that closes the popover.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Enter Space",
        action: "On the trigger, opens or closes the popover.",
      },
      {
        keys: "Esc",
        action: "Closes the popover. Focus goes back to the trigger.",
      },
      { keys: "Tab", action: "Moves focus to the next control." },
    ],
    accessibility: [
      "The bubble has the `dialog` role. `PopoverTitle` gives it its name.",
      "The trigger has `aria-expanded`, so screen readers announce whether the popover is open.",
      "Focus moves into the popover when it opens, and goes back to the trigger when it closes.",
      "With reduced motion, the popover appears and goes away without the pop.",
    ],
  },
  "preview-card": {
    anatomy: `<PreviewCard>
  <PreviewCardTrigger />
  <PreviewCardContent />
</PreviewCard>`,
    demos: ["preview-card"],
    item: "preview-card",
    lede: "A peek at what a link leads to, such as a profile, when people hover over the link or focus it. It looks like a `Popover`.",
    notes: [
      "Use it on a desktop screen to preview a person, a lesson, or a course behind a link.",
      "Touch screens have no hover, and a tap follows the link. Never put anything in the card that people cannot also find on the page it links to.",
      "Keep the card short and with nothing to press. For content people interact with, use a `Popover`.",
      "The card opens after 600ms and closes 300ms after the pointer leaves. Pass `delay` and `closeDelay` to `PreviewCardTrigger` to change them.",
    ],
    baseUi: "preview-card",
    api: [
      {
        name: "PreviewCard",
        baseUi: "PreviewCard.Root",
        description: "Holds the state of the card. It renders nothing.",
        props: [
          {
            name: "open",
            type: "boolean",
            description: "Whether the card is open, when you control it.",
          },
          {
            name: "defaultOpen",
            type: "boolean",
            default: "false",
            description:
              "Whether the card starts open, when it controls itself.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean, details) => void",
            description: "Called when the card opens or closes.",
          },
        ],
      },
      {
        name: "PreviewCardTrigger",
        baseUi: "PreviewCard.Trigger",
        description:
          "The link that opens the card. It renders an `a` with a thick underline.",
        props: [
          {
            name: "href",
            type: "string",
            description: "Required. Where the link goes.",
          },
          {
            name: "delay",
            type: "number",
            default: "600",
            description:
              "How long the pointer rests on the link before the card opens, in milliseconds.",
          },
          {
            name: "closeDelay",
            type: "number",
            default: "300",
            description:
              "How long the card stays after the pointer leaves, in milliseconds.",
          },
        ],
      },
      {
        name: "PreviewCardContent",
        baseUi: "PreviewCard.Popup",
        description: "The card, with its tail. It pops in from the link.",
        props: [
          {
            name: "side",
            type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
            default: '"bottom"',
            description: "The side of the link that the card shows on.",
          },
          {
            name: "align",
            type: '"start" | "center" | "end"',
            default: '"center"',
            description: "How the card lines up with the link.",
          },
          {
            name: "sideOffset",
            type: "number",
            default: "12",
            description: "The gap between the link and the card, in pixels.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action:
          "Focusing the link opens the card. Moving focus away closes it.",
      },
      { keys: "Esc", action: "Closes the card." },
      { keys: "Enter", action: "Follows the link." },
    ],
    accessibility: [
      "The trigger is a plain link, so it works with a keyboard, a screen reader, and a touch screen.",
      "The card is extra. Screen readers do not move into it, so keep its content on the linked page too.",
      "With reduced motion, the card appears and goes away without the pop.",
    ],
  },
  progress: {
    demos: ["progress"],
    item: "progress",
    lede: "A thick, round bar with an ink outline on its fill. It slides forward when the value changes.",
    notes: [
      "Pass `label` for a visible label, or `aria-label` when there is none.",
      "Pick a `tone` that matches what the bar counts.",
    ],
    baseUi: "progress",
    api: [
      {
        name: "Progress",
        baseUi: "Progress.Root",
        props: [
          {
            name: "value",
            type: "number | null",
            description:
              "Required. The current value. Pass `null` when the progress is unknown.",
          },
          {
            name: "max",
            type: "number",
            default: "100",
            description: "The value of a full bar.",
          },
          {
            name: "tone",
            type: '"primary" | "success" | "warning" | "info" | "xp" | "streak"',
            default: '"primary"',
            description: "The color of the fill.",
          },
          {
            name: "label",
            type: "ReactNode",
            description:
              "A visible label above the bar. Without it, pass `aria-label`.",
          },
          {
            name: "showValue",
            type: "boolean",
            default: "false",
            description: "Shows the value as a percent next to the label.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "Has the `progressbar` role, with its value, minimum, and maximum.",
      "Give it a name: pass `label` for a visible label, or pass `aria-label`.",
      "With reduced motion, the fill jumps to its value.",
    ],
  },
  "progress-ring": {
    demos: ["progress-ring", "progress-ring-sizes"],
    item: "progress-ring",
    lede: "A chunky ring for a daily goal. The fill slides around the ring, and the middle bumps when the goal is met.",
    notes: [
      "Use it for a daily or weekly goal. For progress through a lesson, use the progress bar.",
      'Put an icon or a short count in the middle, such as "12/20". Keep it short, so it fits inside the ring.',
      "Pass `label` for a visible label under the ring, or `aria-label` when there is none.",
      "It plays the success cue when the ring fills on screen. Pass `cue={false}` to turn it off.",
      "Pick a `tone` that matches what the ring counts: `xp` for XP, `streak` for days.",
    ],
    baseUi: "progress",
    api: [
      {
        name: "ProgressRing",
        baseUi: "Progress.Root",
        props: [
          {
            name: "value",
            type: "number",
            description: "Required. The progress toward the goal.",
          },
          {
            name: "max",
            type: "number",
            default: "100",
            description: "The value of a full ring: the goal.",
          },
          {
            name: "tone",
            type: '"primary" | "success" | "warning" | "info" | "xp" | "streak"',
            default: '"primary"',
            description: "The color of the fill.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description:
              "64px for a top bar, 128px for a card, and 176px for a goal screen.",
          },
          {
            name: "label",
            type: "ReactNode",
            description:
              "A visible label under the ring. Without it, pass `aria-label`.",
          },
          {
            name: "children",
            type: "ReactNode",
            description:
              "Content in the middle of the ring, such as an icon or a count.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the success cue when the ring fills. Needs a `FeedbackProvider`.",
          },
          {
            name: "completeLabel",
            type: "string",
            default: '"Goal complete"',
            description: "What screen readers hear when the ring fills.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      'Has the `progressbar` role, with its value, minimum, and maximum, and a value such as "12 of 20". Pass `getAriaValueText` to change the words.',
      "Give it a name: pass `label` for a visible label, or pass `aria-label`.",
      "Screen readers skip the content in the middle, so keep the value in the name or the value text.",
      'When the ring fills, a polite live region says "Goal complete".',
      "The ring fills clockwise in both left-to-right and right-to-left text, like a clock.",
      "With reduced motion, the fill jumps to its value and the middle does not bump.",
    ],
  },
  "pull-to-refresh": {
    demos: ["pull-to-refresh"],
    item: "pull-to-refresh",
    lede: "A scroll area that people pull down from the top to load new content. A ring fills as they pull, and the content settles on a spinner while it loads.",
    notes: [
      "`PullToRefresh` is the scroll area. Give it a height, such as `flex-1 min-h-0` between a top bar and a `TabBar`, or a fixed height.",
      "Return a promise from `onRefresh`. The spinner shows until it settles, and for at least half a second, so a fast refresh does not flash.",
      "Pull past 64px and let go to refresh. A shorter pull goes back. A tick plays at the threshold and a pop when the refresh is done, with a `FeedbackProvider`.",
      "The scroll area uses `overscroll-behavior: contain`, and the pull cancels the touch, so the browser does not run its own pull to refresh as well.",
      "If `onRefresh` rejects, the content goes back. Show the error yourself, for example with a `toast()`.",
      "A mouse can pull too. The gesture design is in docs/design/gestures.md in the repository.",
    ],
    api: [
      {
        name: "PullToRefresh",
        description:
          "The scroll area, its indicator, a Refresh button for the keyboard, and a live region. It renders a `div` and takes its props.",
        props: [
          {
            name: "onRefresh",
            type: "() => Promise<unknown> | void",
            description: "Loads new content. Required.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Stops the pull and removes the Refresh button.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a tick at the threshold and a pop when the refresh is done. Needs a `FeedbackProvider`.",
          },
          {
            name: "refreshLabel",
            type: "string",
            default: '"Refresh"',
            description: "The name of the Refresh button.",
          },
          {
            name: "refreshingLabel",
            type: "string",
            default: '"Refreshing"',
            description: "What screen readers announce while it refreshes.",
          },
          {
            name: "doneLabel",
            type: "string",
            default: '"Updated"',
            description:
              "What screen readers announce when the refresh is done.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action:
          "Moves to the Refresh button at the top, which shows while it has focus.",
      },
      { keys: "Enter Space", action: "Refreshes." },
    ],
    accessibility: [
      "The pull is a shortcut. The Refresh button does the same for keyboard, switch, and screen reader users. It is visually hidden until it gets focus.",
      'The scroll area has `aria-busy` while it refreshes, and a polite live region says "Refreshing" and then "Updated". Change the words with `refreshingLabel` and `doneLabel`.',
      "The indicator is hidden from screen readers, so the live region speaks once.",
      "With reduced motion, the content does not move. The indicator shows in place, and the spinner fades instead of hopping.",
    ],
  },
  "radio-group": {
    anatomy: `<RadioGroup>
  <Radio />
</RadioGroup>`,
    demos: ["radio-group"],
    item: "radio-group",
    lede: "A set of round options where only one can be on.",
    notes: [
      "Label the group with `aria-labelledby` and wrap each `Radio` in a `label`.",
      "For big answer tiles, use the choice group instead.",
    ],
    baseUi: "radio-group",
    api: [
      {
        name: "RadioGroup",
        baseUi: "RadioGroup",
        props: [
          {
            name: "value",
            type: "Value",
            description: "The chosen value, when you control it.",
          },
          {
            name: "defaultValue",
            type: "Value",
            description:
              "The value chosen at the start, when the group controls itself.",
          },
          {
            name: "onValueChange",
            type: "(value: Value, details) => void",
            description: "Called when the person picks an option.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a pop when the choice changes. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims every option and stops changes.",
          },
          {
            name: "name",
            type: "string",
            description: "The field name, when the group is part of a form.",
          },
        ],
      },
      {
        name: "Radio",
        baseUi: "Radio.Root",
        description: "One round option.",
        props: [
          {
            name: "value",
            type: "Value",
            description: "Required. The value that this option stands for.",
          },
          {
            name: "disabled",
            type: "boolean",
            description: "Stops this option from being picked.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "ArrowDown ArrowRight",
        action:
          "Moves to the next option and picks it. From the last option, it wraps to the first.",
      },
      {
        keys: "ArrowUp ArrowLeft",
        action:
          "Moves to the previous option and picks it. From the first option, it wraps to the last.",
      },
      { keys: "Space", action: "Picks the focused option." },
      {
        keys: "Tab",
        action:
          "Moves focus into the group, to the picked option, and then out of the group.",
      },
    ],
    accessibility: [
      "The group has the `radiogroup` role, and each option has the `radio` role.",
      "Label the group with `aria-labelledby`, and wrap each `Radio` in a `label` with its text.",
      "With reduced motion, the dot appears with a plain ease-out.",
    ],
  },
  rating: {
    demos: ["rating", "rating-read-only", "rating-icon"],
    item: "rating",
    lede: "Stars that people press to rate, such as a lesson. Each star shrinks a little when pressed, and the stars up to the chosen one fill. A read-only mode shows an average.",
    notes: [
      'Name the rating with `aria-labelledby` that points at the question, such as "Rate this lesson", or with `aria-label`.',
      "It is a radio group: people pick one rating and cannot clear it. Arrow keys move between the stars and pick them.",
      'Pass `readOnly` with an average such as `4.3` to show a rating that people cannot change. It fills part of a star, and screen readers hear "Rated 4.3 out of 5". Show the number and the count of ratings next to it.',
      'Use `size="sm"` for a read-only rating in a list or a card. Keep `md` for a rating people press, so each star is a 48px target.',
      'Pass any icon as `icon`. It fills with `currentColor`. Give it `stroke="var(--rating-stroke)"` for the outline, and set `--rating-fill` and `--rating-edge` on the rating for its colors.',
      "It plays a pop when the rating changes. Pass `cue={false}` to turn it off.",
    ],
    baseUi: "radio-group",
    api: [
      {
        name: "Rating",
        baseUi: "RadioGroup",
        props: [
          {
            name: "value",
            type: "number | null",
            description:
              "The rating, when you control it. `null` is no rating. In read-only mode it can be a fraction.",
          },
          {
            name: "defaultValue",
            type: "number",
            description:
              "The rating at the start, when the rating controls itself.",
          },
          {
            name: "onValueChange",
            type: "(value: number, details) => void",
            description:
              "Called with the new rating when the person picks one.",
          },
          {
            name: "max",
            type: "number",
            default: "5",
            description: "The number of stars, and the highest rating.",
          },
          {
            name: "readOnly",
            type: "boolean",
            default: "false",
            description:
              "Shows a rating that people cannot change, such as an average. It renders one image, not radios.",
          },
          {
            name: "size",
            type: '"sm" | "md"',
            default: '"md"',
            description: "24px stars, or 40px stars in 48px targets.",
          },
          {
            name: "icon",
            type: "ReactNode",
            default: "a star",
            description:
              "The icon for each item. It fills with `currentColor` and can outline with `var(--rating-stroke)`.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a pop when the rating changes. Needs a `FeedbackProvider`.",
          },
          {
            name: "getItemLabel",
            type: "(value: number, max: number) => string",
            description:
              'The name of each star. By default, "1 star" and "3 stars", in the language of `LocaleProvider`.',
          },
          {
            name: "getValueLabel",
            type: "(value: number, max: number) => string",
            description:
              'The name of a read-only rating. By default, "Rated 4.3 out of 5".',
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims the stars and stops changes.",
          },
          {
            name: "name",
            type: "string",
            description: "The field name, when the rating is part of a form.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "ArrowRight ArrowDown",
        action:
          "Moves to the next star and picks it. In right-to-left text, ArrowLeft moves to the next star.",
      },
      {
        keys: "ArrowLeft ArrowUp",
        action: "Moves to the previous star and picks it.",
      },
      { keys: "Space", action: "Picks the focused star." },
      {
        keys: "Tab",
        action:
          "Moves focus into the rating, to the picked star, and then out of it.",
      },
    ],
    accessibility: [
      'The rating has the `radiogroup` role, and each star has the `radio` role with a name such as "3 stars".',
      "Name the rating with `aria-labelledby` or `aria-label`.",
      'A read-only rating is one image with a name such as "Rated 4.3 out of 5", so screen readers do not read five separate stars.',
      "Empty stars have an outline, so the rating does not rely on color alone.",
      "The stars fill from the start side, so they mirror in right-to-left text.",
      "With reduced motion, the stars fill with a plain ease-out and the chosen star does not bump.",
    ],
  },
  resizable: {
    anatomy: `<ResizablePanelGroup>
  <ResizablePanel />
  <ResizableHandle />
  <ResizablePanel />
</ResizablePanelGroup>`,
    demos: ["resizable", "resizable-vertical", "resizable-nested"],
    item: "resizable",
    lede: "Panels side by side or stacked, with a line between them that people drag. Its chunky grip grows a little while you drag it.",
    notes: [
      "Use it on a desktop or a tablet, for a split view such as a lesson list next to a lesson, or a sentence above its notes.",
      'On a phone there is no room for two panels. Show one panel at a time, open the second in a `Sheet`, or stack them with `orientation="vertical"`. Do not make people drag a thin line with a finger to read a screen.',
      "The group fills its parent, so give the parent a size, such as `h-80`. Put a `ResizableHandle` between each pair of panels. Panels and handles must be direct children of the group.",
      'Sizes take units: `defaultSize="30%"`, `minSize="200px"`, or `maxSize="20rem"`. A number is in pixels, and a string without a unit is a percentage. Give every panel a `minSize`, so no panel gets too small to read.',
      "Pass `withHandle` to show the grip. Without it, the handle is a plain line that darkens on hover. Use the grip when people need to find the handle, and the plain line between panels people rarely resize.",
      "Pass `collapsible` and `collapsedSize` to a panel to let people hide it by dragging past its `minSize`. Enter on a handle hides or shows the panel on its left, or above it.",
      "Nest a group in a panel to split it the other way. Each group sets its own `orientation`.",
      "To remember the sizes, use `useDefaultLayout` from `react-resizable-panels`, and pass its `defaultLayout` and `onLayoutChanged` to the group. Give each panel an `id`.",
      "Resizable is built on react-resizable-panels 4, and takes all of its props. Bloopy keeps the names that shadcn uses.",
    ],
    api: [
      {
        name: "ResizablePanelGroup",
        description:
          "Lays out the panels in a row or a column. It renders react-resizable-panels `Group`, and fills its parent.",
        props: [
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description:
              "Side by side, or stacked. Side by side, the first panel sits at the start side.",
          },
          {
            name: "defaultLayout",
            type: "Record<string, number>",
            description:
              "The size of each panel by `id`, in percent, such as a layout saved by `useDefaultLayout`.",
          },
          {
            name: "onLayoutChanged",
            type: "(layout, meta) => void",
            description:
              "Called after people resize, when they let go of the handle. Save the layout here.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Turns off resizing for the whole group.",
          },
          {
            name: "resizeTargetMinimumSize",
            type: "{ coarse: number; fine: number }",
            default: "{ coarse: 44, fine: 40 }",
            description:
              "The size, in pixels, of the area around each handle that starts a drag, for a finger and for a mouse. It matches the `hit-area` of the handle.",
          },
        ],
      },
      {
        name: "ResizablePanel",
        description:
          "One panel. It renders react-resizable-panels `Panel`. `className` styles the box inside it, which scrolls when its content does not fit.",
        props: [
          {
            name: "defaultSize",
            type: "number | string",
            description:
              'The size it starts at, such as `"30%"`. Without it, the panels share the space.',
          },
          {
            name: "minSize",
            type: "number | string",
            default: '"0%"',
            description: "The smallest size people can drag it to.",
          },
          {
            name: "maxSize",
            type: "number | string",
            default: '"100%"',
            description: "The largest size people can drag it to.",
          },
          {
            name: "collapsible",
            type: "boolean",
            default: "false",
            description:
              "Lets people hide the panel by dragging past its `minSize`.",
          },
          {
            name: "collapsedSize",
            type: "number | string",
            default: '"0%"',
            description: "The size of the panel when it is hidden.",
          },
          {
            name: "id",
            type: "string",
            description:
              "Names the panel in a saved layout. Give one to every panel when you save the layout.",
          },
          {
            name: "panelRef",
            type: "Ref<PanelImperativeHandle>",
            description:
              "Resize, collapse, or expand the panel from code, for example from a button.",
          },
        ],
      },
      {
        name: "ResizableHandle",
        description:
          "The line between two panels, with the `separator` role. It renders react-resizable-panels `Separator`.",
        props: [
          {
            name: "withHandle",
            type: "boolean",
            default: "false",
            description:
              "Shows a chunky grip in the middle of the line. It grows a little while people drag it.",
          },
          {
            name: "aria-label",
            type: "string",
            description:
              'Names the handle for screen readers, such as "Resize the lesson list".',
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Stops this handle from resizing its panels.",
          },
          {
            name: "disableDoubleClick",
            type: "boolean",
            default: "false",
            description:
              "Stops a double-click from putting the panels back to their default sizes.",
          },
        ],
      },
    ],
    keyboard: [
      { keys: "Tab", action: "Moves focus to the next handle." },
      {
        keys: "ArrowLeft ArrowRight",
        action:
          "Moves a handle between side-by-side panels the way the arrow points, in right to left too.",
      },
      {
        keys: "ArrowUp ArrowDown",
        action: "Moves a handle between stacked panels.",
      },
      {
        keys: "Home End",
        action:
          "Makes the panel on the left of the handle, or above it, as small or as big as it can be.",
      },
      {
        keys: "Enter",
        action:
          "Hides or shows the panel on the left of the handle, or above it, when that panel is `collapsible`.",
      },
      {
        keys: "F6",
        action:
          "Moves focus to the next handle in the group. Shift+F6 moves back.",
      },
    ],
    accessibility: [
      "Each handle has the `separator` role, as in the WAI-ARIA window splitter pattern. Its `aria-valuenow` is the size of the panel on its left, or above it, in percent, with `aria-valuemin`, `aria-valuemax`, and `aria-controls` for that panel. In right-to-left text, that is the panel after the handle.",
      'Name each handle with `aria-label`, such as "Resize the lesson list", so screen readers say what it resizes.',
      "The line looks thin, but it has a hit area of 40px, or 44px on touch screens. The focus ring shows at once when you tab to it.",
      "Side by side, the first panel sits at the start side in right-to-left text, and the arrow keys and drags move the handle the way they point. When the direction from `DirectionProvider` changes, the group mounts again to follow it, so the state inside its panels starts over.",
      "With reduced motion, the grip still grows while dragged, with a short ease-out.",
    ],
  },
  "scroll-area": {
    demos: ["scroll-area"],
    item: "scroll-area",
    lede: "A box that scrolls its content, with round, chunky scrollbars that show on hover and while scrolling.",
    notes: [
      "Use it for a list inside a fixed space, such as a side panel or a word list on a desktop screen. Let the page itself scroll as usual.",
      "Give it a height, such as `h-72`, to scroll up and down, or a width to scroll sideways. It shows each scrollbar only when its content overflows.",
      "Style the box with `className`, and the space around the content with `viewportClassName`.",
      "Leave room at the end of the content, such as `pe-4`, so the scrollbar does not cover it.",
      "On touch screens it scrolls as the browser does.",
    ],
    baseUi: "scroll-area",
    api: [
      {
        name: "ScrollArea",
        baseUi: "ScrollArea.Root",
        description: "The box, its viewport, and both scrollbars.",
        props: [
          {
            name: "viewportClassName",
            type: "string",
            description: "Classes for the box that scrolls.",
          },
          {
            name: "overflowEdgeThreshold",
            type: "number",
            default: "0",
            description:
              "How far from an edge, in pixels, the content must scroll before the edge counts as overflowing.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action: "Focuses the box when its content overflows.",
      },
      {
        keys: "ArrowUp ArrowDown ArrowLeft ArrowRight",
        action: "Scrolls the box.",
      },
      {
        keys: "PageUp PageDown Home End",
        action: "Scrolls the box by a page, or to the top or the bottom.",
      },
    ],
    accessibility: [
      "The box takes focus when its content overflows, so keyboard users can scroll it. It shows the focus ring inside its edge.",
      "The scrollbars are for the pointer. Screen readers and keyboards scroll the box itself.",
      "The scrollbars fade in and out without moving, so they are the same with reduced motion.",
    ],
  },
  "segmented-control": {
    anatomy: `<SegmentedControl>
  <Segment />
</SegmentedControl>`,
    demos: ["segmented-control"],
    item: "segmented-control",
    lede: "A pill of segments where exactly one is chosen. A raised bubble slides to the segment you press.",
    notes: [
      "Use it for two to four short options that change a setting right away, such as a difficulty or a daily goal.",
      "To switch between panels of content, use `Tabs`. For a long list, use a `Select`.",
      "One segment always stays chosen. Pressing the chosen segment again does nothing.",
      "Label it with `aria-label` or `aria-labelledby`.",
    ],
    baseUi: "toggle-group",
    api: [
      {
        name: "SegmentedControl",
        baseUi: "ToggleGroup",
        props: [
          {
            name: "value",
            type: "string",
            description: "The chosen segment, when you control it.",
          },
          {
            name: "defaultValue",
            type: "string",
            description:
              "The segment chosen at first, when the control keeps its own state.",
          },
          {
            name: "onValueChange",
            type: "(value: string, details) => void",
            description:
              "Called with the new segment. Bloopy passes one value, not the array that Base UI uses.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a pop when the segment changes. Needs a `FeedbackProvider`.",
          },
          {
            name: "loopFocus",
            type: "boolean",
            default: "true",
            description:
              "Moves focus from the last segment back to the first with the arrow keys.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims every segment and stops changes.",
          },
        ],
      },
      {
        name: "Segment",
        description: "One segment.",
        baseUi: "Toggle",
        props: [
          {
            name: "value",
            type: "string",
            description:
              "Required. The value that the control reports when this segment is chosen.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims the segment and stops presses.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "ArrowLeft ArrowRight",
        action: "Moves focus to the previous or next segment.",
      },
      { keys: "Home End", action: "Moves focus to the first or last segment." },
      { keys: "Space Enter", action: "Chooses the focused segment." },
      {
        keys: "Tab",
        action: "Moves focus into the control, and then to the next control.",
      },
    ],
    accessibility: [
      "The control is a group, and each segment is a toggle button. Screen readers announce whether a segment is pressed.",
      "Give the group a name with `aria-label` or `aria-labelledby`.",
      "The chosen segment does not rely on color alone. It also sits on a raised bubble.",
    ],
  },
  select: {
    anatomy: `<Select>
  <SelectLabel />
  <SelectTrigger>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectGroupLabel />
      <SelectItem />
    </SelectGroup>
    <SelectSeparator />
  </SelectContent>
</Select>`,
    demos: ["select", "select-groups"],
    item: "select",
    lede: "A soft well with a chunky chevron. It opens a raised card of big options, and a check mark pops in next to the one you pick.",
    notes: [
      "Pass `items` to `Select`, so the trigger shows the label of the chosen option and not its raw value.",
      "In a `Field`, render the label as a `div`: `<FieldLabel nativeLabel={false} asChild><div>…</div></FieldLabel>`. Outside a `Field`, use `SelectLabel`.",
      "The list drops below the trigger on every device and scrolls when it is long. Each option is 48 pixels tall, so it is easy to tap.",
      "Use a select for five or more options. For two to four short options, a segmented control or a radio group shows every option at once.",
    ],
    baseUi: "select",
    api: [
      {
        name: "Select",
        baseUi: "Select.Root",
        props: [
          {
            name: "items",
            type: "Record<string, ReactNode> | { label, value }[]",
            description:
              "The labels of the options, so `SelectValue` can show the chosen label.",
          },
          {
            name: "value",
            type: "Value | null",
            description: "The chosen value, when you control it.",
          },
          {
            name: "defaultValue",
            type: "Value | null",
            description:
              "The value chosen at first, when the select keeps its own state.",
          },
          {
            name: "onValueChange",
            type: "(value: Value | null, details) => void",
            description: "Called when someone picks an option.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a pop when the value changes. Needs a `FeedbackProvider`.",
          },
          {
            name: "name",
            type: "string",
            description: "The field name, when the select is part of a form.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the trigger and stops it from opening.",
          },
        ],
      },
      {
        name: "SelectTrigger",
        description:
          "The button that opens the list. It holds `SelectValue` and draws the chevron for you.",
        baseUi: "Select.Trigger",
        props: [],
      },
      {
        name: "SelectValue",
        description: "The chosen option's label inside the trigger.",
        baseUi: "Select.Value",
        props: [
          {
            name: "placeholder",
            type: "ReactNode",
            description: "Shown when nothing is chosen.",
          },
        ],
      },
      {
        name: "SelectContent",
        description: "The popup with the list of options.",
        baseUi: "Select.Popup",
        props: [
          {
            name: "side",
            type: '"top" | "bottom" | "left" | "right"',
            default: '"bottom"',
            description: "The side of the trigger that the list opens on.",
          },
          {
            name: "align",
            type: '"start" | "center" | "end"',
            default: '"start"',
            description: "How the list lines up with the trigger.",
          },
          {
            name: "sideOffset",
            type: "number",
            default: "10",
            description: "The gap between the trigger and the list, in pixels.",
          },
          {
            name: "alignItemWithTrigger",
            type: "boolean",
            default: "false",
            description:
              "Lays the list over the trigger so the chosen option lines up with the value, like a desktop select. Base UI never does this after a touch.",
          },
        ],
      },
      {
        name: "SelectItem",
        description: "One option, with its check mark.",
        baseUi: "Select.Item",
        props: [
          {
            name: "value",
            type: "Value",
            description:
              "The value that the select reports when this option is chosen.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the option and stops it from being picked.",
          },
        ],
      },
      {
        name: "SelectGroup",
        description: "Groups related options.",
        baseUi: "Select.Group",
        props: [],
      },
      {
        name: "SelectGroupLabel",
        description: "A small heading above a group of options.",
        baseUi: "Select.GroupLabel",
        props: [],
      },
      {
        name: "SelectSeparator",
        description: "A line between groups.",
        baseUi: "Select.Separator",
        props: [],
      },
      {
        name: "SelectLabel",
        description:
          "A visible label for a select outside a `Field`. Clicking it focuses the trigger.",
        baseUi: "Select.Label",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Space Enter ArrowDown ArrowUp",
        action: "Opens the list when the trigger has focus.",
      },
      {
        keys: "ArrowDown ArrowUp",
        action: "Moves to the next or previous option in the open list.",
      },
      { keys: "Home End", action: "Moves to the first or last option." },
      {
        keys: "Space Enter",
        action: "Picks the highlighted option and closes the list.",
      },
      { keys: "Escape", action: "Closes the list without a change." },
      {
        keys: "A–Z",
        action: "Jumps to the next option that starts with the typed letters.",
      },
    ],
    accessibility: [
      "The trigger is a combobox, and the list is a listbox of options. Screen readers announce the chosen option and the number of options.",
      "Focus returns to the trigger when the list closes.",
      "Give the select a name with `FieldLabel`, `SelectLabel`, or `aria-label` on `SelectTrigger`.",
      "The chosen option has a check mark, not only a tint.",
    ],
  },
  separator: {
    demos: ["separator"],
    item: "separator",
    lede: "A thick, round line between groups of content, across or up and down.",
    notes: [
      "Use it between groups that space alone does not set apart, such as a header and a list.",
      "Prefer space. Too many lines make a screen look busy.",
      'Pass `orientation="vertical"` for a line between items in a row. It stretches to the height of a flex row. Elsewhere, give it a height, such as `h-6`.',
      "`MenuSeparator` and `ToolbarSeparator` are separators made for those parts.",
    ],
    baseUi: "separator",
    api: [
      {
        name: "Separator",
        baseUi: "Separator",
        description: "It renders a `div`.",
        props: [
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "The direction of the line.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "Has the `separator` role with `aria-orientation`, so screen readers announce the break between groups.",
      'For a line that is only decoration, pass `role="presentation"`.',
    ],
  },
  sheet: {
    anatomy: `<Sheet>
  <SheetTrigger />
  <SheetContent>
    <SheetTitle />
    <SheetDescription />
    <SheetClose />
  </SheetContent>
</Sheet>`,
    demos: ["sheet", "sheet-snap-points"],
    item: "sheet",
    lede: "A panel that slides up from the bottom. Swipe it down to close it.",
    notes: [
      "Sheets are the best overlay on phones, because thumbs can reach them.",
      "The sheet keeps clear of the home indicator on phones with no home button.",
      "Pass `snapPoints` to stop the sheet at set heights, for example `[0.5, 1]` for half and full height. Numbers up to 1 are parts of the screen height. Larger numbers, and strings in `px` or `rem`, are fixed heights.",
      "Make `1` the last snap point. Below it, dragging up grows the sheet. At `1`, the content scrolls.",
      "The sheet opens at the first snap point and goes back to it when it closes. Use `snapPoint` and `onSnapPointChange` to control it.",
      "Keep the main action in the part that shows at the first snap point, so people who use a keyboard can see it too.",
    ],
    baseUi: "drawer",
    api: [
      {
        name: "Sheet",
        baseUi: "Drawer.Root",
        description: "Holds the state of the sheet. It renders nothing.",
        props: [
          {
            name: "open",
            type: "boolean",
            description: "Whether the sheet is open, when you control it.",
          },
          {
            name: "defaultOpen",
            type: "boolean",
            default: "false",
            description:
              "Whether the sheet starts open, when it controls itself.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean, details) => void",
            description: "Called when the sheet opens or closes.",
          },
          {
            name: "snapPoints",
            type: "(number | string)[]",
            description:
              "Heights where the sheet stops, lowest first. Numbers up to 1 are parts of the screen height. Make `1` the last one.",
          },
          {
            name: "defaultSnapPoint",
            type: "number | string | null",
            description:
              "The height the sheet opens at, when it controls itself. The default is the first snap point.",
          },
          {
            name: "snapPoint",
            type: "number | string | null",
            description: "The current snap point, when you control it.",
          },
          {
            name: "onSnapPointChange",
            type: "(snapPoint, details) => void",
            description: "Called when the sheet snaps to another height.",
          },
        ],
      },
      {
        name: "SheetTrigger",
        baseUi: "Drawer.Trigger",
        description:
          "The button that opens the sheet. Pass `asChild` with `<Button>` inside to make it a Bloopy button.",
        props: [],
      },
      {
        name: "SheetContent",
        baseUi: "Drawer.Popup",
        description:
          "The panel, with its backdrop and a grab handle. It keeps clear of the home indicator.",
        props: [],
      },
      {
        name: "SheetTitle",
        baseUi: "Drawer.Title",
        description:
          "The title. Screen readers read it as the name of the sheet.",
        props: [],
      },
      {
        name: "SheetDescription",
        baseUi: "Drawer.Description",
        description:
          "Muted text under the title. Screen readers read it with the title.",
        props: [],
      },
      {
        name: "SheetClose",
        baseUi: "Drawer.Close",
        description:
          "A button that closes the sheet. Pass `asChild` with `<Button>` inside to make it a Bloopy button.",
        props: [],
      },
    ],
    keyboard: [
      { keys: "Enter Space", action: "On the trigger, opens the sheet." },
      { keys: "Esc", action: "Closes the sheet." },
      {
        keys: "Tab Shift+Tab",
        action:
          "Moves focus to the next or previous control. Focus stays in the sheet while it is open.",
      },
    ],
    accessibility: [
      "Has the `dialog` role. `SheetTitle` gives it its name.",
      "Focus moves into the sheet when it opens, and goes back to the trigger when it closes.",
      "A swipe is not the only way out. Esc and a tap on the backdrop also close it. Put a `SheetClose` in the sheet for screen reader users on touch screens.",
      "With reduced motion, the sheet fades in place instead of sliding.",
    ],
  },
  sidebar: {
    anatomy: `<SidebarProvider>
  <Sidebar>
    <SidebarHeader />
    <SidebarContent>
      <SidebarGroup>
        <SidebarItem />
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter />
  </Sidebar>
  <main>
    <SidebarTrigger />
  </main>
</SidebarProvider>`,
    demos: ["sidebar"],
    item: "sidebar",
    lede: "A side panel for the main navigation of a desktop app. On a wide screen it is a raised card on the start side that collapses to icons. On a phone it is a sheet that slides in from the start side.",
    notes: [
      "Wrap the page in `SidebarProvider`, with the `Sidebar` first and your `main` after it. Give the provider a height, such as `min-h-svh` for a whole page.",
      "Put a `SidebarTrigger` in the header of your page. It collapses and expands the sidebar on a wide screen, and opens the sheet on a phone (a screen narrower than 640px, or a touch screen shorter than 500px).",
      "Give each `SidebarItem` an `icon`, so it still shows when the sidebar collapses. A tooltip names a collapsed item.",
      'Pass `active` to the item of the current page. Pass `asChild` with `<Link to="...">` inside to use your router\'s link. Picking an item on a phone closes the sheet.',
      "Use `useSidebar()` in your own parts, such as a header that hides its text when the sidebar collapses, as in the example.",
      "Pair it with a `SkipLink` first in the page, so keyboard users can jump past the sidebar to the `main`.",
      "On a phone app with three to five sections, a `TabBar` is easier to reach than a sidebar.",
    ],
    api: [
      {
        name: "SidebarProvider",
        description:
          "Holds the state of the sidebar, and lays it out next to your page in a row. It renders a `div`.",
        props: [
          {
            name: "open",
            type: "boolean",
            description:
              "Whether the sidebar is expanded on a wide screen, when you control it.",
          },
          {
            name: "defaultOpen",
            type: "boolean",
            default: "true",
            description:
              "Whether the sidebar starts expanded on a wide screen, when it controls itself.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean) => void",
            description:
              "Called when the sidebar expands or collapses on a wide screen.",
          },
        ],
      },
      {
        name: "Sidebar",
        baseUi: "Drawer",
        description:
          'The panel. It renders a `nav` named "Main", in a raised card on a wide screen and in a sheet on a phone. People swipe the sheet toward the start side to close it.',
        props: [
          {
            name: "aria-label",
            type: "string",
            default: '"Main"',
            description: "The name of the navigation, and of the sheet.",
          },
        ],
      },
      {
        name: "SidebarHeader",
        description: "The top of the sidebar, such as the app's logo and name.",
        props: [],
      },
      {
        name: "SidebarContent",
        description:
          "The middle of the sidebar. It scrolls when the groups are long.",
        props: [],
      },
      {
        name: "SidebarGroup",
        description: "A list of related items, with an optional heading.",
        props: [
          {
            name: "label",
            type: "ReactNode",
            description:
              'A small heading over the group, such as "Learn". It names the group for screen readers, and hides visually when the sidebar collapses.',
          },
        ],
      },
      {
        name: "SidebarItem",
        description:
          "One link: a big row that tints on hover. The current page is tinted. It renders an `a` in an `li`.",
        props: [
          {
            name: "icon",
            type: "ReactNode",
            description:
              "An icon before the label. It stays when the sidebar collapses.",
          },
          {
            name: "active",
            type: "boolean",
            default: "false",
            description: 'Marks the current page with `aria-current="page"`.',
          },
          {
            name: "asChild",
            type: "boolean",
            description:
              'Renders its one child instead, with its props and styles. Use it for your router\'s link, such as `<Link to="/home" />`.',
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "SidebarFooter",
        description: "The bottom of the sidebar, such as the person's avatar.",
        props: [],
      },
      {
        name: "SidebarTrigger",
        baseUi: "Button",
        description:
          "A round ghost button that collapses and expands the sidebar, or opens its sheet on a phone.",
        props: [
          {
            name: "aria-label",
            type: "string",
            default: '"Sidebar"',
            description:
              "The name of the button. Screen readers also hear whether the sidebar is expanded.",
          },
        ],
      },
      {
        name: "useSidebar",
        description:
          "Returns `open`, `collapsed`, `phone`, `setOpen`, and `toggle` from the nearest `SidebarProvider`.",
        props: [],
      },
    ],
    keyboard: [
      { keys: "Tab Shift+Tab", action: "Moves through the items." },
      { keys: "Enter", action: "Follows the item that has focus." },
      {
        keys: "Enter Space",
        action:
          "On the trigger, collapses or expands the sidebar, or opens the sheet.",
      },
      {
        keys: "Esc",
        action: "On a phone, closes the sheet. Focus goes back to the trigger.",
      },
    ],
    accessibility: [
      'The sidebar is a `nav` named "Main", so screen reader users can jump to it.',
      'Each group with a `label` is a named group, and the current page has `aria-current="page"`.',
      "A collapsed item keeps its name for screen readers, and shows it in a tooltip on hover and focus.",
      "The trigger has `aria-expanded` and `aria-controls`. On a phone, the sheet is a modal dialog with a hidden Close button for screen reader users on touch screens.",
      "With reduced motion, the sidebar collapses at once, and the sheet fades in place.",
    ],
  },
  skeleton: {
    demos: ["skeleton"],
    item: "skeleton",
    lede: "Soft blocks that stand in for content while it loads. They breathe gently, so the screen feels alive but calm.",
    notes: [
      "Shape each block like the content it replaces: `rounded-full` lines for text, a circle for an avatar, and a big rounded block for a card.",
      "Use skeletons when you know the layout that is coming. For a short wait in a button or a small area, use a `Spinner`.",
      "Show the real content as soon as it arrives, in the same place, so nothing jumps.",
    ],
    api: [
      {
        name: "Skeleton",
        description:
          "Renders a `div` and takes its props. Size and shape it with classes, such as `h-4 w-32 rounded-full`.",
        props: [
          {
            name: "className",
            type: "string",
            description: "Classes for the size and shape of the block.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "Each block has `aria-hidden`, so screen readers skip it.",
      'Mark the region that loads with `aria-busy="true"`, and put a status message such as "Loading your lesson" next to it, in an `output` or a `Spinner`.',
      "The blocks fade with opacity only. With reduced motion, they stay still.",
    ],
  },
  "skip-link": {
    demos: ["skip-link"],
    item: "skip-link",
    lede: "A “Skip to content” link that keyboard users reach first. It stays hidden until it gets focus, then jumps past the header and the navigation.",
    notes: [
      "Put it first in the page, before the header, so it is the first Tab stop.",
      'Give your `main` element `id="main"`. To go somewhere else, pass `href`.',
      "Add it to every page with a `Sidebar`, a `NavigationMenu`, or a long header.",
      "It sits at the top start corner, clear of the notch.",
    ],
    api: [
      {
        name: "SkipLink",
        description: "It renders an `a` and takes its props.",
        props: [
          {
            name: "href",
            type: "string",
            default: '"#main"',
            description: "The id of the main content, with a `#`.",
          },
          {
            name: "children",
            type: "ReactNode",
            description: 'The text. The default is "Skip to content".',
          },
          {
            name: "asChild",
            type: "boolean",
            description:
              "Renders its one child instead, with its props and styles. Use it for another element in place of the `a`.",
          },
        ],
      },
    ],
    keyboard: [
      { action: "Shows the link, when it is the first stop.", keys: "Tab" },
      {
        action: "Moves focus to the main content. The next Tab starts there.",
        keys: "Enter",
      },
    ],
    accessibility: [
      "It meets WCAG 2.4.1, Bypass Blocks.",
      'It moves focus to the target, and gives the target `tabindex="-1"` when it cannot take focus by itself.',
      "The text is in the language of the `LocaleProvider`.",
    ],
  },
  slider: {
    demos: ["slider"],
    item: "slider",
    lede: "A thick track with a big round thumb. It ticks as you drag when feedback is on.",
    notes: ["Pass `thumbLabel` when the slider has no visible label."],
    baseUi: "slider",
    api: [
      {
        name: "Slider",
        baseUi: "Slider.Root",
        props: [
          {
            name: "value",
            type: "number | readonly number[]",
            description:
              "The value, when you control it. Pass an array for a range with one thumb per value.",
          },
          {
            name: "defaultValue",
            type: "number | readonly number[]",
            description:
              "The value at the start, when the slider controls itself.",
          },
          {
            name: "onValueChange",
            type: "(value: Value, details) => void",
            description: "Called while the value changes.",
          },
          {
            name: "min",
            type: "number",
            default: "0",
            description: "The smallest value.",
          },
          {
            name: "max",
            type: "number",
            default: "100",
            description: "The largest value.",
          },
          {
            name: "step",
            type: "number",
            default: "1",
            description: "The amount the value changes by at each step.",
          },
          {
            name: "thumbLabel",
            type: "string",
            description:
              "Labels each thumb for screen readers when there is no visible label.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a tick at each step, at most once every 40 milliseconds. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims the slider and stops changes.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "ArrowRight ArrowUp",
        action: "Increases the value by one `step`.",
      },
      {
        keys: "ArrowLeft ArrowDown",
        action: "Decreases the value by one `step`.",
      },
      {
        keys: "PageUp PageDown",
        action:
          "Increases or decreases the value by `largeStep`, which is 10 by default. Shift with an arrow key does the same.",
      },
      {
        keys: "Home End",
        action: "Sets the value to the minimum or the maximum.",
      },
      { keys: "Tab", action: "Moves focus to the next thumb or control." },
    ],
    accessibility: [
      "Each thumb has the `slider` role, with its value, minimum, and maximum.",
      "Give each thumb a name: pass `thumbLabel`, pass `aria-labelledby` with the ID of a visible label, or put the slider in a `Field` with a `FieldLabel`.",
      "With reduced motion, the thumb grows with a plain ease-out.",
    ],
  },
  "slide-to-confirm": {
    demos: ["slide-to-confirm", "slide-to-confirm-tones"],
    item: "slide-to-confirm",
    lede: 'A chunky thumb that people drag across a track to confirm, such as "Slide to pay". Reaching the end confirms. Letting go early sends the thumb back.',
    notes: [
      "Use it for one deliberate action at the bottom of a screen, such as paying or starting a timed test. For a quieter confirm in a list or a dialog, use a hold button.",
      "The thumb confirms when it reaches the end, and stays done. Pass `loading` while your app works, and change `doneLabel` to what happened.",
      "Pass `done` to control it. Set it back to `false` to let people slide again, for example after a payment fails.",
      "Only the thumb moves. Pressing the track does nothing, so a tap never confirms.",
      "The success cue plays when it confirms, with a `FeedbackProvider`.",
      "It mirrors right to left. The gesture design is in docs/design/gestures.md in the repository.",
    ],
    baseUi: "slider",
    api: [
      {
        name: "SlideToConfirm",
        baseUi: "Slider.Root",
        props: [
          {
            name: "label",
            type: "string",
            description:
              'Required. The words in the track, such as "Slide to pay". They also name the thumb for screen readers.',
          },
          {
            name: "doneLabel",
            type: "string",
            default: "label",
            description:
              'The words in the track when it is done, such as "Paid".',
          },
          {
            name: "onConfirm",
            type: "() => void",
            description: "Called once, when the thumb reaches the end.",
          },
          {
            name: "done",
            type: "boolean",
            description:
              "Whether it is done, when you control it. Without it, it stays done after it confirms.",
          },
          {
            name: "loading",
            type: "boolean",
            default: "false",
            description:
              "Shows a spinner on the thumb after it confirms, while your app works.",
          },
          {
            name: "loadingLabel",
            type: "string",
            default: '"Loading"',
            description: "What screen readers hear while `loading`.",
          },
          {
            name: "tone",
            type: '"primary" | "success" | "info" | "warning" | "destructive"',
            default: '"primary"',
            description: "The color of the thumb and the fill.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the success cue when it confirms. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Turns it gray and stops the slide.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "ArrowRight ArrowUp",
        action:
          "Moves the thumb a quarter of the way toward the end. In a right-to-left layout, ArrowLeft moves toward the end.",
      },
      {
        keys: "ArrowLeft ArrowDown",
        action: "Moves the thumb a quarter of the way back.",
      },
      { keys: "End", action: "Moves the thumb to the end, which confirms." },
      { keys: "Home", action: "Moves the thumb back to the start." },
    ],
    accessibility: [
      "The thumb has the `slider` role. Its name is the `label`, and its value is a percentage, then the `doneLabel` when it is done, or the `loadingLabel` while it loads.",
      "The keys move a quarter of the track at a time, and End jumps to the end, so four presses or one confirm. Screen reader swipes move the same way.",
      "The keys leave the thumb where it is. Only a drag that ends early goes back.",
      "The words in the track are hidden from screen readers, because they are the thumb's name.",
      "It has `aria-busy` while `loading`.",
      "A vertical move on the thumb scrolls the page, so the slider never traps a scroll.",
      "With reduced motion, the thumb and the fill go back with a plain ease-out.",
    ],
  },
  "speech-bubble": {
    demos: ["speech-bubble", "speech-bubble-below"],
    item: "speech-bubble",
    lede: "What Bloop, or a tutor, says: a round bubble with a tail that points at the speaker. It mirrors right to left.",
    notes: [
      "Put it next to a `Mascot` or an `Avatar`, in a row with `items-end`. Pass `side` for where the speaker is: `start`, `end`, or `bottom`.",
      "`start` and `end` are logical sides. In a right-to-left layout the bubble and its tail swap sides with the row.",
      'Use `tone="primary"` for a tip or a hint, and the default `neutral` for everything else.',
      "Keep it short: one or two sentences. It is a speech bubble, not a chat app.",
      "To use another color, set `--bubble` for the fill and `--bubble-edge` for the border, so the tail matches.",
    ],
    api: [
      {
        name: "SpeechBubble",
        description: "It renders a `div` and takes its props.",
        props: [
          {
            name: "side",
            type: '"start" | "end" | "bottom"',
            default: '"start"',
            description:
              "Where the speaker is, so the tail points at them. `bottom` is for a speaker under the bubble.",
          },
          {
            name: "tone",
            type: '"neutral" | "primary"',
            default: '"neutral"',
            description:
              "`neutral` is a white card. `primary` is a soft grape tint.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "It is a plain `div`, so screen readers read its text in place. The tail is decoration.",
      "When the text changes in response to what people do, such as a tutor's hint, put it in a live region, or move focus to it with `tabIndex={-1}`.",
      "When the speaker is a `Mascot`, leave out its `label` unless the mascot says something the text does not.",
    ],
  },
  spinner: {
    demos: ["spinner"],
    item: "spinner",
    lede: "Three candy dots that hop in turn while something loads. They squash a little when they land.",
    notes: [
      "Use it for a short wait, such as saving or loading the next question. When you know the layout that is coming, use a `Skeleton`.",
      "The dots take the text color. Set it with a class such as `text-primary-ink`, which keeps 3:1 contrast in light and dark mode.",
      'Pass `label` to say what is loading, such as "Checking your answer".',
      'Inside a button that already says what is happening, such as "Saving", pass `aria-hidden="true"` so screen readers do not hear it twice.',
    ],
    api: [
      {
        name: "Spinner",
        description:
          "Renders an `output`, which has the `status` role, and takes its props.",
        props: [
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "The size of the dots. Use `sm` inside a button.",
          },
          {
            name: "label",
            type: "string",
            default: '"Loading"',
            description: "What is loading. Screen readers read it.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "Has the `status` role, so screen readers read its label without moving focus.",
      "The label is visually hidden text inside the status, and the dots are hidden from screen readers.",
      "With reduced motion, the dots stay in place and fade in turn.",
    ],
  },
  stat: {
    anatomy: `<StatGroup>
  <Stat>
    <StatLabel />
    <StatValue />
    <StatChange />
  </Stat>
</StatGroup>`,
    demos: ["stat", "stat-plain"],
    item: "stat",
    lede: "A big number with a label, such as the stats on a profile or the numbers on a dashboard, with an optional icon and a change such as “+12% this week”.",
    notes: [
      "Put `NumberTicker` in `StatValue` to count up to the number.",
      "`StatGroup` lays stats in a grid that wraps: a row on a wide screen, two columns or one on a phone.",
      'Pass `variant="plain"` for stats inside your own `Card`.',
      '`StatChange` is green when it goes up and red when it goes down. When less is better, such as mistakes, pass `tone="success"` to a change that goes down.',
      "The number shows above the label, but screen readers read the label first.",
      "For progress toward a goal, use `ProgressRing`. For a trend over time, use a chart.",
    ],
    api: [
      {
        name: "StatGroup",
        description: "A grid of stats. It renders a `div`.",
        props: [],
      },
      {
        name: "Stat",
        description:
          "One stat. It renders a `div` with the icon and a `dl` around its parts.",
        props: [
          {
            name: "icon",
            type: "ReactNode",
            description: "An icon in a round tint at the start.",
          },
          {
            name: "tone",
            type: '"primary" | "neutral" | "success" | "warning" | "info" | "destructive" | "xp" | "streak"',
            default: '"primary"',
            description: "The color of the icon's tint.",
          },
          {
            name: "variant",
            type: '"card" | "plain"',
            default: '"card"',
            description:
              "`card` is a raised tile. `plain` has no frame, for a stat inside your own card.",
          },
        ],
      },
      {
        name: "StatLabel",
        description: "What the number counts. It renders a `dt`.",
        props: [],
      },
      {
        name: "StatValue",
        description: "The number, in the display font. It renders a `dd`.",
        props: [],
      },
      {
        name: "StatChange",
        description:
          "How the number changed, with an arrow. It renders a `dd`.",
        props: [
          {
            name: "trend",
            type: '"up" | "down"',
            description: "Required. Which way the number went.",
          },
          {
            name: "tone",
            type: '"success" | "destructive" | "neutral"',
            description:
              "The color. By default up is `success` and down is `destructive`.",
          },
          {
            name: "trendLabel",
            type: "string",
            description:
              'What screen readers hear before the change. The default is "Up" or "Down".',
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      "Each stat is a description list, so screen readers read each label with its value.",
      "The arrow and the color are hidden. Screen readers hear “Up” or “Down” before the change, in the language of the `LocaleProvider`.",
      "A `NumberTicker` reads only its final number.",
    ],
  },
  streak: {
    demos: ["streak"],
    item: "streak",
    lede: "A flame and a day count, and a week of days. The flame wiggles when the streak grows.",
    notes: [
      "Set `active` to false while today still needs a lesson. The flame turns gray.",
      "`StreakWeek` takes one entry per day, oldest first, and the index of today.",
    ],
    api: [
      {
        name: "StreakCounter",
        description: "A flame and a day count. It renders an `output`.",
        props: [
          {
            name: "count",
            type: "number",
            description: "Required. Days in a row.",
          },
          {
            name: "active",
            type: "boolean",
            default: "true",
            description:
              "Whether today's goal is done. A streak that still needs today shows a gray flame.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "The size of the flame and the number.",
          },
        ],
      },
      {
        name: "StreakWeek",
        description:
          "A row of days, with a lit flame on each day the goal was met. It renders an `ol`.",
        props: [
          {
            name: "days",
            type: "{ label: string; done: boolean }[]",
            description: "Required. One entry per day, oldest first.",
          },
          {
            name: "today",
            type: "number",
            description: "The index of today in `days`. Today gets a ring.",
          },
        ],
      },
      {
        name: "Flame",
        description:
          "The flame icon alone. It renders an `svg` that is hidden from screen readers.",
        props: [
          {
            name: "lit",
            type: "boolean",
            default: "true",
            description: "A lit flame is candy orange. An unlit flame is gray.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      '`StreakCounter` has a name such as "12 day streak". When `active` is false, it adds "not done today".',
      '`StreakWeek` is a list. Each day says "Goal met" or "Goal not met" to screen readers.',
      'Screen readers do not hear which day is today, because only a ring marks it. If it matters, use a label such as "Today".',
      "With reduced motion, the flame does not wiggle and the count does not bump.",
    ],
  },
  steps: {
    demos: ["steps"],
    item: "steps",
    lede: "Progress through a short flow, such as onboarding: step 2 of 4. Steps fill, and the current one stands out.",
    notes: [
      "Use it for a flow of two to seven screens, such as onboarding or a sign-up. For a long lesson, use the progress bar.",
      "`step` counts from 1, so `step={2}` with `count={4}` is step 2 of 4.",
      "Use `segments` at the top of a full screen, and `dots` for a small carousel or a sheet.",
      "Steps only show progress. Put the Back and Next buttons in the screen.",
      'Show the step name or "Step 2 of 4" as text too, when people need to know where they are.',
    ],
    api: [
      {
        name: "Steps",
        description: "A row of steps. It renders an `ol` and takes its props.",
        props: [
          {
            name: "count",
            type: "number",
            description: "Required. The number of steps.",
          },
          {
            name: "step",
            type: "number",
            description: "Required. The current step, counted from 1.",
          },
          {
            name: "variant",
            type: '"segments" | "dots"',
            default: '"segments"',
            description:
              "`segments` is a row of bars that fill up. `dots` is a row of dots where the current one grows.",
          },
          {
            name: "labels",
            type: "string[]",
            description:
              'A name for each step, for screen readers. Without it, each step is "Step 1 of 4".',
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      'It is a list. Name it with `aria-label`, for example "Sign-up progress".',
      'The current step has `aria-current="step"`. Steps before it say "done".',
      "Pass `labels` so screen readers read the name of each step.",
      "In right-to-left text, the steps run and fill from the right.",
      "With reduced motion, the steps fill at once and grow with a plain ease-out.",
    ],
  },
  "swipe-actions": {
    anatomy: `<List>
  <SwipeItem>
    <SwipeActions side="start">
      <SwipeAction />
    </SwipeActions>
    <SwipeItemContent>
      <ListItemButton />
    </SwipeItemContent>
    <SwipeActions side="end">
      <SwipeAction />
      <SwipeAction />
    </SwipeActions>
  </SwipeItem>
</List>`,
    demos: ["swipe-actions"],
    item: "swipe-actions",
    lede: "List rows that people swipe to show actions, such as Archive and Delete. The row follows the finger and snaps open, and the actions are buttons that the keyboard reaches without swiping.",
    notes: [
      "Use `SwipeItem` in place of `ListItem` in a `List`. Put the row in `SwipeItemContent`, and the actions in `SwipeActions` on one or both sides.",
      "Swiping toward the start shows the `end` actions. Swiping toward the end shows the `start` actions. In a right-to-left layout both mirror.",
      "Let go past half the width of the actions to open them. A quick flick opens or closes from a shorter distance. A tick plays where the row opens, with a `FeedbackProvider`.",
      "Tap the row, press outside it, or press Escape to close it. Pressing an action closes it too, unless you pass `closeOnClick={false}`.",
      "Every swipe action must also be somewhere else people can find it, such as the screen that the row opens. Swiping is a shortcut.",
      'Use at most three actions on a side, with short labels and an icon. Put the most used action next to the row, and use `variant="destructive"` for Delete.',
      "There is no full swipe that runs an action by itself. A delete that is easy to trigger by mistake needs an undo first.",
    ],
    baseUi: "button",
    api: [
      {
        name: "SwipeItem",
        description:
          "A row that swipes. It renders an `li` and holds the open side.",
        props: [
          {
            name: "open",
            type: '"start" | "end" | null',
            description: "The side whose actions show, when you control it.",
          },
          {
            name: "defaultOpen",
            type: '"start" | "end" | null',
            default: "null",
            description:
              "The side that starts open, when the row controls itself.",
          },
          {
            name: "onOpenChange",
            type: '(open: "start" | "end" | null) => void',
            description: "Called when the row opens a side or closes.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description:
              "Stops the swipe. The actions stay reachable with the keyboard.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a tick where the row opens. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "SwipeItemContent",
        description:
          "The part that moves. Put a `ListItemButton` in it, or the parts of a plain row. It renders a `div`.",
        props: [],
      },
      {
        name: "SwipeActions",
        description:
          "A group of actions on one side, under the row. They show in the order you write them, which is also the tab order.",
        props: [
          {
            name: "side",
            type: '"start" | "end"',
            description: "The side the actions sit on. Required.",
          },
        ],
      },
      {
        name: "SwipeAction",
        baseUi: "Button",
        description:
          "One action: a tall colored button with an icon over a short label. Its content shrinks a little when pressed.",
        props: [
          {
            name: "variant",
            type: '"neutral" | "primary" | "success" | "warning" | "info" | "destructive"',
            default: '"neutral"',
            description: "The color.",
          },
          {
            name: "onClick",
            type: "(event) => void",
            description: "Runs the action.",
          },
          {
            name: "closeOnClick",
            type: "boolean",
            default: "true",
            description: "Closes the row after the action runs.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab Shift+Tab",
        action:
          "Moves from the row to its actions. The side of the focused action opens, so it is never hidden. Focus that leaves the row closes it.",
      },
      { keys: "Enter Space", action: "Runs the focused action." },
      {
        keys: "Escape",
        action: "Closes the row and moves focus back to it.",
      },
    ],
    accessibility: [
      "The actions are buttons in the page, next to the row. Screen readers and keyboards reach them without the gesture, and nothing is hidden from them.",
      'Give each `SwipeAction` a text label, not only an icon, so it has a name. Screen readers read it after the row, for example "Maya Chen, button. Archive, button".',
      "The gesture starts only on a mostly sideways move, so a vertical swipe still scrolls the page.",
      "With reduced motion, the row moves to its rest point with a plain ease-out.",
    ],
  },
  switch: {
    demos: ["switch"],
    item: "switch",
    lede: "A pill with a knob that stretches while held and slides when it turns on.",
    notes: [
      "Use a switch for a setting that takes effect right away. In a form that people submit, use a checkbox.",
    ],
    baseUi: "switch",
    api: [
      {
        name: "Switch",
        baseUi: "Switch.Root",
        props: [
          {
            name: "checked",
            type: "boolean",
            description: "Whether the switch is on, when you control it.",
          },
          {
            name: "defaultChecked",
            type: "boolean",
            default: "false",
            description:
              "Whether the switch starts on, when it controls itself.",
          },
          {
            name: "onCheckedChange",
            type: "(checked: boolean, details) => void",
            description: "Called when the switch turns on or off.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the toggle sound when the switch changes. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims the switch and stops changes.",
          },
          {
            name: "name",
            type: "string",
            description: "The field name, when the switch is part of a form.",
          },
        ],
      },
    ],
    keyboard: [
      { keys: "Space Enter", action: "Turns the switch on or off." },
      { keys: "Tab", action: "Moves focus to the next control." },
    ],
    accessibility: [
      "Has the `switch` role, and screen readers announce whether it is on.",
      "Give it a name: wrap it in a `label` with its text, or pass `aria-label`.",
      "With reduced motion, the knob slides with a plain ease-out.",
    ],
  },
  "tab-bar": {
    anatomy: `<TabBar>
  <TabBarItem />
</TabBar>`,
    demos: ["tab-bar"],
    item: "tab-bar",
    lede: "The bottom navigation of a phone app. The active icon sits in a soft bubble.",
    notes: [
      "Use three to five items.",
      'Give the bar an `aria-label`, such as "Main". The active item gets `aria-current`.',
      "Place it at the bottom of the screen. It keeps clear of the home indicator.",
    ],
    baseUi: "button",
    api: [
      {
        name: "TabBar",
        description: "The bar. It renders a `nav` and takes its props.",
        props: [
          {
            name: "aria-label",
            type: "string",
            description: 'The name of the navigation, such as "Main".',
          },
        ],
      },
      {
        name: "TabBarItem",
        baseUi: "Button",
        description:
          'One destination. It renders a button. For a link, pass `asChild` and `nativeButton={false}`, with `<a href="/learn">` inside.',
        props: [
          {
            name: "icon",
            type: "ReactNode",
            description: "Required. The icon. Screen readers skip it.",
          },
          {
            name: "label",
            type: "ReactNode",
            description:
              "Required. The text under the icon. It names the item.",
          },
          {
            name: "active",
            type: "boolean",
            default: "false",
            description:
              'Marks the current page with a soft bubble and `aria-current="page"`.',
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Enter Space",
        action:
          "Activates the focused item. It shrinks a little while the key is down.",
      },
      { keys: "Tab", action: "Moves focus to the next item." },
    ],
    accessibility: [
      'The bar is a `nav` landmark. Give it an `aria-label`, such as "Main".',
      'The active item has `aria-current="page"`, so screen readers announce the current page.',
      "The icon is hidden from screen readers. The `label` names each item.",
    ],
  },
  table: {
    anatomy: `<Table>
  <TableCaption />
  <TableHeader>
    <TableRow>
      <TableHead />
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell />
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell />
    </TableRow>
  </TableFooter>
</Table>`,
    demos: ["table"],
    item: "table",
    lede: "A table in a raised, rounded card. On a phone it scrolls sideways inside the card, and the page stays still.",
    notes: [
      "Use it for data that people compare across rows and columns, such as results or a list of lessons on a desktop screen.",
      "On a phone, a table with more than three columns is hard to read. Think about a `List` there instead.",
      "Give the table a `TableCaption`. It names the table for screen readers.",
      "Numbers use tabular figures, so they line up. Add `text-end` to a column of numbers and to its `TableHead`.",
      "Give the table a `min-w-*` class so its columns do not squeeze on a phone. It then scrolls sideways inside its card.",
      "Pass `containerClassName` to style the card, such as a `max-h-96` to scroll a long table.",
      "It does not sort or filter. Pair it with `Pagination` for long data, or use a `DataTable` when people sort, search, or select rows.",
    ],
    api: [
      {
        name: "Table",
        description:
          "The card and the `table` inside it. `className` and the other props go to the `table`.",
        props: [
          {
            name: "containerClassName",
            type: "string",
            description: "Classes for the card around the table.",
          },
        ],
      },
      {
        name: "TableCaption",
        description:
          "What the table shows, under it. It renders a `caption` and names the table.",
        props: [],
      },
      {
        name: "TableHeader",
        description: "The header rows, on a muted band. It renders a `thead`.",
        props: [],
      },
      {
        name: "TableBody",
        description: "The body rows. It renders a `tbody`.",
        props: [],
      },
      {
        name: "TableFooter",
        description:
          "The totals, in bold on a muted band. It renders a `tfoot`.",
        props: [],
      },
      {
        name: "TableRow",
        description: "One row, with a line under it. It renders a `tr`.",
        props: [],
      },
      {
        name: "TableHead",
        description:
          'A column or row header. It renders a `th`. Pass `scope="row"` for a row header.',
        props: [],
      },
      {
        name: "TableCell",
        description: "One cell. It renders a `td`.",
        props: [],
      },
    ],
    keyboard: [],
    accessibility: [
      "It is a native `table`, so screen readers announce its size and read the header of each cell.",
      "`TableCaption` gives the table its name. Without one, pass `aria-label` to `Table`.",
      "When the table is wider than its card, the browser lets keyboard users focus the card and scroll it with the arrow keys.",
    ],
  },
  "table-of-contents": {
    demos: ["table-of-contents", "table-of-contents-collapsible"],
    item: "table-of-contents",
    lede: 'Links to the headings of a long page, with the section people are reading marked as they scroll. A list in a sidebar on a desktop, and a collapsed "On this page" on a phone.',
    notes: [
      "Pass `items`: the `id`, `title`, and `level` of each heading, in the order of the page. A heading nests under the one before it with a lower level.",
      "For rendered Markdown, read the headings with `useHeadings(ref)`. It takes the `h2` and `h3` elements that have an `id`, and reads them again when the content changes. Pass `selector` to read other levels.",
      'By default it is `responsive`: an "On this page" button that opens the links on small screens, and a list from the `lg` breakpoint up. Pass `variant="list"` or `variant="collapsible"` to keep one.',
      "The current section is the last heading that has scrolled past 40% of the box that scrolls. It works in the window, a `ScrollArea`, or an app's main pane.",
      "A click scrolls to the heading, smoothly unless people ask for reduced motion, and puts its `#id` in the address. Give headings a `scroll-mt-*` class when a sticky header would cover them.",
      "Show it for pages with three or more sections. For a short page, it adds noise.",
    ],
    api: [
      {
        name: "TableOfContents",
        description:
          "A `nav` landmark with the links. It takes the props of `nav`.",
        props: [
          {
            name: "items",
            type: "{ id: string; title: string; level: number }[]",
            description: "The headings to link to. Required.",
          },
          {
            name: "label",
            type: "string",
            default: '"On this page"',
            description:
              "The name of the landmark, and the title above the links.",
          },
          {
            name: "variant",
            type: '"responsive" | "list" | "collapsible"',
            default: '"responsive"',
            description:
              "A list, a collapsed button, or the button on small screens and the list from `lg` up.",
          },
        ],
      },
      {
        name: "useHeadings",
        description:
          "`useHeadings(ref, options?)` reads the headings in the element `ref` points to and returns them as `items`.",
        props: [
          {
            name: "selector",
            type: "string",
            default: '"h2, h3"',
            description: "Which headings to read.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action: "Moves through the links, in the order of the page.",
      },
      {
        keys: "Enter",
        action:
          "Scrolls to the heading and moves focus to it, so Tab goes on from that section.",
      },
      {
        keys: "Enter Space",
        action: 'Opens and closes "On this page" on a phone.',
      },
    ],
    accessibility: [
      'It is a `nav` landmark named "On this page", so screen reader users can jump to it. Change the name with `label`.',
      'The link to the section people are reading has `aria-current="location"`. Its candy bar and ink color also show it, so it does not rely on color alone.',
      "The links are nested lists, so screen readers say how deep each heading is.",
      "With reduced motion, a click jumps to the heading at once, and the bar does not slide.",
    ],
  },
  tabs: {
    anatomy: `<Tabs>
  <TabsList>
    <TabsTab />
  </TabsList>
  <TabsPanel />
</Tabs>`,
    demos: ["tabs"],
    item: "tabs",
    lede: "A pill of tabs with a bubble that slides to the active tab.",
    notes: [
      "Use tabs to switch between views of the same thing, such as time ranges.",
    ],
    baseUi: "tabs",
    api: [
      {
        name: "Tabs",
        baseUi: "Tabs.Root",
        props: [
          {
            name: "value",
            type: "Tabs.Tab.Value",
            description: "The value of the active tab, when you control it.",
          },
          {
            name: "defaultValue",
            type: "Tabs.Tab.Value",
            default: "0",
            description:
              "The value of the tab that starts active, when the tabs control themselves.",
          },
          {
            name: "onValueChange",
            type: "(value, details) => void",
            description: "Called when the active tab changes.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a pop when the person changes the tab. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "TabsList",
        baseUi: "Tabs.List",
        description:
          "The soft well that holds the tabs. A raised pill slides to the active tab.",
        props: [
          {
            name: "activateOnFocus",
            type: "boolean",
            default: "false",
            description:
              "Changes the tab as soon as an arrow key moves focus to it. Otherwise, Enter or Space changes it.",
          },
        ],
      },
      {
        name: "TabsTab",
        baseUi: "Tabs.Tab",
        description: "One tab.",
        props: [
          {
            name: "value",
            type: "Tabs.Tab.Value",
            description: "The value that links the tab to its panel.",
          },
          {
            name: "disabled",
            type: "boolean",
            description: "Dims the tab and stops people from picking it.",
          },
        ],
      },
      {
        name: "TabsPanel",
        baseUi: "Tabs.Panel",
        description: "The content of one tab.",
        props: [
          {
            name: "value",
            type: "Tabs.Tab.Value",
            description: "The value of the tab that shows this panel.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "ArrowRight ArrowLeft",
        action:
          "Moves focus to the next or previous tab. At the end, it wraps around.",
      },
      { keys: "Home End", action: "Moves focus to the first or last tab." },
      { keys: "Enter Space", action: "Shows the panel of the focused tab." },
      {
        keys: "Tab",
        action: "Moves focus from the tab list to the active panel.",
      },
    ],
    accessibility: [
      "The list has the `tablist` role, each tab has the `tab` role, and each panel has the `tabpanel` role.",
      "Each tab is linked to its panel, and screen readers announce which tab is selected.",
      "With reduced motion, the pill moves to the active tab with a plain ease-out.",
    ],
  },
  textarea: {
    demos: ["textarea"],
    item: "field",
    lede: "A text box for longer answers, in the same soft well as the input. It grows as you type.",
    notes: [
      "`Textarea` ships with `Field` and `Input`, so it installs with the `field` item.",
      "Wrap it in a `Field` with a `FieldLabel`. Errors and descriptions work as they do for `Input`.",
      "It starts three rows tall and grows up to 320 pixels, then scrolls. Browsers without `field-sizing` show a resize handle instead.",
      "Text is 16 pixels, so phones do not zoom in when you tap it.",
      "Add a `FieldCount` after it to show how many characters are left. See the Field page.",
    ],
    baseUi: "field",
    api: [
      {
        name: "Textarea",
        description:
          "Takes every prop of a native `textarea`. Base UI's `Field.Control` renders it, so the field can label and validate it.",
        props: [
          {
            name: "rows",
            type: "number",
            default: "3",
            description:
              "The starting height in lines. The box never gets shorter than 112 pixels.",
          },
          {
            name: "placeholder",
            type: "string",
            description: "A hint shown while the box is empty.",
          },
          {
            name: "required",
            type: "boolean",
            default: "false",
            description:
              "Shows the `valueMissing` error in `FieldError` when the box is empty on submit.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the box and stops typing.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Enter",
        action: "Starts a new line. It does not submit the form.",
      },
      { keys: "Tab", action: "Moves focus to the next control." },
    ],
    accessibility: [
      "Renders a native `textarea`, so screen readers announce it as a multi-line text box.",
      "Inside a `Field`, the label, description, and errors connect to it for screen readers.",
    ],
  },
  "time-picker": {
    anatomy: `<Field>
  <FieldLabel />
  <TimePicker />
  <FieldDescription />
</Field>`,
    demos: ["time-picker", "time-picker-sheet"],
    item: "time-picker",
    lede: "A field for picking a time of day, such as a daily reminder. It opens hour and minute wheels that tick as they spin, in a popover on a desktop and a bottom sheet on a phone.",
    notes: [
      'The value is a 24-hour `HH:mm` string, such as `"19:30"`, in every language. The field shows it in the reader\'s format, such as "7:30 PM" or "19:30".',
      "Languages with a 12-hour clock get an AM and PM wheel, in the place the language puts it: after the minutes in English, before the hours in Korean. Pass `hour12` to choose the clock yourself.",
      "Pass `minuteStep`, such as `5` or `15`, for fewer rows. A time off the step, such as 08:32, keeps its own row.",
      "The time changes as each wheel comes to rest. Done closes the wheels, and keeps the time they show, so a person who likes 9:00 only has to press Done.",
      "The wheels read left to right in every language, so a right-to-left layout does not swap the hours and the minutes.",
      'In a `Field`, render the label as a `div`: `<FieldLabel nativeLabel={false} asChild><div>…</div></FieldLabel>`. The field then reads as the label and the time, such as "Daily reminder, 8:30 AM".',
      "Pass `name` to submit the time with a form as `HH:mm`.",
    ],
    api: [
      {
        name: "TimePicker",
        description:
          "The field and its wheels. It renders a button that opens a `Popover` or a `Sheet`, with a `WheelPickerGroup` inside.",
        props: [
          {
            name: "value",
            type: "string | null",
            description:
              "The time as `HH:mm`, when you control it. `null` means none yet.",
          },
          {
            name: "defaultValue",
            type: "string | null",
            default: "null",
            description: "The time it starts with, when it controls itself.",
          },
          {
            name: "onValueChange",
            type: "(value: string) => void",
            description:
              "Called with the new `HH:mm` when a wheel comes to rest on another row.",
          },
          {
            name: "minuteStep",
            type: "number",
            default: "1",
            description: "The minutes between two rows of the minute wheel.",
          },
          {
            name: "hour12",
            type: "boolean",
            description:
              "Shows a 12-hour clock with an AM and PM wheel, or a 24-hour clock. By default it follows the language.",
          },
          {
            name: "placeholder",
            type: "ReactNode",
            default: '"Pick a time"',
            description: "What the field shows before a time is picked.",
          },
          {
            name: "title",
            type: "string",
            default: '"Pick a time"',
            description:
              "Names the wheels for screen readers, and titles the sheet on phones.",
          },
          {
            name: "sheet",
            type: "boolean",
            description:
              "Shows the wheels in a bottom sheet (`true`) or a popover (`false`). By default it is a sheet on phones and a popover elsewhere.",
          },
          {
            name: "locale",
            type: "string",
            description:
              "The language of the clock and the format. It defaults to the `locale` of `LocaleProvider`, then the browser's.",
          },
          {
            name: "name",
            type: "string",
            description: "Submits the time with a form as `HH:mm`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims the field, so people cannot open it.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a soft tick as each row passes the band. Needs a `FeedbackProvider`.",
          },
          {
            name: "open",
            type: "boolean",
            description: "Whether the wheels are open, when you control it.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean) => void",
            description: "Called when the wheels open or close.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Enter Space",
        action: "On the field, opens the wheels and moves focus to the hour.",
      },
      { keys: "Tab", action: "Moves to the next wheel, then to Done." },
      {
        keys: "ArrowUp ArrowDown",
        action: "Picks the row before or after on the focused wheel.",
      },
      { keys: "PageUp PageDown", action: "Moves five rows up or down." },
      { keys: "Home End", action: "Picks the first or the last row." },
      {
        keys: "Esc",
        action: "Closes the wheels. Focus goes back to the field.",
      },
    ],
    accessibility: [
      'The field is a button. In a `Field`, its name is the label and the time, such as "Daily reminder 8:30 AM".',
      'Each wheel is a radio group named "Hours", "Minutes", or "AM or PM", inside a group named by `title`. See the Wheel picker page.',
      "The popover and the sheet are dialogs named by `title`. Focus moves to the hour when they open, and back to the field when they close.",
      "The sheet has a Done button and a hidden Close button, so screen reader users on touch screens can leave.",
      "With reduced motion, a key or a press jumps to the row instead of gliding.",
    ],
  },
  timeline: {
    anatomy: `<Timeline>
  <TimelineItem>
    <TimelineDot />
    <TimelineContent>
      <TimelineTime />
      <TimelineTitle />
      <TimelineDescription />
    </TimelineContent>
  </TimelineItem>
</Timeline>`,
    demos: ["timeline", "timeline-history", "timeline-horizontal"],
    item: "timeline",
    lede: "Dated events in order, such as a learning history or the status of an order. Each event has a round dot, and a line joins them.",
    notes: [
      "Give an item a `state` when the events lead somewhere, such as an order: `done`, `current`, or `upcoming`. Leave it out for a history, where every event is in the past.",
      "A dot that is done shows a check. Put an icon in `TimelineDot` to show what happened, such as a bolt for XP.",
      "Pick the color of a dot and the line after it with `tone`, such as `xp` for XP and `streak` for streaks.",
      "Put the date in `TimelineTime` with a `dateTime` in a machine format, such as `2026-12-09`.",
      'It is vertical by default. Use `orientation="horizontal"` for three to five short events on a wide screen. It runs from the start side, so it mirrors in right to left.',
      "For progress through the screens of a flow, such as onboarding, use `Steps`.",
    ],
    api: [
      {
        name: "Timeline",
        description: "The list of events. It renders an `ol`.",
        props: [
          {
            name: "orientation",
            type: '"vertical" | "horizontal"',
            default: '"vertical"',
            description: "Which way the events run.",
          },
        ],
      },
      {
        name: "TimelineItem",
        description: "One event. It renders an `li`.",
        props: [
          {
            name: "state",
            type: '"done" | "current" | "upcoming"',
            description:
              "Where the event is. Leave it out for an event in a history.",
          },
          {
            name: "tone",
            type: '"primary" | "neutral" | "success" | "warning" | "info" | "destructive" | "xp" | "streak"',
            default: '"primary"',
            description: "The color of the dot and of the line after it.",
          },
        ],
      },
      {
        name: "TimelineDot",
        description:
          "The round marker. Put an icon inside, or leave it empty. It renders a `span`.",
        props: [
          {
            name: "label",
            type: "string",
            description:
              'What screen readers hear in the dot. The default follows the `state`, such as "Done".',
          },
        ],
      },
      {
        name: "TimelineContent",
        description: "The text of the event. It renders a `div`.",
        props: [],
      },
      {
        name: "TimelineTime",
        description: "The date or time. It renders a `time`.",
        props: [
          {
            name: "dateTime",
            type: "string",
            description: "The date in a machine format, such as `2026-12-09`.",
          },
        ],
      },
      {
        name: "TimelineTitle",
        description:
          "The name of the event. It renders a `p`. Pass `asChild` with `<h3>` inside when events are sections.",
        props: [],
      },
      {
        name: "TimelineDescription",
        description: "More about the event, in quiet text. It renders a `p`.",
        props: [],
      },
    ],
    keyboard: [],
    accessibility: [
      "It is an ordered list, so screen readers say how many events there are.",
      "Name it with `aria-label`, such as “Order status”.",
      "A dot with a `state` tells screen readers “Done”, “Now”, or “Coming up”, in the language of the `LocaleProvider`. The color is not the only sign.",
      "Each part takes `asChild`, so a title can be a heading or an event can be a link.",
    ],
  },
  toast: {
    demos: ["toast"],
    item: "toast",
    lede: "A message that pops up at the top, then goes away. It plays a cue that matches its tone. It is built on Sonner.",
    notes: [
      "Render one `<Toaster />` near the root of the app. Then call `toast()` from anywhere.",
      "Tones: primary, success, warning, destructive, info, and xp.",
      "Toasts stack. Hover or focus the stack to spread it out and pause the timers.",
      "Swipe a toast up or sideways to close it.",
      "Sonner adds a small stylesheet of its own when it loads. With a strict Content Security Policy, allow it by its hash.",
    ],
    api: [
      {
        name: "Toaster",
        description:
          "Shows the toasts at the top of the screen, below the safe area. Render one near the root of the app.",
        props: [
          {
            name: "limit",
            type: "number",
            default: "3",
            description: "How many toasts show at once.",
          },
          {
            name: "className",
            type: "string",
            description: "Classes for the area that holds the toasts.",
          },
        ],
      },
      {
        name: "toast",
        description:
          "A function that shows a toast. Call `toast(options)` from anywhere. It returns the ID of the toast.",
        props: [
          {
            name: "title",
            type: "ReactNode",
            description: "Required. The message.",
          },
          {
            name: "description",
            type: "ReactNode",
            description: "A line under the title.",
          },
          {
            name: "tone",
            type: '"primary" | "success" | "warning" | "destructive" | "info" | "xp"',
            default: '"primary"',
            description:
              "The icon and its color. `success`, `destructive`, and `xp` also play a cue.",
          },
          {
            name: "icon",
            type: "ReactNode",
            description: "Replaces the default icon in the bubble.",
          },
          {
            name: "timeout",
            type: "number",
            default: "5000",
            description:
              "Milliseconds before the toast closes. `0` keeps it open.",
          },
        ],
      },
      {
        name: "dismissToast",
        description:
          "A function that closes one toast by its ID, or every toast without one.",
        props: [
          {
            name: "id",
            type: "string | number",
            description: "The ID that `toast()` returned.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Alt+T",
        action:
          "Moves focus to the toasts. Their timers pause while focus is there.",
      },
      {
        keys: "Tab Shift+Tab",
        action: "Moves focus between the toasts and their close buttons.",
      },
    ],
    accessibility: [
      'The toasts sit in a `region` landmark named "Notifications". It is a polite live region, so screen readers read each new toast.',
      'Each close button has the name "Dismiss".',
      "A toast closes on its own after 5 seconds. For a message people must not miss, pass `timeout: 0` or show it on the page.",
      "With reduced motion, toasts appear and leave without moving.",
    ],
  },
  "toggle-button": {
    demos: ["toggle-button"],
    item: "toggle-button",
    lede: "A chunky button that stays on or off, such as Favorite or Remind me. It fills with color when it is on, and an outline icon inside it fills in.",
    notes: [
      "Use it for an on and off state that belongs to one thing, such as a favorite lesson. For a setting, use a `Switch`.",
      "Off, it is a white `secondary` button. Pass `tone` for the fill when it is on.",
      'Use outline icons with `fill="none"`. They fill in when the button is on, so the state does not rely on color alone.',
      'Give an icon-only toggle an `aria-label` that does not change, such as "Favorite". Do not switch it to "Unfavorite": screen readers already announce whether it is pressed.',
    ],
    baseUi: "toggle",
    api: [
      {
        name: "ToggleButton",
        baseUi: "Toggle",
        props: [
          {
            name: "pressed",
            type: "boolean",
            description: "Whether it is on, when you control it.",
          },
          {
            name: "defaultPressed",
            type: "boolean",
            default: "false",
            description:
              "Whether it is on at first, when it keeps its own state.",
          },
          {
            name: "onPressedChange",
            type: "(pressed: boolean, details) => void",
            description: "Called when it turns on or off.",
          },
          {
            name: "tone",
            type: '"primary" | "success" | "warning" | "info" | "destructive"',
            default: '"primary"',
            description: "The fill when it is on.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"',
            default: '"md"',
            description:
              "The same sizes as `Button`. The `icon` sizes are round, for an icon alone.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the toggle sound when it changes. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the button and stops presses.",
          },
        ],
      },
    ],
    keyboard: [{ keys: "Space Enter", action: "Turns the button on or off." }],
    accessibility: [
      "Renders a `button` with `aria-pressed`, so screen readers announce whether it is on.",
      "An icon-only toggle needs an `aria-label`.",
      "It presses only while you hold it, so a button that is on does not look stuck.",
    ],
  },
  "toggle-group": {
    anatomy: `<ToggleGroup>
  <ToggleGroupItem />
</ToggleGroup>`,
    demos: ["toggle-group", "toggle-group-filters", "toggle-group-vertical"],
    item: "toggle-group",
    lede: "A row of chunky toggle buttons for options that each turn on or off, such as Bold, Italic, and Underline, or the filters of a list.",
    notes: [
      "Use it for a few options that each turn on or off, such as text styles or filters. Pass `multiple` when any number may be on.",
      "Without `multiple`, one item is on at a time, and pressing it again turns it off. To make people keep one choice on, such as a view of the same data, use a `SegmentedControl`.",
      "Its items press like `ToggleButton`: white when off, filled with the group's `tone` when on, and an outline icon in them fills in.",
      'For items with only an icon, pass `size="icon"` (or `icon-sm`, `icon-lg`) to the group, and give each item an `aria-label` that does not change, such as “Bold”. An item may set its own `size`.',
      'Pass `orientation="vertical"` to stack the items. The arrow keys follow.',
      "Inside a `Toolbar`, use `ToolbarToggleGroup` instead. To pick topics or tags, use `ChipGroup`.",
    ],
    baseUi: "toggle-group",
    api: [
      {
        name: "ToggleGroup",
        baseUi: "ToggleGroup",
        props: [
          {
            name: "value",
            type: "string[]",
            description: "The items that are on, when you control them.",
          },
          {
            name: "defaultValue",
            type: "string[]",
            description:
              "The items that are on at first, when the group keeps its own state.",
          },
          {
            name: "onValueChange",
            type: "(value: string[], details) => void",
            description: "Called when an item turns on or off.",
          },
          {
            name: "multiple",
            type: "boolean",
            default: "false",
            description: "Lets any number of items be on at once.",
          },
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description:
              "Lays the items in a row that wraps, or in a column. The arrow keys follow.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"',
            default: '"md"',
            description:
              "The size of every item. The `icon` sizes are round, for an icon alone.",
          },
          {
            name: "tone",
            type: '"primary" | "success" | "warning" | "info" | "destructive"',
            default: '"primary"',
            description: "The fill of the items that are on.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the toggle sound when an item turns on or off. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out every item and stops presses.",
          },
        ],
      },
      {
        name: "ToggleGroupItem",
        description:
          "One option. It is a `ToggleButton` that takes its size and tone from the group.",
        baseUi: "Toggle",
        props: [
          {
            name: "value",
            type: "string",
            description:
              "The value this item adds to the group while it is on.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"',
            description:
              "The size of this item. It is the group's size by default.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Grays out the item and stops presses.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action:
          "Moves focus into the group, then out of it. The group is one stop.",
      },
      {
        keys: "ArrowRight ArrowLeft",
        action:
          "Moves to the next or previous item in the reading direction. In a vertical group, use ArrowDown and ArrowUp.",
      },
      { keys: "Home End", action: "Moves to the first or last item." },
      { keys: "Space Enter", action: "Turns the focused item on or off." },
    ],
    accessibility: [
      "Renders a `group` of `button`s with `aria-pressed`, so screen readers announce whether each item is on.",
      "Name the group with `aria-label` or `aria-labelledby`, such as “Text style”.",
      "An icon-only item needs an `aria-label`.",
      "An item that is on fills with color and its icon fills in, so the state does not rely on color alone. It presses only while held, so an item that is on does not look stuck.",
    ],
  },
  toolbar: {
    anatomy: `<Toolbar>
  <ToolbarToggle />
  <ToolbarSeparator />
  <ToolbarToggleGroup>
    <ToolbarToggle />
  </ToolbarToggleGroup>
  <ToolbarGroup>
    <ToolbarButton />
  </ToolbarGroup>
</Toolbar>`,
    demos: ["toolbar"],
    item: "toolbar",
    lede: "A raised bar of tools, such as Bold and Undo above an editor. Each tool shrinks a little when pressed, and the arrow keys move between them.",
    notes: [
      "Use it for a set of tools that act on one thing, such as a note or a drawing. For the actions of a screen, use `TopAppBar` or `Button`s.",
      "Use `ToolbarToggle` for a tool that stays on, such as Bold, and `ToolbarButton` for an action, such as Undo.",
      "Put toggles in a `ToolbarToggleGroup` when one of a set is on, such as alignment. Pass `multiple` to let several stay on.",
      "Give every tool with only an icon an `aria-label`. Mirror icons that point to a side with `rtl:-scale-x-100`.",
      "Pass `asChild` to `ToolbarButton` with a `MenuTrigger` inside to open a menu from the bar.",
      "On a narrow screen the bar scrolls sideways. Keep it to the tools people use most, so they fit on a phone.",
    ],
    baseUi: "toolbar",
    api: [
      {
        name: "Toolbar",
        baseUi: "Toolbar.Root",
        description:
          "The raised bar. It renders a `div` with the `toolbar` role.",
        props: [
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "The direction of the bar and of its arrow keys.",
          },
          {
            name: "loopFocus",
            type: "boolean",
            default: "true",
            description: "Moves focus from the last tool back to the first.",
          },
          {
            name: "disabled",
            type: "boolean",
            description: "Turns off every tool.",
          },
        ],
      },
      {
        name: "ToolbarButton",
        baseUi: "Toolbar.Button",
        description: "A tool that runs an action.",
        props: [
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description:
              "Turns the tool off. It stays focusable, so people can find it.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none.",
          },
        ],
      },
      {
        name: "ToolbarToggle",
        baseUi: "Toggle",
        description:
          "A tool that stays on or off. On, it fills with the soft primary tint.",
        props: [
          {
            name: "pressed",
            type: "boolean",
            description: "Whether the tool is on, when you control it.",
          },
          {
            name: "defaultPressed",
            type: "boolean",
            default: "false",
            description: "Whether the tool starts on, when it controls itself.",
          },
          {
            name: "onPressedChange",
            type: "(pressed: boolean, details) => void",
            description: "Called when the tool turns on or off.",
          },
          {
            name: "value",
            type: "string",
            description: "Names the tool in a `ToolbarToggleGroup`.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the toggle sound when the tool turns on or off. Needs a `FeedbackProvider`.",
          },
        ],
      },
      {
        name: "ToolbarToggleGroup",
        baseUi: "ToggleGroup",
        description: "A set of toggles where one is on at a time.",
        props: [
          {
            name: "value",
            type: "string[]",
            description:
              "The values of the tools that are on, when you control it.",
          },
          {
            name: "defaultValue",
            type: "string[]",
            description: "The values of the tools that start on.",
          },
          {
            name: "onValueChange",
            type: "(value: string[], details) => void",
            description: "Called when a tool turns on or off.",
          },
          {
            name: "multiple",
            type: "boolean",
            default: "false",
            description: "Lets several tools stay on.",
          },
        ],
      },
      {
        name: "ToolbarGroup",
        baseUi: "Toolbar.Group",
        description: "Groups related tools, so you can turn them off together.",
        props: [],
      },
      {
        name: "ToolbarSeparator",
        baseUi: "Toolbar.Separator",
        description: "A short round line between groups of tools.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action:
          "Moves focus into the bar, to the last tool that had focus, and out again.",
      },
      {
        keys: "ArrowRight ArrowLeft",
        action:
          "Moves to the next or previous tool, in the reading direction. In right to left, ArrowLeft moves to the next tool.",
      },
      {
        keys: "ArrowDown ArrowUp",
        action: "In a vertical bar, moves to the next or previous tool.",
      },
      { keys: "Home End", action: "Moves to the first or last tool." },
      { keys: "Enter Space", action: "Runs the tool, or turns it on or off." },
    ],
    accessibility: [
      'The bar has the `toolbar` role. Name it with `aria-label`, such as "Note formatting".',
      "Tab stops at the bar once. The arrow keys move inside it, so keyboard users do not tab through every tool.",
      "Toggles have `aria-pressed`, so screen readers announce on and off. Keep the label the same in both states.",
      "With reduced motion, tools still shrink a little when pressed, because it is feedback.",
    ],
  },
  tooltip: {
    anatomy: `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger />
    <TooltipContent />
  </Tooltip>
</TooltipProvider>`,
    demos: ["tooltip"],
    item: "tooltip",
    lede: "A dark bubble that names a control. It shows on hover and on keyboard focus.",
    notes: [
      "Wrap the app, or a part of it, in a `TooltipProvider`.",
      "Touch screens have no hover, so do not hide important information in a tooltip.",
    ],
    baseUi: "tooltip",
    api: [
      {
        name: "TooltipProvider",
        baseUi: "Tooltip.Provider",
        description:
          "Lets tooltips share a delay, so moving from one to the next is quick. Render it once near the root.",
        props: [
          {
            name: "delay",
            type: "number",
            description:
              "How long to wait before a tooltip opens on hover, in milliseconds.",
          },
        ],
      },
      {
        name: "Tooltip",
        baseUi: "Tooltip.Root",
        description: "Holds the state of one tooltip. It renders nothing.",
        props: [
          {
            name: "open",
            type: "boolean",
            description: "Whether the tooltip is open, when you control it.",
          },
          {
            name: "defaultOpen",
            type: "boolean",
            default: "false",
            description:
              "Whether the tooltip starts open, when it controls itself.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean, details) => void",
            description: "Called when the tooltip opens or closes.",
          },
        ],
      },
      {
        name: "TooltipTrigger",
        baseUi: "Tooltip.Trigger",
        description:
          "The element that the tooltip names. Pass `asChild` with `<IconButton>` inside for an icon button.",
        props: [
          {
            name: "delay",
            type: "number",
            default: "600",
            description:
              "How long to wait before the tooltip opens on hover, in milliseconds.",
          },
        ],
      },
      {
        name: "TooltipContent",
        baseUi: "Tooltip.Popup",
        description:
          "The dark bubble, with its tail. It pops in from the trigger.",
        props: [
          {
            name: "side",
            type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
            default: '"top"',
            description: "The side of the trigger that the bubble shows on.",
          },
          {
            name: "sideOffset",
            type: "number",
            default: "10",
            description:
              "The gap between the trigger and the bubble, in pixels.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action: "Moves focus to the trigger, and the tooltip opens.",
      },
      { keys: "Esc", action: "Closes the tooltip." },
    ],
    accessibility: [
      "Screen readers do not read the tooltip. Give the trigger an `aria-label` with the same words.",
      "Tooltips do not open on touch screens, so do not hide important information in one.",
      "With reduced motion, the tooltip appears and goes away without the pop.",
    ],
  },
  "top-app-bar": {
    anatomy: `<TopAppBar>
  <TopAppBarStart />
  <TopAppBarTitle />
  <TopAppBarEnd />
</TopAppBar>`,
    demos: ["top-app-bar"],
    item: "top-app-bar",
    lede: "The bar at the top of a phone screen, with a back button, a title, and actions. It shows an edge once the content scrolls under it.",
    notes: [
      "Put it first on the screen. It sticks to the top of the page, or of the scroll area it is in, and keeps clear of the notch.",
      'Put a Back or menu button in `TopAppBarStart`, and one to three actions in `TopAppBarEnd`. Use `IconButton` with `variant="ghost"`, so the bar stays calm.',
      "Keep the title short. A long title ends with an ellipsis.",
      "Flip a back arrow in right to left with `rtl:-scale-x-100`.",
      "Pair it with `TabBar` at the bottom for the frame of a phone app. Use `Fab` for the main action.",
    ],
    api: [
      {
        name: "TopAppBar",
        description:
          "The bar. It renders a `header` and takes its props. It sets `data-scrolled` while the content under it is scrolled.",
        props: [],
      },
      {
        name: "TopAppBarStart",
        description: "Holds the back or menu button, at the start of the bar.",
        props: [],
      },
      {
        name: "TopAppBarTitle",
        description:
          "The name of the screen, in the middle of the bar. It renders an `h1`.",
        props: [
          {
            name: "asChild",
            type: "boolean",
            description:
              "Renders its one child instead, with its props and styles. Use it for another element, such as `<h2 />` when the page already has an `h1`.",
          },
        ],
      },
      {
        name: "TopAppBarEnd",
        description: "Holds one to three actions, at the end of the bar.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action: "Moves focus through the actions, from start to end.",
      },
    ],
    accessibility: [
      "The bar is a `header`, so screen readers list it as the banner of the page when it is not inside an `article` or `section`.",
      "The title is a heading, so screen reader users can jump to it.",
      "Icon buttons in the bar need an `aria-label`, such as Back or Search.",
      "The edge fades in without movement, so it is the same with reduced motion.",
    ],
  },
  "tree-view": {
    anatomy: `<TreeView>
  <TreeViewBranch>
    <TreeViewTrigger />
    <TreeViewPanel>
      <TreeViewLink />
      <TreeViewItem />
      <TreeViewBranch />
    </TreeViewPanel>
  </TreeViewBranch>
</TreeView>`,
    demos: ["tree-view", "tree-view-files"],
    item: "tree-view",
    lede: "A nested list of branches that open and close, with guide lines, for a course outline, a file list, or docs navigation. Each row presses like a button.",
    notes: [
      "It is a disclosure tree, not an ARIA tree widget. Each branch is a button that shows and hides a nested list, and each leaf is a plain button or link. See Accessibility for why.",
      "Use `TreeViewLink` for a leaf that goes to a page, such as a lesson, and `TreeViewItem` for a leaf that runs an action, such as opening a file. Pass `active` to the current one.",
      "Each branch controls itself. Pass `defaultOpen`, or `open` and `onOpenChange` to control it. Open the branches above the current leaf, so people see where they are.",
      "Put an icon before the label in a trigger or a leaf, and something such as a check or a `Badge` after it with `ms-auto`.",
      "Wrap it in a `nav` with an `aria-label` when it navigates, such as a course outline. A file list needs no landmark: give the `TreeView` an `aria-label`.",
      "Keep it to three or four levels. Each level steps in, and a deep tree runs out of room on a phone.",
      "For one level of sections, use `Accordion`. For the main navigation of an app, use `Sidebar`.",
    ],
    baseUi: "collapsible",
    api: [
      {
        name: "TreeView",
        description: "The list at the top. It renders a `ul`.",
        props: [],
      },
      {
        name: "TreeViewBranch",
        baseUi: "Collapsible.Root",
        description: "A row that opens to show more rows. It renders an `li`.",
        props: [
          {
            name: "open",
            type: "boolean",
            description: "Whether the branch is open, when you control it.",
          },
          {
            name: "defaultOpen",
            type: "boolean",
            default: "false",
            description:
              "Whether the branch starts open, when it controls itself.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean, details) => void",
            description: "Called when the branch opens or closes.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Stops the branch from opening or closing.",
          },
        ],
      },
      {
        name: "TreeViewTrigger",
        baseUi: "Collapsible.Trigger",
        description:
          "The button that opens and closes a branch, with a chevron that turns down when it opens.",
        props: [
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none.",
          },
        ],
      },
      {
        name: "TreeViewPanel",
        baseUi: "Collapsible.Panel",
        description:
          "The rows inside a branch, next to a guide line. Its height animates. `className` styles the nested list.",
        props: [
          {
            name: "hiddenUntilFound",
            type: "boolean",
            default: "false",
            description:
              "Lets the browser's find in page search the closed branch and open it.",
          },
          {
            name: "keepMounted",
            type: "boolean",
            default: "false",
            description:
              "Keeps the rows in the page while the branch is closed.",
          },
        ],
      },
      {
        name: "TreeViewLink",
        description:
          'A leaf that goes to a page. It renders an `a` in an `li`. Pass `asChild` with `<Link to="...">` inside to use your router\'s link.',
        props: [
          {
            name: "active",
            type: "boolean",
            default: "false",
            description:
              'Marks the current page with `aria-current="page"` and a tint.',
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none.",
          },
        ],
      },
      {
        name: "TreeViewItem",
        baseUi: "Button",
        description:
          "A leaf that runs an action. It renders a `button` in an `li`.",
        props: [
          {
            name: "active",
            type: "boolean",
            default: "false",
            description:
              'Marks the selected row with `aria-current="true"` and a tint.',
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action:
          "Moves to the next row that shows. Rows inside a closed branch are skipped.",
      },
      {
        keys: "Enter Space",
        action: "Opens or closes a branch, or presses a leaf.",
      },
    ],
    accessibility: [
      "It follows the WAI-ARIA disclosure navigation pattern, not the `tree` pattern. A branch is a native `button` with `aria-expanded` and `aria-controls`, from Base UI Collapsible. A leaf is a native link or button. The rows are nested lists, so screen readers say how deep each row is and how many rows a list has.",
      'Why not an ARIA tree: `role="tree"` needs a full keyboard model (arrow keys, Home, End, type to find, one tab stop) that Base UI does not offer, and screen readers support it unevenly, mostly for desktop apps. In a tree, links lose their link behavior, such as opening in a new tab. Disclosures work the same in every screen reader and on touch screens.',
      "The cost: Tab stops on every row that shows, not once for the whole tree. Keep branches closed except the one around the current leaf, and keep the tree to a few levels.",
      'The current leaf has `aria-current` (`"page"` for a link, `"true"` for a button) and a tint, so it does not rely on color alone.',
      "The chevron points to the end of the line, so it flips right to left, and turns down when the branch opens. With reduced motion, branches open at once.",
    ],
  },
  typography: {
    demos: ["typography", "typography-prose"],
    item: "typography",
    lede: "Headings in the round display font, body text in Nunito, and Prose, which gives rendered Markdown or CMS HTML the Bloopy look.",
    notes: [
      "`Heading` takes a `level` from 1 to 6, which sets the element (`h1` to `h6`), and a `size`, which sets the look. Each level has a default size, so pick the level from the outline of the page, then change `size` only when the design needs it.",
      '`Text` is a `p`. Pass `asChild` with `<span>` inside for text inside a line. Use `tone="neutral"` for secondary text, and the other tones only when their meaning fits, such as `success` for a finished lesson.',
      "Wrap HTML that you do not write by hand in `Prose`: a lesson in Markdown, a help article, or release notes. It styles headings, paragraphs, lists, links, inline code, code blocks, quotes, tables, pictures, and lines, without `@tailwindcss/typography`.",
      "Prose rules add no specificity, so a class on an element inside always wins. A `CodeBlock` inside Prose keeps its own look. To show highlighted code, render each `pre` as a `CodeBlock`.",
      "Prose sets no width. Keep lines short to read, for example with `max-w-prose`.",
      "Headings in Prose get a small scroll margin, so a `TableOfContents` link does not put them against the edge.",
    ],
    api: [
      {
        name: "Heading",
        description:
          "A title in Fredoka, semibold, balanced over its lines. Pass `asChild` to use another element.",
        props: [
          {
            name: "level",
            type: "1 | 2 | 3 | 4 | 5 | 6",
            default: "2",
            description: "The heading level. It sets the element.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "xl" | "2xl"',
            description:
              "How big it looks. By default `xl` for level 1, `lg` for 2, `md` for 3, and `sm` for 4 to 6.",
          },
        ],
      },
      {
        name: "Text",
        description:
          "Body text in Nunito, semibold, without one lonely word on the last line. It renders a `p`.",
        props: [
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "The size of the text.",
          },
          {
            name: "tone",
            type: '"neutral" | "primary" | "success" | "warning" | "info" | "destructive" | "xp" | "streak"',
            description: "The color. Leave it out to take the color around it.",
          },
        ],
      },
      {
        name: "Prose",
        description:
          "Styles the HTML inside it. It renders a `div`. Pass `asChild` with `<article>` inside for a whole article.",
        props: [],
      },
    ],
    keyboard: [],
    accessibility: [
      "Pick `level` from the outline of the page, not from the size you want. Screen reader users jump between headings by level.",
      "Every tone has 4.5:1 contrast on the page and on its soft tint, in light and dark mode.",
      "Links in Prose are underlined, not only colored, and show the focus ring.",
      "Code blocks in Prose read left to right, also on a right-to-left page, and scroll sideways inside their card.",
    ],
  },
  "wheel-picker": {
    anatomy: `<WheelPickerGroup>
  <WheelPicker>
    <WheelPickerItem />
  </WheelPicker>
</WheelPickerGroup>`,
    demos: ["wheel-picker", "wheel-picker-sheet"],
    item: "wheel-picker",
    lede: "A phone-style wheel that people spin to pick one value, such as a time, an age, or a quantity. A band in the middle shows the chosen row, and each step ticks.",
    notes: [
      "Use it on a phone for a value from a long, ordered list, often in a sheet. For a short list, use a select or a radio group. For a small count, use a number stepper.",
      "Put several wheels in a `WheelPickerGroup` for hours and minutes, or a day, a month, and a year. The group draws one band across them. Put a separator, such as a colon, between wheels as a `span` with `aria-hidden`.",
      "Pass `value` or `defaultValue`, so the wheel starts on a row. The value changes when the wheel comes to rest, not while it spins.",
      "It scrolls with the platform's own scroll snap, so a finger, a mouse wheel, and a trackpad all spin it. At the first or last row, the scroll moves on to the page, so the wheel never traps it.",
      "Press a row to spin to it. A soft tick plays as each row passes the band, with a `FeedbackProvider`. It does not tick when the page loads.",
      'A time reads hours first, from left to right, in every language. Give a time group `dir="ltr"`, so a right-to-left layout does not swap the hours and the minutes. Let a date follow the reading direction.',
      "The wheel does not loop: after 59 comes the end, not 00.",
    ],
    baseUi: "radio-group",
    api: [
      {
        name: "WheelPicker",
        baseUi: "RadioGroup",
        description: "One wheel. It renders a Base UI radio group.",
        props: [
          {
            name: "value",
            type: "Value",
            description: "The chosen value, when you control it.",
          },
          {
            name: "defaultValue",
            type: "Value",
            description:
              "The value chosen at the start, when the wheel controls itself.",
          },
          {
            name: "onValueChange",
            type: "(value: Value, details) => void",
            description:
              "Called when the wheel comes to rest on another row, or a key or a press picks one.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays a soft tick as each row passes the band. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims the wheel and stops it.",
          },
          {
            name: "name",
            type: "string",
            description: "The field name, when the wheel is part of a form.",
          },
        ],
      },
      {
        name: "WheelPickerItem",
        baseUi: "Radio.Root",
        description: "One row. Give it a `value` and the words people see.",
        props: [
          {
            name: "value",
            type: "Value",
            description: "Required. The value the row stands for.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description:
              "Dims the row. A wheel that stops on it glides back to the chosen row.",
          },
        ],
      },
      {
        name: "WheelPickerGroup",
        description:
          "Wheels side by side, with one band across them. It renders a `div` with the `group` role.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: "Tab",
        action: "Moves to the chosen row of each wheel in turn.",
      },
      {
        keys: "ArrowDown ArrowRight",
        action: "Picks the next row.",
      },
      {
        keys: "ArrowUp ArrowLeft",
        action: "Picks the row before.",
      },
      { keys: "PageDown PageUp", action: "Moves five rows down or up." },
      { keys: "Home End", action: "Picks the first or the last row." },
    ],
    accessibility: [
      'Each wheel is a radio group, and each row is a radio, so screen readers read "Minutes, radio group, 30, 7 of 12". Name each wheel with `aria-label` or `aria-labelledby`, and name a `WheelPickerGroup` too.',
      "Base UI gives the arrow keys and roving focus. Bloopy adds Home, End, Page Up, and Page Down, which Base UI radio groups do not have.",
      "Screen readers can also move with their own swipes or arrow keys, which pick the next radio, and the wheel spins to it.",
      "Rows fade toward the top and the bottom, but every row stays in the accessibility tree.",
      "With reduced motion, a key or a press jumps to the row instead of gliding.",
    ],
  },
  "xp-bar": {
    demos: ["xp-bar"],
    item: "xp-bar",
    lede: "An experience bar. When XP goes up, the fill slides forward, a shine sweeps across, and a +XP chip floats up.",
    notes: [
      "Pass `level` to show it in a star at the start.",
      "It plays the reward cue when XP goes up. Pass `cue={false}` to turn it off.",
    ],
    api: [
      {
        name: "XpBar",
        description: "It renders a `div` and takes its props.",
        props: [
          {
            name: "value",
            type: "number",
            description: "Required. XP earned in the current level.",
          },
          {
            name: "max",
            type: "number",
            description: "Required. XP needed to finish the current level.",
          },
          {
            name: "level",
            type: "number",
            description: "The current level, shown in a star at the start.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the reward cue when XP goes up. Needs a `FeedbackProvider`.",
          },
        ],
      },
    ],
    keyboard: [],
    accessibility: [
      'Has the `progressbar` role, with a name such as "Level 5 experience" and a value such as "40 of 100 XP".',
      "The +XP chip is in a polite live region, so screen readers announce each gain.",
      "With reduced motion, the shine does not show, the fill jumps to its value, and the +XP chip fades in place instead of floating up.",
    ],
  },
} satisfies Record<string, ComponentDoc>;

export const componentDocs = new Map<string, ComponentDoc>(
  Object.entries(docs)
);
