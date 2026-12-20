/**
 * The source of the Bloopy shadcn registry. Each item lists the files it ships.
 * apps/www/scripts/build-registry.ts turns it into public/r/*.json. Add every new component and
 * block here.
 */

/**
 * `registry:theme` is the Bloopy theme (`theme`) or a preset that changes some of its tokens.
 * A preset's source lives in `src/themes/`, and it installs on top of the Bloopy theme.
 *
 * `registry:block` is a whole screen built from Bloopy components, such as `lesson-complete`.
 * Its source lives in `src/blocks/`, and it installs into `components/`, next to `components/ui/`.
 */
export type RegistryItemType =
  | "registry:theme"
  | "registry:lib"
  | "registry:hook"
  | "registry:ui"
  | "registry:block";

export interface RegistrySourceItem {
  name: string;
  type: RegistryItemType;
  title: string;
  description: string;
  /** Paths relative to packages/ui. */
  files: string[];
}

export const registry = {
  homepage: "https://github.com/outlier-hq/bloopy",
  name: "bloopy",
  items: [
    {
      name: "theme",
      type: "registry:theme",
      title: "Theme",
      description:
        "The Bloopy design tokens: the candy palette, light and dark mode, radii, press depth, springs, and the chunky utilities.",
      files: ["src/styles.css"],
    },
    {
      name: "theme-lagoon",
      type: "registry:theme",
      title: "Lagoon theme",
      description:
        "A theme preset: teal on cool sea-glass surfaces, a deep navy night, and smaller corners. Add it after the Bloopy theme.",
      files: ["src/themes/lagoon.css"],
    },
    {
      name: "theme-sorbet",
      type: "registry:theme",
      title: "Sorbet theme",
      description:
        "A theme preset: berry on warm cream surfaces, a cocoa night, rounder corners, and a deeper press. Add it after the Bloopy theme.",
      files: ["src/themes/sorbet.css"],
    },
    {
      name: "theme-blueberry",
      type: "registry:theme",
      title: "Blueberry theme",
      description:
        "A theme preset: royal blue on cool surfaces, a deep indigo night, very round corners, and the deepest press. Add it after the Bloopy theme.",
      files: ["src/themes/blueberry.css"],
    },
    {
      name: "theme-licorice",
      type: "registry:theme",
      title: "Licorice theme",
      description:
        "A theme preset: black and white on neutral gray surfaces, crisp corners, and a shallow press, calm enough for dashboards. Add it after the Bloopy theme.",
      files: ["src/themes/licorice.css"],
    },
    {
      name: "theme-toffee",
      type: "registry:theme",
      title: "Toffee theme",
      description:
        "A theme preset: caramel on oat surfaces, an espresso night, and a slightly deeper press. Add it after the Bloopy theme.",
      files: ["src/themes/toffee.css"],
    },
    {
      name: "feedback",
      type: "registry:lib",
      title: "Feedback",
      description:
        "Opt-in sound and haptics. Wrap your app in FeedbackProvider to turn them on.",
      files: ["src/lib/feedback.tsx"],
    },
    {
      name: "use-press",
      type: "registry:hook",
      title: "usePress",
      description:
        "Sets data-pressed while a control is held down and plays a feedback cue.",
      files: ["src/lib/use-press.ts"],
    },
    {
      name: "use-slider-touch",
      type: "registry:hook",
      title: "useSliderTouch",
      description:
        "Lets the page scroll over a slider on a touch screen. A finger on the track drags only after it moves along the slider.",
      files: ["src/lib/use-slider-touch.ts"],
    },
    {
      name: "use-sheet-query",
      type: "registry:hook",
      title: "useSheetQuery",
      description:
        "Tells whether the screen is a phone, so a component can show a bottom sheet there.",
      files: ["src/lib/use-sheet-query.ts"],
    },
    {
      name: "digits",
      type: "registry:lib",
      title: "Digits",
      description:
        "Gives each digit a cell of the same width, so a number that changes, such as a timer, keeps its width.",
      files: ["src/lib/digits.tsx"],
    },
    {
      name: "cut-off-text",
      type: "registry:lib",
      title: "Cut-off text",
      description:
        "Shows the full text of a title that ends with an ellipsis in the browser's tooltip, only while it does not fit.",
      files: ["src/lib/cut-off-text.ts"],
    },
    {
      name: "locale",
      type: "registry:lib",
      title: "Locale",
      description:
        "Translated words and number formats. Wrap your app in LocaleProvider with a language pack, or change only the words you want. English is built in.",
      files: ["src/lib/locale.tsx"],
    },
    {
      name: "locale-id",
      type: "registry:lib",
      title: "Indonesian words",
      description: "The Indonesian language pack for LocaleProvider.",
      files: ["src/locales/id.ts"],
    },
    {
      name: "locale-es",
      type: "registry:lib",
      title: "Spanish words",
      description: "The Spanish language pack for LocaleProvider.",
      files: ["src/locales/es.ts"],
    },
    {
      name: "locale-pt-br",
      type: "registry:lib",
      title: "Brazilian Portuguese words",
      description: "The Brazilian Portuguese language pack for LocaleProvider.",
      files: ["src/locales/pt-br.ts"],
    },
    {
      name: "locale-fr",
      type: "registry:lib",
      title: "French words",
      description: "The French language pack for LocaleProvider.",
      files: ["src/locales/fr.ts"],
    },
    {
      name: "locale-de",
      type: "registry:lib",
      title: "German words",
      description: "The German language pack for LocaleProvider.",
      files: ["src/locales/de.ts"],
    },
    {
      name: "locale-ja",
      type: "registry:lib",
      title: "Japanese words",
      description: "The Japanese language pack for LocaleProvider.",
      files: ["src/locales/ja.ts"],
    },
    {
      name: "locale-zh-cn",
      type: "registry:lib",
      title: "Simplified Chinese words",
      description: "The Simplified Chinese language pack for LocaleProvider.",
      files: ["src/locales/zh-cn.ts"],
    },
    {
      name: "locale-ar",
      type: "registry:lib",
      title: "Arabic words",
      description:
        "The Arabic language pack for LocaleProvider. It reads right to left, so also add a DirectionProvider.",
      files: ["src/locales/ar.ts"],
    },
    {
      name: "button",
      type: "registry:ui",
      title: "Button",
      description:
        "The chunky button and IconButton. They sink into their edge when pressed and spring back.",
      files: ["src/components/button.tsx"],
    },
    {
      name: "field",
      type: "registry:ui",
      title: "Field, Input, and Textarea",
      description:
        "A labeled field with a description, an error, and a character count, and a text input and a textarea in a soft well.",
      files: ["src/components/field.tsx"],
    },
    {
      name: "input-group",
      type: "registry:ui",
      title: "Input group",
      description:
        "An input with an icon, text, or a button at the start or end, plus a password input with a Show button and a search input with a clear button.",
      files: ["src/components/input-group.tsx"],
    },
    {
      name: "form",
      type: "registry:ui",
      title: "Form",
      description:
        "A form that checks its fields before it submits, and shows server errors on the fields they belong to.",
      files: ["src/components/form.tsx"],
    },
    {
      name: "fieldset",
      type: "registry:ui",
      title: "Fieldset",
      description: "Groups related fields under one legend.",
      files: ["src/components/fieldset.tsx"],
    },
    {
      name: "select",
      type: "registry:ui",
      title: "Select",
      description:
        "A select in a soft well that opens a raised list of big options, with a check mark that pops in.",
      files: ["src/components/select.tsx"],
    },
    {
      name: "combobox",
      type: "registry:ui",
      title: "Combobox",
      description:
        "An input in a soft well that filters a raised list of big options as you type, with chips for picking several.",
      files: ["src/components/combobox.tsx"],
    },
    {
      name: "calendar",
      type: "registry:ui",
      title: "Calendar",
      description:
        "A month of big round days. The chosen day pops up as a raised bubble, and the month buttons sink when pressed.",
      files: ["src/components/calendar.tsx"],
    },
    {
      name: "date-picker",
      type: "registry:ui",
      title: "Date picker",
      description:
        "A field in a soft well that opens a calendar for one day or a range, in a popover on a desktop and in a bottom sheet on a phone.",
      files: ["src/components/date-picker.tsx"],
    },
    {
      name: "date-field",
      type: "registry:ui",
      title: "Date field",
      description:
        "Three number boxes for a date people know, such as a birthday, in the order of their language. They move on when full and check for a real date.",
      files: ["src/components/date-field.tsx"],
    },
    {
      name: "time-picker",
      type: "registry:ui",
      title: "Time picker",
      description:
        "A field that opens hour and minute wheels, with AM and PM where the language uses a 12-hour clock, in a popover on a desktop and in a bottom sheet on a phone.",
      files: ["src/components/time-picker.tsx"],
    },
    {
      name: "otp-field",
      type: "registry:ui",
      title: "OTP field",
      description:
        "Big slots for a one-time sign-in code. It fills from a paste or the phone's suggestion, and shakes when the code is wrong.",
      files: ["src/components/otp-field.tsx"],
    },
    {
      name: "file-upload",
      type: "registry:ui",
      title: "File upload",
      description:
        "A drop zone with a big button that opens the file dialog, drag and drop on a desktop, checks for type, size, and count, and a list of files with thumbnails, progress, and remove buttons.",
      files: ["src/components/file-upload.tsx"],
    },
    {
      name: "color-picker",
      type: "registry:ui",
      title: "Color picker",
      description:
        "Big round swatches in the palette colors, with a check on the picked one, optional hue, saturation, and lightness sliders, and a hex field. Also a ColorSwatch to show a color.",
      files: ["src/components/color-picker.tsx"],
    },
    {
      name: "number-stepper",
      type: "registry:ui",
      title: "Number stepper",
      description:
        "A number with big chunky minus and plus buttons, and a tick at each step.",
      files: ["src/components/number-stepper.tsx"],
    },
    {
      name: "segmented-control",
      type: "registry:ui",
      title: "Segmented control",
      description:
        "A pill of segments where one is chosen, with a bubble that springs to it.",
      files: ["src/components/segmented-control.tsx"],
    },
    {
      name: "chip",
      type: "registry:ui",
      title: "Chip",
      description:
        "Pressable pills that people pick as many of as they like, such as topics, with a plus that turns into a check mark.",
      files: ["src/components/chip.tsx"],
    },
    {
      name: "toggle-button",
      type: "registry:ui",
      title: "Toggle button",
      description:
        "A chunky button that stays on or off, such as a favorite. Its icon fills in when it is on.",
      files: ["src/components/toggle-button.tsx"],
    },
    {
      name: "checkbox",
      type: "registry:ui",
      title: "Checkbox",
      description: "A chunky checkbox whose check mark pops in.",
      files: ["src/components/checkbox.tsx"],
    },
    {
      name: "checkbox-group",
      type: "registry:ui",
      title: "Checkbox group",
      description:
        "Chunky checkboxes that share one value, with a group label and a Select all box that shows a dash when only some are ticked.",
      files: ["src/components/checkbox-group.tsx"],
    },
    {
      name: "radio-group",
      type: "registry:ui",
      title: "Radio group",
      description: "Radios where only one can be chosen.",
      files: ["src/components/radio-group.tsx"],
    },
    {
      name: "rating",
      type: "registry:ui",
      title: "Rating",
      description:
        "Stars, or any icon, that people press to rate. Each star sinks when pressed. A read-only mode shows an average.",
      files: ["src/components/rating.tsx"],
    },
    {
      name: "switch",
      type: "registry:ui",
      title: "Switch",
      description: "An on and off switch with a stretchy thumb.",
      files: ["src/components/switch.tsx"],
    },
    {
      name: "slider",
      type: "registry:ui",
      title: "Slider",
      description:
        "A thick candy slider with a chunky thumb and a tick at each step.",
      files: ["src/components/slider.tsx"],
    },
    {
      name: "card",
      type: "registry:ui",
      title: "Card",
      description: "A raised surface that groups content.",
      files: ["src/components/card.tsx"],
    },
    {
      name: "list",
      type: "registry:ui",
      title: "List",
      description:
        "Chunky rows for an inbox, a list of lessons, or settings. Rows sink when pressed, in one card or as separate tiles.",
      files: ["src/components/list.tsx"],
    },
    {
      name: "leaderboard",
      type: "registry:ui",
      title: "Leaderboard",
      description:
        "People ranked by XP in chunky rows, with medals for the top three, the current person highlighted, and promotion and demotion zones.",
      files: ["src/components/leaderboard.tsx"],
    },
    {
      name: "poll",
      type: "registry:ui",
      title: "Poll",
      description:
        "A question people vote on with one tap. Then a bar for each option fills to its share with a spring, with the percentage, the count, and a check on their own vote.",
      files: ["src/components/poll.tsx"],
    },
    {
      name: "swipe-actions",
      type: "registry:ui",
      title: "Swipe actions",
      description:
        "List rows that people swipe to show actions, such as Archive and Delete. The actions are buttons in the tab order, and the swipe mirrors right to left.",
      files: ["src/components/swipe-actions.tsx"],
    },
    {
      name: "pull-to-refresh",
      type: "registry:ui",
      title: "Pull to refresh",
      description:
        "A scroll area that people pull down to refresh, with a ring that fills, a springy release, and a Refresh button for the keyboard.",
      files: ["src/components/pull-to-refresh.tsx"],
    },
    {
      name: "hold-button",
      type: "registry:ui",
      title: "Hold button",
      description:
        'A button that people press and hold to confirm, such as "Hold to delete". A fill sweeps across while they hold, and springs back if they let go early.',
      files: ["src/components/hold-button.tsx"],
    },
    {
      name: "slide-to-confirm",
      type: "registry:ui",
      title: "Slide to confirm",
      description:
        'A chunky thumb that people drag across a track to confirm, such as "Slide to pay". It springs back if they let go early, and works with the arrow keys.',
      files: ["src/components/slide-to-confirm.tsx"],
    },
    {
      name: "wheel-picker",
      type: "registry:ui",
      title: "Wheel picker",
      description:
        "A phone-style wheel that people spin to pick a time, an age, or a quantity, with a soft tick at each step. It uses native scroll snap and works with the keyboard.",
      files: ["src/components/wheel-picker.tsx"],
    },
    {
      name: "accordion",
      type: "registry:ui",
      title: "Accordion",
      description:
        "Chunky headers that sink when pressed and panels that spring open.",
      files: ["src/components/accordion.tsx"],
    },
    {
      name: "empty-state",
      type: "registry:ui",
      title: "Empty state",
      description:
        "Bloop, a title, a description, and a next step for a screen with nothing in it yet.",
      files: ["src/components/empty-state.tsx"],
    },
    {
      name: "alert",
      type: "registry:ui",
      title: "Alert",
      description:
        'A message inside a screen, such as "You are offline", in the info, success, warning, and destructive tones, with an icon or Bloop and an action.',
      files: ["src/components/alert.tsx"],
    },
    {
      name: "speech-bubble",
      type: "registry:ui",
      title: "Speech bubble",
      description:
        "What Bloop, or a tutor, says: a round bubble with a tail that points at the speaker and mirrors right to left.",
      files: ["src/components/speech-bubble.tsx"],
    },
    {
      name: "choice-group",
      type: "registry:ui",
      title: "Choice group",
      description:
        "Big pressable answer tiles with correct and incorrect states.",
      files: ["src/components/choice-group.tsx"],
    },
    {
      name: "answer-feedback",
      type: "registry:ui",
      title: "Answer feedback",
      description:
        "The panel that slides up after Check in a lesson: right or wrong, why, and Continue, with the success or error cue.",
      files: ["src/components/answer-feedback.tsx"],
    },
    {
      name: "badge",
      type: "registry:ui",
      title: "Badge",
      description: "A small pill for a status, a count, or a label.",
      files: ["src/components/badge.tsx"],
    },
    {
      name: "avatar",
      type: "registry:ui",
      title: "Avatar",
      description: "A round picture, or initials on a candy color.",
      files: ["src/components/avatar.tsx"],
    },
    {
      name: "avatar-group",
      type: "registry:ui",
      title: "Avatar group",
      description:
        'A stack of overlapping avatars with a ring and a +N count, for "3 friends are learning this".',
      files: ["src/components/avatar-group.tsx"],
    },
    {
      name: "progress",
      type: "registry:ui",
      title: "Progress",
      description: "A thick candy progress bar.",
      files: ["src/components/progress.tsx"],
    },
    {
      name: "steps",
      type: "registry:ui",
      title: "Steps",
      description:
        "Onboarding progress, such as step 2 of 4, as segments that fill or dots that grow.",
      files: ["src/components/steps.tsx"],
    },
    {
      name: "carousel",
      type: "registry:ui",
      title: "Carousel",
      description:
        "Slides that people swipe, such as welcome screens, with dots and next and previous buttons. It uses native scroll snap.",
      files: ["src/components/carousel.tsx"],
    },
    {
      name: "coach-marks",
      type: "registry:ui",
      title: "Coach marks",
      description:
        "A short tour that points at parts of a screen, one step at a time, with Next and Skip.",
      files: ["src/components/coach-marks.tsx"],
    },
    {
      name: "skeleton",
      type: "registry:ui",
      title: "Skeleton",
      description:
        "Soft blocks that breathe in place of content while it loads.",
      files: ["src/components/skeleton.tsx"],
    },
    {
      name: "spinner",
      type: "registry:ui",
      title: "Spinner",
      description:
        "Three candy dots that hop in turn while something loads, with a label for screen readers.",
      files: ["src/components/spinner.tsx"],
    },
    {
      name: "tabs",
      type: "registry:ui",
      title: "Tabs",
      description:
        "Tabs that look like a segmented control, with a springy indicator.",
      files: ["src/components/tabs.tsx"],
    },
    {
      name: "dialog",
      type: "registry:ui",
      title: "Dialog",
      description: "A window that pops in with a spring.",
      files: ["src/components/dialog.tsx"],
    },
    {
      name: "alert-dialog",
      type: "registry:ui",
      title: "Alert dialog",
      description:
        "A dialog that asks people to confirm an action they cannot undo, such as quitting a lesson.",
      files: ["src/components/alert-dialog.tsx"],
    },
    {
      name: "sheet",
      type: "registry:ui",
      title: "Sheet",
      description: "A bottom sheet that people swipe down to close.",
      files: ["src/components/sheet.tsx"],
    },
    {
      name: "toast",
      type: "registry:ui",
      title: "Toast",
      description: "Toasts at the top of the screen, with a cue for each type.",
      files: ["src/components/toast.tsx"],
    },
    {
      name: "tooltip",
      type: "registry:ui",
      title: "Tooltip",
      description: "A short hint in a dark bubble.",
      files: ["src/components/tooltip.tsx"],
    },
    {
      name: "popover",
      type: "registry:ui",
      title: "Popover",
      description: "A card bubble of extra content.",
      files: ["src/components/popover.tsx"],
    },
    {
      name: "menu",
      type: "registry:ui",
      title: "Menu",
      description:
        "A list of big pressable actions. It drops down on a desktop and slides up as a bottom sheet on a phone.",
      files: ["src/components/menu.tsx"],
    },
    {
      name: "context-menu",
      type: "registry:ui",
      title: "Context menu",
      description:
        "A menu that opens on right-click or long press, with the look of Menu.",
      files: ["src/components/context-menu.tsx"],
    },
    {
      name: "menubar",
      type: "registry:ui",
      title: "Menubar",
      description:
        "A bar of menus at the top of a desktop app, such as File, Edit, and View.",
      files: ["src/components/menubar.tsx"],
    },
    {
      name: "navigation-menu",
      type: "registry:ui",
      title: "Navigation menu",
      description:
        "Site header links with pressable triggers that open springy panels of links.",
      files: ["src/components/navigation-menu.tsx"],
    },
    {
      name: "breadcrumb",
      type: "registry:ui",
      title: "Breadcrumb",
      description:
        "The trail of pages above the current one, with a menu for a long middle.",
      files: ["src/components/breadcrumb.tsx"],
    },
    {
      name: "kbd",
      type: "registry:ui",
      title: "Kbd",
      description:
        "A chunky keyboard key, and a group for shortcuts such as Ctrl K.",
      files: ["src/components/kbd.tsx"],
    },
    {
      name: "sidebar",
      type: "registry:ui",
      title: "Sidebar",
      description:
        "A side panel for a desktop app that collapses to icons and becomes a sheet on a phone.",
      files: ["src/components/sidebar.tsx"],
    },
    {
      name: "command-palette",
      type: "registry:ui",
      title: "Command palette",
      description:
        "Search for any action, in a dialog on a desktop and a bottom sheet on a phone.",
      files: ["src/components/command-palette.tsx"],
    },
    {
      name: "tab-bar",
      type: "registry:ui",
      title: "Tab bar",
      description: "The bottom navigation bar of a mobile app.",
      files: ["src/components/tab-bar.tsx"],
    },
    {
      name: "top-app-bar",
      type: "registry:ui",
      title: "Top app bar",
      description:
        "The bar at the top of a phone screen, with a back button, a title, and actions. It shows an edge once content scrolls under it.",
      files: ["src/components/top-app-bar.tsx"],
    },
    {
      name: "fab",
      type: "registry:ui",
      title: "Floating action button",
      description:
        "One big round button for the main action of a screen. It floats above the content and keeps clear of the home indicator.",
      files: ["src/components/fab.tsx"],
    },
    {
      name: "mascot",
      type: "registry:ui",
      title: "Mascot",
      description: "Bloop, the candy blob mascot, with five moods.",
      files: ["src/components/mascot.tsx"],
    },
    {
      name: "confetti",
      type: "registry:ui",
      title: "Confetti",
      description: "A dependency-free burst of candy confetti.",
      files: ["src/components/confetti.ts"],
    },
    {
      name: "xp-bar",
      type: "registry:ui",
      title: "XP bar",
      description: "An experience bar that floats a +XP chip when XP goes up.",
      files: ["src/components/xp-bar.tsx"],
    },
    {
      name: "progress-ring",
      type: "registry:ui",
      title: "Progress ring",
      description:
        "A chunky ring for a daily goal, with content in the middle. It bumps when the goal is met.",
      files: ["src/components/progress-ring.tsx"],
    },
    {
      name: "hearts",
      type: "registry:ui",
      title: "Hearts",
      description:
        "Lives as hearts, in a row or as one heart and a count. A lost heart pops off.",
      files: ["src/components/hearts.tsx"],
    },
    {
      name: "countdown",
      type: "registry:ui",
      title: "Countdown",
      description:
        "A timer for a timed quiz or an offer, as a ring that drains or as text. It turns yellow as time runs out.",
      files: ["src/components/countdown.tsx"],
    },
    {
      name: "number-ticker",
      type: "registry:ui",
      title: "Number ticker",
      description:
        "A number that counts up to its value and bumps, for XP, coins, and streaks.",
      files: ["src/components/number-ticker.tsx"],
    },
    {
      name: "streak",
      type: "registry:ui",
      title: "Streak",
      description: "A streak counter, a week of flames, and the flame icon.",
      files: ["src/components/streak.tsx"],
    },
    {
      name: "achievement",
      type: "registry:ui",
      title: "Achievement",
      description: "Candy medals for achievements, locked or unlocked.",
      files: ["src/components/achievement.tsx"],
    },
    {
      name: "celebration",
      type: "registry:ui",
      title: "Celebration",
      description: "A full-screen moment with confetti for big wins.",
      files: ["src/components/celebration.tsx"],
    },
    {
      name: "direction",
      type: "registry:ui",
      title: "Direction",
      description:
        "DirectionProvider, which turns on right-to-left keys and layout for every component.",
      files: ["src/components/direction.tsx"],
    },
    {
      name: "provider",
      type: "registry:ui",
      title: "Provider",
      description:
        "BloopyProvider, one provider for the reading direction, the language, sound and haptics, and the CSP nonce. It also exports Base UI's CSPProvider.",
      files: ["src/components/provider.tsx"],
    },
    {
      name: "table",
      type: "registry:ui",
      title: "Table",
      description:
        "A table in a raised, rounded card. It scrolls sideways inside the card on a phone, and numbers line up in columns.",
      files: ["src/components/table.tsx"],
    },
    {
      name: "pagination",
      type: "registry:ui",
      title: "Pagination",
      description:
        'Round page links that press like buttons, with Previous and Next. On a phone it shows "Page 2 of 9" instead of the page links.',
      files: ["src/components/pagination.tsx"],
    },
    {
      name: "data-table",
      type: "registry:ui",
      title: "Data table",
      description:
        "A table that people sort, search, and select, on TanStack Table. Headers press to sort, a menu hides columns, and pagination follows the table.",
      files: ["src/components/data-table.tsx"],
    },
    {
      name: "toolbar",
      type: "registry:ui",
      title: "Toolbar",
      description:
        "A raised bar of tools, toggles, and separators. The arrow keys move between tools in the reading direction.",
      files: ["src/components/toolbar.tsx"],
    },
    {
      name: "preview-card",
      type: "registry:ui",
      title: "Preview card",
      description:
        "A peek at what a link leads to, on hover or focus, with the look of a popover.",
      files: ["src/components/preview-card.tsx"],
    },
    {
      name: "scroll-area",
      type: "registry:ui",
      title: "Scroll area",
      description:
        "A box that scrolls its content, with round, chunky scrollbars that show on hover and while scrolling.",
      files: ["src/components/scroll-area.tsx"],
    },
    {
      name: "meter",
      type: "registry:ui",
      title: "Meter",
      description:
        "A thick bar for a value in a known range, such as storage used. It looks like a progress bar.",
      files: ["src/components/meter.tsx"],
    },
    {
      name: "chart",
      type: "registry:ui",
      title: "Chart",
      description:
        "Bar, line, and area charts on Recharts, with chunky candy bars, thick round lines, a popover tooltip, and legend pills. Each series takes a Bloopy color from a config.",
      files: ["src/components/chart.tsx"],
    },
    {
      name: "collapsible",
      type: "registry:ui",
      title: "Collapsible",
      description:
        'One section that opens and closes, such as "Show more", with a trigger that presses.',
      files: ["src/components/collapsible.tsx"],
    },
    {
      name: "separator",
      type: "registry:ui",
      title: "Separator",
      description: "A thick, round line between groups of content.",
      files: ["src/components/separator.tsx"],
    },
    {
      name: "code-block",
      type: "registry:ui",
      title: "Code block",
      description:
        "Code in a raised card, highlighted by Shiki with the candy inks, with a file name, a language pill, line numbers, marked lines, and a copy button that presses.",
      files: ["src/components/code-block.tsx"],
    },
    {
      name: "resizable",
      type: "registry:ui",
      title: "Resizable",
      description:
        "Panels side by side or stacked, with a line between them that people drag or move with the arrow keys. An optional chunky grip sinks while it is dragged.",
      files: ["src/components/resizable.tsx"],
    },
    {
      name: "autocomplete",
      type: "registry:ui",
      title: "Autocomplete",
      description:
        "A text input in a soft well that suggests values as you type, such as a city or a username. The typed text is the value.",
      files: ["src/components/autocomplete.tsx"],
    },
    {
      name: "native-select",
      type: "registry:ui",
      title: "Native select",
      description:
        "The browser's own select in the soft well of the Select trigger, with a chunky chevron. Phones open their own picker.",
      files: ["src/components/native-select.tsx"],
    },
    {
      name: "toggle-group",
      type: "registry:ui",
      title: "Toggle group",
      description:
        "A row or column of chunky toggle buttons, with one or many on, such as text formatting or list filters.",
      files: ["src/components/toggle-group.tsx"],
    },
    {
      name: "button-group",
      type: "registry:ui",
      title: "Button group",
      description:
        "Buttons joined into one chunky bar, such as Previous and Next or a split button. Each button still sinks on its own.",
      files: ["src/components/button-group.tsx"],
    },
    {
      name: "copy-button",
      type: "registry:ui",
      title: "Copy button",
      description:
        "A chunky button that copies a value, turns into a check and “Copied”, plays the success cue, and says so when the browser blocks the clipboard.",
      files: ["src/components/copy-button.tsx"],
    },
    {
      name: "typography",
      type: "registry:ui",
      title: "Typography",
      description:
        "Headings in the round display font with a level apart from the size, body text with sizes and tones, and Prose, which styles rendered Markdown or CMS HTML in the Bloopy look.",
      files: ["src/components/typography.tsx"],
    },
    {
      name: "link",
      type: "registry:ui",
      title: "Link",
      description:
        "A link inside text, underlined in the brand color, with a thicker underline on hover, a focus ring, a router `render`, and an `external` mode that opens a new tab and says so to screen readers.",
      files: ["src/components/link.tsx"],
    },
    {
      name: "skip-link",
      type: "registry:ui",
      title: "Skip link",
      description:
        "A “Skip to content” link that stays hidden until a keyboard user reaches it, then moves focus to the main content.",
      files: ["src/components/skip-link.tsx"],
    },
    {
      name: "indicator",
      type: "registry:ui",
      title: "Indicator",
      description:
        "A dot or a count on the corner of a tab, an icon button, or an avatar, such as unread messages or “online”. It caps at 99+ and pops when the count changes.",
      files: ["src/components/indicator.tsx"],
    },
    {
      name: "timeline",
      type: "registry:ui",
      title: "Timeline",
      description:
        "Dated events in order, such as a learning history or an order status, with round dots that show done, now, and coming up. Vertical or horizontal.",
      files: ["src/components/timeline.tsx"],
    },
    {
      name: "stat",
      type: "registry:ui",
      title: "Stat",
      description:
        "A big number with a label, an icon, and a change such as “+12% this week”, for profile stats and dashboards. A group wraps on phones.",
      files: ["src/components/stat.tsx"],
    },
    {
      name: "points-counter",
      type: "registry:ui",
      title: "Points counter",
      description:
        "An icon and an amount for the top bar of a game, such as gems or coins. The icon pops and the number counts up when it changes.",
      files: ["src/components/points-counter.tsx"],
    },
    {
      name: "aspect-ratio",
      type: "registry:ui",
      title: "Aspect ratio",
      description:
        "A box that keeps its shape as its width changes, for pictures, video, and lesson thumbnails.",
      files: ["src/components/aspect-ratio.tsx"],
    },
    {
      name: "table-of-contents",
      type: "registry:ui",
      title: "Table of contents",
      description:
        'Links to the headings of a long page, with the current section marked as people scroll. A sidebar list on a desktop and a collapsed "On this page" on a phone.',
      files: ["src/components/table-of-contents.tsx"],
    },
    {
      name: "tree-view",
      type: "registry:ui",
      title: "Tree view",
      description:
        "A nested list of branches that open and close, with guide lines, for a course outline, a file list, or docs navigation. Built from disclosures, so every row is a plain button or link.",
      files: ["src/components/tree-view.tsx"],
    },
    {
      name: "infinite-scroll",
      type: "registry:ui",
      title: "Infinite scroll",
      description:
        "Loads the next page as people scroll near the end of a list, with a spinner, an end message, and a Load more button for the keyboard and screen readers.",
      files: ["src/components/infinite-scroll.tsx"],
    },
    {
      name: "lesson-complete",
      type: "registry:block",
      title: "Lesson complete",
      description:
        "A lesson-complete screen: Bloop cheers, confetti bursts, the stats count up, the XP bar fills, the streak grows, and a big Continue button waits at the bottom.",
      files: ["src/blocks/lesson-complete.tsx"],
    },
    {
      name: "welcome",
      type: "registry:block",
      title: "Welcome",
      description:
        "The first screen of an app: slides with Bloop that say what the app does, dots, one Next button that turns into Get started, and a way in for people who already have an account.",
      files: ["src/blocks/welcome.tsx"],
    },
    {
      name: "purchase-success",
      type: "registry:block",
      title: "Purchase success",
      description:
        "The screen after a purchase: Bloop cheers, confetti bursts, a badge names the plan, and a short list shows what the person unlocked.",
      files: ["src/blocks/purchase-success.tsx"],
    },
    {
      name: "streak-milestone",
      type: "registry:block",
      title: "Streak milestone",
      description:
        "The screen for a streak milestone: the big flame grows by a day, confetti bursts, and the week shows each day the goal was met.",
      files: ["src/blocks/streak-milestone.tsx"],
    },
  ],
} satisfies { homepage: string; name: string; items: RegistrySourceItem[] };
