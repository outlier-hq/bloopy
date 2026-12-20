/**
 * The docs pages, in sidebar order. Plain data, so vite.config.ts can read it to write one HTML
 * file per route.
 */

interface DocLink {
  slug: string;
  title: string;
}

export interface DocGroup {
  title: string;
  links: DocLink[];
}

export const docGroups: DocGroup[] = [
  {
    links: [
      { slug: "getting-started", title: "Getting started" },
      { slug: "principles", title: "Principles" },
      { slug: "theme", title: "Theme" },
      { slug: "sound-and-haptics", title: "Sound and haptics" },
      { slug: "right-to-left", title: "Right to left" },
      { slug: "safe-areas", title: "Safe areas" },
      { slug: "translate", title: "Translate Bloopy" },
      { slug: "forms", title: "Forms" },
      { slug: "for-agents", title: "For AI agents" },
      { slug: "lint-rules", title: "Lint rules" },
    ],
    title: "Start",
  },
  {
    links: [
      { slug: "button", title: "Button" },
      { slug: "button-group", title: "Button group" },
      { slug: "copy-button", title: "Copy button" },
      { slug: "hold-button", title: "Hold button" },
      { slug: "field", title: "Field and Input" },
      { slug: "textarea", title: "Textarea" },
      { slug: "input-group", title: "Input group" },
      { slug: "form", title: "Form" },
      { slug: "fieldset", title: "Fieldset" },
      { slug: "otp-field", title: "OTP field" },
      { slug: "select", title: "Select" },
      { slug: "native-select", title: "Native select" },
      { slug: "combobox", title: "Combobox" },
      { slug: "autocomplete", title: "Autocomplete" },
      { slug: "date-picker", title: "Date picker" },
      { slug: "date-field", title: "Date field" },
      { slug: "time-picker", title: "Time picker" },
      { slug: "calendar", title: "Calendar" },
      { slug: "file-upload", title: "File upload" },
      { slug: "color-picker", title: "Color picker" },
      { slug: "checkbox", title: "Checkbox" },
      { slug: "checkbox-group", title: "Checkbox group" },
      { slug: "radio-group", title: "Radio group" },
      { slug: "switch", title: "Switch" },
      { slug: "slider", title: "Slider" },
      { slug: "slide-to-confirm", title: "Slide to confirm" },
      { slug: "wheel-picker", title: "Wheel picker" },
      { slug: "number-stepper", title: "Number stepper" },
      { slug: "segmented-control", title: "Segmented control" },
      { slug: "chip", title: "Chip" },
      { slug: "toggle-button", title: "Toggle button" },
      { slug: "toggle-group", title: "Toggle group" },
      { slug: "choice-group", title: "Choice group" },
      { slug: "rating", title: "Rating" },
      { slug: "poll", title: "Poll" },
    ],
    title: "Controls",
  },
  {
    links: [
      { slug: "card", title: "Card" },
      { slug: "typography", title: "Typography" },
      { slug: "link", title: "Link" },
      { slug: "list", title: "List" },
      { slug: "carousel", title: "Carousel" },
      { slug: "swipe-actions", title: "Swipe actions" },
      { slug: "pull-to-refresh", title: "Pull to refresh" },
      { slug: "infinite-scroll", title: "Infinite scroll" },
      { slug: "accordion", title: "Accordion" },
      { slug: "collapsible", title: "Collapsible" },
      { slug: "tree-view", title: "Tree view" },
      { slug: "separator", title: "Separator" },
      { slug: "empty-state", title: "Empty state" },
      { slug: "alert", title: "Alert" },
      { slug: "speech-bubble", title: "Speech bubble" },
      { slug: "code-block", title: "Code block" },
      { slug: "badge", title: "Badge" },
      { slug: "indicator", title: "Indicator" },
      { slug: "avatar", title: "Avatar" },
      { slug: "avatar-group", title: "Avatar group" },
      { slug: "aspect-ratio", title: "Aspect ratio" },
      { slug: "progress", title: "Progress" },
      { slug: "steps", title: "Steps" },
      { slug: "timeline", title: "Timeline" },
      { slug: "stat", title: "Stat" },
      { slug: "countdown", title: "Countdown" },
      { slug: "skeleton", title: "Skeleton" },
      { slug: "spinner", title: "Spinner" },
      { slug: "tabs", title: "Tabs" },
      { slug: "tab-bar", title: "Tab bar" },
      { slug: "top-app-bar", title: "Top app bar" },
      { slug: "fab", title: "Floating action button" },
    ],
    title: "Layout and display",
  },
  {
    links: [
      { slug: "dialog", title: "Dialog" },
      { slug: "alert-dialog", title: "Alert dialog" },
      { slug: "sheet", title: "Sheet" },
      { slug: "toast", title: "Toast" },
      { slug: "tooltip", title: "Tooltip" },
      { slug: "popover", title: "Popover" },
      { slug: "coach-marks", title: "Coach marks" },
      { slug: "menu", title: "Menu" },
    ],
    title: "Overlays",
  },
  {
    links: [
      { slug: "xp-bar", title: "XP bar" },
      { slug: "progress-ring", title: "Progress ring" },
      { slug: "streak", title: "Streak" },
      { slug: "points-counter", title: "Points counter" },
      { slug: "hearts", title: "Hearts" },
      { slug: "answer-feedback", title: "Answer feedback" },
      { slug: "leaderboard", title: "Leaderboard" },
      { slug: "number-ticker", title: "Number ticker" },
      { slug: "achievement", title: "Achievement" },
      { slug: "celebration", title: "Celebration" },
      { slug: "confetti", title: "Confetti" },
      { slug: "mascot", title: "Mascot" },
    ],
    title: "Reward kit",
  },
  {
    links: [
      { slug: "sidebar", title: "Sidebar" },
      { slug: "skip-link", title: "Skip link" },
      { slug: "command-palette", title: "Command palette" },
      { slug: "navigation-menu", title: "Navigation menu" },
      { slug: "menubar", title: "Menubar" },
      { slug: "context-menu", title: "Context menu" },
      { slug: "breadcrumb", title: "Breadcrumb" },
      { slug: "table-of-contents", title: "Table of contents" },
      { slug: "kbd", title: "Kbd" },
      { slug: "table", title: "Table" },
      { slug: "pagination", title: "Pagination" },
      { slug: "data-table", title: "Data table" },
      { slug: "toolbar", title: "Toolbar" },
      { slug: "preview-card", title: "Preview card" },
      { slug: "scroll-area", title: "Scroll area" },
      { slug: "resizable", title: "Resizable" },
      { slug: "meter", title: "Meter" },
      { slug: "chart", title: "Chart" },
    ],
    title: "Desktop",
  },
  {
    links: [
      { slug: "lesson-complete", title: "Lesson complete" },
      { slug: "welcome", title: "Welcome" },
      { slug: "purchase-success", title: "Purchase success" },
      { slug: "streak-milestone", title: "Streak milestone" },
    ],
    title: "Blocks",
  },
];

export const docLinks = docGroups.flatMap((group) => group.links);

/** Every route of the site, without the base path. */
export const routes = [
  "/",
  "/blocks",
  "/changelog",
  "/demo",
  "/themes",
  "/docs",
  ...docLinks.map((link) => `/docs/${link.slug}`),
];
