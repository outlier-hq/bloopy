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
} satisfies Record<string, BlockDoc>;

export const blockDocs = new Map<string, BlockDoc>(Object.entries(docs));
