/**
 * The block packs on the Blocks page. The paid blocks live in the private `bloopy-blocks`
 * repository, whose `catalog.ts` holds the same list. Change both together.
 *
 * Each pack has one free block, which lives in `packages/ui/src/blocks/` and has a docs page.
 */

interface PaidBlock {
  /** The item name in the paid registry. */
  name: string;
  title: string;
  description: string;
}

interface Pack {
  id: string;
  title: string;
  /** The free block of this pack, in the public registry. */
  free: string;
  blocks: PaidBlock[];
}

export const packs: Pack[] = [
  {
    blocks: [
      {
        description:
          "Bloop asks for a daily goal, and each goal is a big choice to press. Continue waits until one is picked.",
        name: "goal-picker",
        title: "Goal picker",
      },
      {
        description:
          "Name, email, and password with errors next to each field, buttons for other sign-in services, and a way in for people who have an account.",
        name: "sign-up",
        title: "Sign up",
      },
      {
        description:
          "The screen before the system's notification prompt: a sample reminder and a choice of time, so people say yes for a reason.",
        name: "notification-ask",
        title: "Notification ask",
      },
      {
        description:
          "People name themselves and pick the color of their Bloop, which changes as they pick.",
        name: "profile-setup",
        title: "Profile setup",
      },
    ],
    free: "welcome",
    id: "onboarding",
    title: "Onboarding",
  },
  {
    blocks: [
      {
        description:
          "What people get, plans as big cards to press, one main button, and the terms right under it.",
        name: "paywall",
        title: "Paywall",
      },
      {
        description:
          "Spend gems on power-ups. Each item shows its price on a button, and says how many gems people are short.",
        name: "gem-shop",
        title: "Gem shop",
      },
      {
        description:
          "Bloop is sad, a timer shows the next heart, and three honest ways to keep going wait at the bottom.",
        name: "out-of-hearts",
        title: "Out of hearts",
      },
    ],
    free: "purchase-success",
    id: "paywall-and-shop",
    title: "Paywall and shop",
  },
  {
    blocks: [
      {
        description:
          "The ring fills with the XP from this lesson. Confetti bursts when the goal is met, and today's stats sit below.",
        name: "daily-goal",
        title: "Daily goal",
      },
      {
        description:
          "A big badge turns to the new level, confetti bursts, and the rewards of the new level show below.",
        name: "level-up",
        title: "Level up",
      },
      {
        description:
          "XP each day as bars with the best day in words, the streak, and the week's totals, with a Share button.",
        name: "weekly-recap",
        title: "Weekly recap",
      },
      {
        description:
          "The end of a league week: Bloop reacts, the title says where the person goes, and the final table shows who moved.",
        name: "league-results",
        title: "League results",
      },
    ],
    free: "streak-milestone",
    id: "streaks-and-progress",
    title: "Streaks and progress",
  },
];
