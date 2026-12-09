"use client";

import { createContext, use, useMemo } from "react";
import type { ReactNode } from "react";

/** Hours, minutes, and seconds, for the words of a countdown. */
export interface Duration {
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Every word that Bloopy components show or say, grouped by component. A string with a number in
 * it is a function, so each language can put the number where it belongs and pick the plural.
 * A language pack is a `Messages` object, such as `idMessages` from `locales/id.ts`.
 */
export interface Messages {
  achievement: {
    /** The name of the progress bar. */
    progress: string;
    /** Read after the title, with its own separator, such as ", unlocked". */
    unlocked: string;
    locked: string;
  };
  answerFeedback: {
    correct: string;
    incorrect: string;
  };
  autocomplete: {
    /** The name of the chevron button. */
    showSuggestions: string;
    /** Shown when no suggestion matches. The typed text still counts. */
    empty: string;
  };
  breadcrumb: {
    /** The name of the `nav`. */
    label: string;
    /** The name of the ellipsis button. */
    more: string;
  };
  button: {
    /** What screen readers hear while a button is `loading`. */
    loading: string;
  };
  calendar: {
    /** The name of today, from the full date, such as "Today, Wednesday, December 9, 2026". */
    today: (day: string) => string;
    /** The name of a chosen day. */
    selected: (day: string) => string;
  };
  carousel: {
    /** What screen readers call the carousel, in place of "region". */
    roleDescription: string;
    /** What screen readers call each slide, in place of "group". */
    slideRoleDescription: string;
    previous: string;
    next: string;
    /** The name of a slide without its own, such as "2 of 3". */
    slide: (slide: number, count: number) => string;
    /** The name of a dot, such as "Go to slide 2". */
    goTo: (slide: number) => string;
  };
  celebration: {
    action: string;
  };
  coachMarks: {
    next: string;
    back: string;
    skip: string;
    done: string;
  };
  codeBlock: {
    /** The language pill of plain text. */
    text: string;
  };
  colorPicker: {
    /** The name of the swatch group. */
    swatches: string;
    hue: string;
    saturation: string;
    lightness: string;
    /** The label of the hex code field. */
    hex: string;
    /** The names of the palette colors, for screen readers. */
    grape: string;
    bubblegum: string;
    tangerine: string;
    lemon: string;
    mint: string;
    sky: string;
  };
  combobox: {
    clear: string;
    /** The name of the chevron button. */
    showOptions: string;
    /** The verb of a chip's remove button. Screen readers hear it before the chip's text. */
    remove: string;
    empty: string;
  };
  commandPalette: {
    label: string;
    search: string;
    empty: string;
    upArrow: string;
    downArrow: string;
    enterKey: string;
    escapeKey: string;
    move: string;
    pick: string;
    close: string;
  };
  copyButton: {
    copy: string;
    copied: string;
    /** Shown when the browser blocks the clipboard. */
    failed: string;
  };
  countdown: {
    /** What screen readers hear, such as "1 minute 30 seconds left". Parts at 0 are left out. */
    timeLeft: (time: Duration) => string;
    timeUp: string;
  };
  dataTable: {
    search: string;
    columns: string;
    /** The title of the column list. */
    showColumns: string;
    empty: string;
    selectAll: string;
    selectRow: string;
    /** Such as "2 of 40 rows selected". */
    selected: (selected: number, total: number) => string;
  };
  dateField: {
    /** The labels of the three boxes. */
    day: string;
    month: string;
    year: string;
    /** The error when some boxes are empty. */
    incomplete: string;
    /** The error when the boxes do not make a real date, such as February 30. */
    invalid: string;
    /** The error before `min`. `date` is already formatted, such as "Jan 1, 1900". */
    tooEarly: (date: string) => string;
    /** The error after `max`. */
    tooLate: (date: string) => string;
  };
  datePicker: {
    placeholder: string;
    title: string;
    /** The trigger and the title for a range of days. */
    rangePlaceholder: string;
    rangeTitle: string;
    /** The hint above the calendar while people pick a range. */
    rangeStart: string;
    rangeEnd: string;
    /** The name of the group of preset ranges, such as "Last 7 days". */
    presets: string;
  };
  dialog: {
    close: string;
  };
  fieldCount: {
    /** Read with the input, such as "You can enter up to 140 characters." */
    limit: (max: number) => string;
    /** What screen readers hear near the limit, such as "12 characters left". */
    remaining: (count: number) => string;
    /** What screen readers hear past the limit, such as "3 characters too many". */
    over: (count: number) => string;
  };
  fileUpload: {
    /** One file of a type that is not allowed, such as "notes.exe is not a type of file you can add here." */
    typeOne: (name: string) => string;
    typeMany: (count: number) => string;
    /** One file that is too big. `limit` is already formatted, such as "5 MB". */
    sizeOne: (name: string, limit: string) => string;
    sizeMany: (count: number, limit: string) => string;
    /** Too many files, when only one is allowed. */
    countOne: string;
    countMany: (max: number) => string;
    /** What screen readers hear after a file is added or removed. */
    added: (name: string) => string;
    addedMany: (count: number) => string;
    removed: (name: string) => string;
    /** The name of a file's remove button, such as "Remove photo.png". */
    remove: (name: string) => string;
  };
  hearts: {
    label: string;
    /** Such as "3 of 5 lives". */
    value: (lives: number, max: number) => string;
  };
  holdButton: {
    /** The description that tells people to hold, such as "Press and hold". */
    hold: string;
  };
  indicator: {
    /** The name of a count, such as "3 new". */
    count: (count: number) => string;
    /** The name of a count over `max`, such as "More than 99 new". */
    overflow: (max: number) => string;
    /** The name of a dot. */
    dot: string;
  };
  infiniteScroll: {
    loadMore: string;
    loading: string;
    end: string;
  };
  leaderboard: {
    /** The word after the XP. */
    unit: string;
  };
  link: {
    /** Read after a link that opens in a new tab. */
    newTab: string;
  };
  numberStepper: {
    decrement: string;
    increment: string;
  };
  otpField: {
    /** The name of each slot after the first, such as "Character 2 of 6". */
    character: (index: number, length: number) => string;
  };
  pagination: {
    label: string;
    previous: string;
    next: string;
    /** Read in place of the ellipsis. */
    more: string;
    /** The name of a page button, such as "Page 3". */
    page: (page: number) => string;
    /** Such as "Page 2 of 9". */
    status: (page: number, total: number) => string;
  };
  passwordInput: {
    show: string;
    hide: string;
    /** It contains the `show` word, so voice control can match it. */
    showPassword: string;
    /** It contains the `hide` word, so voice control can match it. */
    hidePassword: string;
    shown: string;
    hidden: string;
  };
  pointsCounter: {
    /** Such as "120 points". `formatted` is the value in the current number format, such as "1,234". */
    label: (value: number, formatted: string) => string;
  };
  poll: {
    /** Marks the option people voted for. */
    yourVote: string;
    /** A vote count. `formatted` is the count in the current number format, such as "1,234". */
    votes: (count: number, formatted: string) => string;
  };
  progressRing: {
    complete: string;
    /** Such as "3 of 5". */
    value: (value: number, max: number) => string;
  };
  pullToRefresh: {
    refresh: string;
    refreshing: string;
    done: string;
  };
  rating: {
    /** The name of each star, such as "3 stars". */
    item: (value: number, max: number) => string;
    /** The name of a read-only rating, such as "Rated 4.3 out of 5". */
    value: (value: number, max: number) => string;
  };
  searchInput: {
    clear: string;
  };
  sheet: {
    /** The close button that screen readers reach on a touch screen. */
    close: string;
  };
  sidebar: {
    /** The name of the `nav`. */
    label: string;
    /** The name of the trigger button. */
    trigger: string;
  };
  skipLink: {
    label: string;
  };
  slideToConfirm: {
    loading: string;
  };
  spinner: {
    label: string;
  };
  stat: {
    /** Read before a change that goes up, such as "Up +12% this week". */
    up: string;
    down: string;
  };
  steps: {
    /** Such as "Step 1 of 4". */
    step: (step: number, count: number) => string;
    /** Read after the name of a step that is done, with its own separator. */
    done: string;
  };
  streak: {
    /** Such as "12 day streak", or "12 day streak, not done today". */
    counter: (count: number, active: boolean) => string;
    goalMet: string;
    goalNotMet: string;
  };
  tableOfContents: {
    /** The name of the `nav`, and the toggle on phones. */
    label: string;
  };
  timeline: {
    /** Read in the dot of an event that is done. */
    done: string;
    /** Read in the dot of the event that is happening now. */
    current: string;
    /** Read in the dot of an event that has not happened yet. */
    upcoming: string;
  };
  timePicker: {
    placeholder: string;
    title: string;
    /** The names of the wheels. */
    hours: string;
    minutes: string;
    /** The name of the AM and PM wheel, in languages with a 12-hour clock. */
    period: string;
    /** The button that closes the wheels. */
    done: string;
  };
  toast: {
    dismiss: string;
    /** The name of the area that holds the toasts. */
    region: string;
  };
  xpBar: {
    /** The name of the bar without a level. */
    label: string;
    /** The name of the bar with a level, such as "Level 3 experience". */
    levelLabel: (level: number) => string;
    /** The level star, such as "Level 3". */
    level: (level: number) => string;
    /** Such as "120 of 200 XP". */
    value: (value: number, max: number) => string;
    /** The chip that floats up, such as "+10 XP". */
    gain: (amount: number) => string;
    /** What screen readers hear when XP goes up, such as "+10 XP, 120 of 200". */
    gained: (amount: number, value: number, max: number) => string;
  };
}

/** A word: text, or a function that puts numbers or a date into text. */
type Word = string | ((...args: never[]) => string);

/** Each part optional, at every level, as `messages` on `LocaleProvider` takes it. */
export type DeepPartial<T> = {
  [Key in keyof T]?: T[Key] extends Word ? T[Key] : DeepPartial<T[Key]>;
};

const plural = (count: number, one: string, other: string) =>
  `${count} ${count === 1 ? one : other}`;

/** The English words. Components use them without a `LocaleProvider`. */
export const enMessages: Messages = {
  achievement: {
    locked: ", locked",
    progress: "Progress",
    unlocked: ", unlocked",
  },
  answerFeedback: { correct: "Correct", incorrect: "Incorrect" },
  autocomplete: {
    empty: "Nothing matches that. You can keep what you typed.",
    showSuggestions: "Show suggestions",
  },
  breadcrumb: { label: "Breadcrumb", more: "Show more pages" },
  button: { loading: "Loading" },
  calendar: {
    selected: (day) => `${day}, selected`,
    today: (day) => `Today, ${day}`,
  },
  carousel: {
    goTo: (slide) => `Go to slide ${slide}`,
    next: "Next slide",
    previous: "Previous slide",
    roleDescription: "carousel",
    slide: (slide, count) => `${slide} of ${count}`,
    slideRoleDescription: "slide",
  },
  celebration: { action: "Continue" },
  coachMarks: { back: "Back", done: "Done", next: "Next", skip: "Skip" },
  codeBlock: { text: "Text" },
  colorPicker: {
    bubblegum: "Bubblegum",
    grape: "Grape",
    hex: "Hex code",
    hue: "Hue",
    lemon: "Lemon",
    lightness: "Lightness",
    mint: "Mint",
    saturation: "Saturation",
    sky: "Sky",
    swatches: "Colors",
    tangerine: "Tangerine",
  },
  combobox: {
    clear: "Clear",
    empty: "Nothing matches that. Try another word.",
    remove: "Remove",
    showOptions: "Show options",
  },
  commandPalette: {
    close: "Close",
    downArrow: "Down arrow",
    empty: "No commands match that. Try another word.",
    enterKey: "Enter",
    escapeKey: "Esc",
    label: "Command palette",
    move: "Move",
    pick: "Pick",
    search: "Search commands",
    upArrow: "Up arrow",
  },
  copyButton: { copied: "Copied", copy: "Copy", failed: "Couldn't copy" },
  countdown: {
    timeLeft: ({ hours, minutes, seconds }) =>
      `${[
        hours > 0 ? plural(hours, "hour", "hours") : "",
        minutes > 0 ? plural(minutes, "minute", "minutes") : "",
        seconds > 0 ? plural(seconds, "second", "seconds") : "",
      ]
        .filter(Boolean)
        .join(" ")} left`,
    timeUp: "Time's up",
  },
  dataTable: {
    columns: "Columns",
    empty: "No results.",
    search: "Search",
    selectAll: "Select all rows on this page",
    selectRow: "Select row",
    selected: (selected, total) =>
      `${selected} of ${total} ${total === 1 ? "row" : "rows"} selected`,
    showColumns: "Show columns",
  },
  dateField: {
    day: "Day",
    incomplete: "Enter a day, a month, and a year.",
    invalid: "Enter a real date.",
    month: "Month",
    tooEarly: (date) => `Enter a date on or after ${date}.`,
    tooLate: (date) => `Enter a date on or before ${date}.`,
    year: "Year",
  },
  datePicker: {
    placeholder: "Pick a date",
    presets: "Quick picks",
    rangeEnd: "Now pick the last day",
    rangePlaceholder: "Pick dates",
    rangeStart: "Pick the first day",
    rangeTitle: "Pick dates",
    title: "Pick a date",
  },
  dialog: { close: "Close" },
  fieldCount: {
    limit: (max) =>
      `You can enter up to ${plural(max, "character", "characters")}.`,
    over: (count) => `${plural(count, "character", "characters")} too many`,
    remaining: (count) => `${plural(count, "character", "characters")} left`,
  },
  fileUpload: {
    added: (name) => `Added ${name}.`,
    addedMany: (count) => `Added ${count} files.`,
    countMany: (max) => `You can add up to ${max} files.`,
    countOne: "You can add one file.",
    remove: (name) => `Remove ${name}`,
    removed: (name) => `Removed ${name}.`,
    sizeMany: (count, limit) =>
      `${count} files are too big. Pick files up to ${limit}.`,
    sizeOne: (name, limit) => `${name} is too big. Pick a file up to ${limit}.`,
    typeMany: (count) => `${count} files are not a type you can add here.`,
    typeOne: (name) => `${name} is not a type of file you can add here.`,
  },
  hearts: {
    label: "Lives",
    value: (lives, max) => `${lives} of ${max} lives`,
  },
  holdButton: { hold: "Press and hold" },
  indicator: {
    count: (count) => `${count} new`,
    dot: "New",
    overflow: (max) => `More than ${max} new`,
  },
  infiniteScroll: {
    end: "You have reached the end",
    loadMore: "Load more",
    loading: "Loading more",
  },
  leaderboard: { unit: "XP" },
  link: { newTab: "(opens in a new tab)" },
  numberStepper: { decrement: "Decrease", increment: "Increase" },
  otpField: {
    character: (index, length) => `Character ${index} of ${length}`,
  },
  pagination: {
    label: "Pagination",
    more: "More pages",
    next: "Next",
    page: (page) => `Page ${page}`,
    previous: "Previous",
    status: (page, total) => `Page ${page} of ${total}`,
  },
  passwordInput: {
    hidden: "Your password is hidden",
    hide: "Hide",
    hidePassword: "Hide password",
    show: "Show",
    showPassword: "Show password",
    shown: "Your password is visible",
  },
  pointsCounter: {
    label: (value, formatted) =>
      `${formatted} ${value === 1 ? "point" : "points"}`,
  },
  poll: {
    votes: (count, formatted) =>
      `${formatted} ${count === 1 ? "vote" : "votes"}`,
    yourVote: "Your vote",
  },
  progressRing: {
    complete: "Goal complete",
    value: (value, max) => `${value} of ${max}`,
  },
  pullToRefresh: {
    done: "Updated",
    refresh: "Refresh",
    refreshing: "Refreshing",
  },
  rating: {
    item: (value) => plural(value, "star", "stars"),
    value: (value, max) => `Rated ${Math.round(value * 10) / 10} out of ${max}`,
  },
  searchInput: { clear: "Clear search" },
  sheet: { close: "Close" },
  sidebar: { label: "Main", trigger: "Sidebar" },
  skipLink: { label: "Skip to content" },
  slideToConfirm: { loading: "Loading" },
  spinner: { label: "Loading" },
  stat: { down: "Down", up: "Up" },
  steps: {
    done: ", done",
    step: (step, count) => `Step ${step} of ${count}`,
  },
  streak: {
    counter: (count, active) =>
      `${count} day streak${active ? "" : ", not done today"}`,
    goalMet: "Goal met",
    goalNotMet: "Goal not met",
  },
  tableOfContents: { label: "On this page" },
  timeline: { current: "Now", done: "Done", upcoming: "Coming up" },
  timePicker: {
    done: "Done",
    hours: "Hours",
    minutes: "Minutes",
    period: "AM or PM",
    placeholder: "Pick a time",
    title: "Pick a time",
  },
  toast: { dismiss: "Dismiss", region: "Notifications" },
  xpBar: {
    gain: (amount) => `+${amount} XP`,
    gained: (amount, value, max) => `+${amount} XP, ${value} of ${max}`,
    label: "Experience",
    level: (level) => `Level ${level}`,
    levelLabel: (level) => `Level ${level} experience`,
    value: (value, max) => `${value} of ${max} XP`,
  },
};

export interface Locale {
  /**
   * The language as a BCP 47 tag, such as `"id"` or `"pt-BR"`, for the number and date formats.
   * It is `undefined` without a `LocaleProvider`, so formats follow the browser.
   */
  locale: string | undefined;
  /** The words, with every key filled. */
  messages: Messages;
}

const LocaleContext = createContext<Locale>({
  locale: undefined,
  messages: enMessages,
});

/* Lays the groups of `extra` over `base`. A key left out, or set to `undefined`, keeps its word. */
const mergeMessages = (
  base: Messages,
  extra: DeepPartial<Messages> | undefined
): Messages => {
  if (extra === undefined) {
    return base;
  }

  const extras = new Map<string, object | undefined>(Object.entries(extra));

  const merged = Object.fromEntries(
    Object.entries(base).map(([group, words]) => [
      group,
      {
        ...words,
        ...Object.fromEntries(
          Object.entries(extras.get(group) ?? {}).filter(
            ([, word]) => word !== undefined
          )
        ),
      },
    ])
  );

  // SAFETY: Every group of `base` is still here with every key, and `DeepPartial<Messages>` gives
  // each key from `extra` the same type as the key it replaces.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See the SAFETY note above.
  return merged as Messages;
};

export interface LocaleProviderProps {
  /**
   * The language as a BCP 47 tag, such as `"id"`, `"pt-BR"`, or `"ar"`. Numbers and dates in
   * Bloopy components follow it. Without it, they follow the nearest provider, or the browser.
   */
  locale?: string;
  /**
   * The words: a language pack, such as `idMessages`, or only the keys you want to change. They
   * are laid over the words of the nearest provider, or over English.
   */
  messages?: DeepPartial<Messages>;
  children?: ReactNode;
}

/**
 * Sets the language of the Bloopy components inside it: the words they show and say, and the
 * number and date formats. Without it, components speak English. Providers nest: an inner one
 * changes only the words and the locale that it sets. Props on a component still win, so
 * `<Spinner label="Saving" />` says "Saving" in every language. It does not set the page
 * language: also set `lang` on the `html` element, and wrap a right-to-left language in a
 * `DirectionProvider` too.
 */
export const LocaleProvider = ({
  locale,
  messages,
  children,
}: LocaleProviderProps) => {
  const parent = use(LocaleContext);

  const value = useMemo<Locale>(
    () => ({
      locale: locale ?? parent.locale,
      messages: mergeMessages(parent.messages, messages),
    }),
    [locale, messages, parent]
  );

  return <LocaleContext value={value}>{children}</LocaleContext>;
};

/** Returns the locale and the words from the nearest `LocaleProvider`, or English without one. */
export const useLocale = () => use(LocaleContext);
