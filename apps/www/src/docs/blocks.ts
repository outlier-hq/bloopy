/**
 * The content of each block page. A block is a whole screen built from Bloopy components. Its demo
 * lives in `src/demos`, and the page shows it in a phone frame.
 */

export interface BlockDoc {
  /** One or two sentences under the title. */
  lede: string;
  /** The registry item to install. */
  item: string;
  /** The demo file name in `src/demos`, without the extension. */
  demo: string;
  /** The docs slugs of the components the block is built from. */
  uses: string[];
  /** Short rules for using the block well. */
  notes: string[];
  /** What screen reader and keyboard users get, and what the app must provide. */
  accessibility: string[];
}

const docs = {
  "lesson-complete": {
    accessibility: [
      "The screen is a region named by its title, which is an `h1`.",
      "Screen readers read each final number once, never the numbers in between, and hear the XP gain from `XpBar`.",
      "The time reads as minutes and seconds, not as a clock.",
      "With reduced motion, confetti and the pop-in stay off, and the numbers show their final values at once.",
      "Continue is a real button at the bottom of the screen. Move focus to the title when the screen opens, so screen readers start there.",
    ],
    demo: "lesson-complete",
    item: "lesson-complete",
    lede: "The screen at the end of a lesson. Bloop cheers, confetti bursts, the stats count up, the XP bar fills, and the streak grows by a day.",
    notes: [
      "Show it right after the last answer of a lesson, so the reward follows the work that earned it.",
      "Pass the XP from this lesson in `xp`, and the level after it in `level`. The bar fills from `level.value - xp` to `level.value`.",
      "Pass `achievement` only when this lesson unlocked one, so the screen stays short.",
      'It fills the screen with `h-dvh` and keeps clear of the notch and the home indicator. Pass `className="h-full"` to fit it in a smaller box.',
      "Continue is the one primary button on the screen. Go to the next lesson or back home in `onContinue`.",
      "It is your code after you install it. Change the copy, the stats, and the order of the rewards to fit your app.",
    ],
    uses: [
      "mascot",
      "confetti",
      "number-ticker",
      "xp-bar",
      "streak",
      "achievement",
      "card",
      "button",
    ],
  },
  "purchase-success": {
    accessibility: [
      "The screen is a region named by its title, which is an `h1`.",
      "The perks are a list with a name, so screen readers say how many there are.",
      "With reduced motion, confetti and the pop-in stay off.",
      "Continue is a real button at the bottom of the screen. Move focus to the title when the screen opens, so screen readers start there.",
    ],
    demo: "purchase-success",
    item: "purchase-success",
    lede: "The screen after a purchase. Bloop cheers, confetti bursts, and a short list shows what the person unlocked. A free block from the Paywall and shop pack.",
    notes: [
      "Show it only after the payment succeeds, never while it is pending.",
      'Keep `perks` to three or four, and name each one by what people can do now, such as "Unlimited hearts".',
      "Put the renewal date or the receipt link in `note`, so the screen stays honest about what happens next.",
      'It fills the screen with `h-dvh` and keeps clear of the notch and the home indicator. Pass `className="h-full"` to fit it in a smaller box.',
      "It is your code after you install it. Change the copy and the perks to fit your app.",
    ],
    uses: ["mascot", "confetti", "badge", "list", "button"],
  },
  "streak-milestone": {
    accessibility: [
      "The screen is a region named by its title, which is an `h1`.",
      "The streak counter is an `output`, so screen readers hear the new count once it grows.",
      "Each day of the week says whether its goal was met, not only with a lit flame.",
      "With reduced motion, confetti, the pop-in, and the flame's wiggle stay off.",
    ],
    demo: "streak-milestone",
    item: "streak-milestone",
    lede: "The screen for a streak milestone, such as 30 days in a row. The big flame grows by a day, confetti bursts, and the week shows each day the goal was met. A free block from the Streaks and progress pack.",
    notes: [
      "Show it at milestones only, such as 7, 30, 100, and 365 days. On other days, the streak on the lesson-complete screen is enough.",
      "Pass the streak with today included. The flame grows from one day less.",
      "Pass `onShare` to show a Share button, and open the platform's share sheet with `navigator.share` in it.",
      'It fills the screen with `h-dvh` and keeps clear of the notch and the home indicator. Pass `className="h-full"` to fit it in a smaller box.',
    ],
    uses: ["streak", "confetti", "card", "button"],
  },
  welcome: {
    accessibility: [
      "The screen is a carousel named by `label`. Each slide is a group named by its title.",
      "The main button stays the same element as it changes from Next to Get started, so keyboard focus stays on it.",
      "Each dot is a button that names its slide. The slides never move by themselves.",
      "With reduced motion, the slides jump instead of scrolling, and Bloop does not pop in.",
    ],
    demo: "welcome",
    item: "welcome",
    lede: "The first screen of an app: a few slides with Bloop that say what it does. People swipe or press Next, and the last slide starts sign-up. A free block from the Onboarding pack.",
    notes: [
      "Keep it to three or four slides, each with one idea in a few words.",
      'Pass `onSignIn` to show "I already have an account", so people who return skip the slides.',
      "Pass `art` on a slide to show your own picture instead of Bloop.",
      'It fills the screen with `h-dvh` and keeps clear of the notch and the home indicator. Pass `className="h-full"` to fit it in a smaller box.',
    ],
    uses: ["carousel", "mascot", "button"],
  },
} satisfies Record<string, BlockDoc>;

export const blockDocs = new Map<string, BlockDoc>(Object.entries(docs));
