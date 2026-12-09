"use client";

import type { Messages } from "../lib/locale.tsx";

const rules = new Intl.PluralRules("de");
const decimal = new Intl.NumberFormat("de", { maximumFractionDigits: 1 });

/* A count and its noun, such as "1 Stern" or "3 Sterne". */
const count = (value: number, one: string, other: string) =>
  `${value} ${rules.select(value) === "one" ? one : other}`;

/**
 * German (`de`). Pass it to `LocaleProvider` as `messages`, with `locale="de"`. It wants review
 * by a native speaker.
 */
export const deMessages: Messages = {
  achievement: {
    locked: ", gesperrt",
    progress: "Fortschritt",
    unlocked: ", freigeschaltet",
  },
  answerFeedback: { correct: "Richtig", incorrect: "Falsch" },
  autocomplete: {
    empty: "Nichts passt. Du kannst deine Eingabe behalten.",
    showSuggestions: "Vorschläge anzeigen",
  },
  breadcrumb: { label: "Pfadnavigation", more: "Weitere Seiten anzeigen" },
  button: { loading: "Wird geladen" },
  calendar: {
    selected: (day) => `${day}, ausgewählt`,
    today: (day) => `Heute, ${day}`,
  },
  carousel: {
    goTo: (slide) => `Zu Folie ${slide}`,
    next: "Nächste Folie",
    previous: "Vorherige Folie",
    roleDescription: "Karussell",
    slide: (slide, total) => `${slide} von ${total}`,
    slideRoleDescription: "Folie",
  },
  celebration: { action: "Weiter" },
  coachMarks: {
    back: "Zurück",
    done: "Fertig",
    next: "Weiter",
    skip: "Überspringen",
  },
  codeBlock: { text: "Text" },
  colorPicker: {
    bubblegum: "Kaugummi",
    grape: "Traube",
    hex: "Hex-Code",
    hue: "Farbton",
    lemon: "Zitrone",
    lightness: "Helligkeit",
    mint: "Minze",
    saturation: "Sättigung",
    sky: "Himmel",
    swatches: "Farben",
    tangerine: "Mandarine",
  },
  combobox: {
    clear: "Leeren",
    empty: "Nichts gefunden. Versuch es mit einem anderen Wort.",
    remove: "Entfernen",
    showOptions: "Optionen anzeigen",
  },
  commandPalette: {
    close: "Schließen",
    downArrow: "Pfeil nach unten",
    empty: "Kein Befehl passt. Versuch es mit einem anderen Wort.",
    enterKey: "Enter",
    escapeKey: "Esc",
    label: "Befehlspalette",
    move: "Navigieren",
    pick: "Auswählen",
    search: "Befehle suchen",
    upArrow: "Pfeil nach oben",
  },
  copyButton: {
    copied: "Kopiert",
    copy: "Kopieren",
    failed: "Kopieren nicht möglich",
  },
  countdown: {
    timeLeft: ({ hours, minutes, seconds }) =>
      `Noch ${[
        hours > 0 ? count(hours, "Stunde", "Stunden") : "",
        minutes > 0 ? count(minutes, "Minute", "Minuten") : "",
        seconds > 0 ? count(seconds, "Sekunde", "Sekunden") : "",
      ]
        .filter(Boolean)
        .join(" ")}`,
    timeUp: "Die Zeit ist um",
  },
  dataTable: {
    columns: "Spalten",
    empty: "Keine Ergebnisse.",
    search: "Suchen",
    selectAll: "Alle Zeilen auf dieser Seite auswählen",
    selectRow: "Zeile auswählen",
    selected: (selected, total) =>
      `${selected} von ${count(total, "Zeile", "Zeilen")} ausgewählt`,
    showColumns: "Spalten anzeigen",
  },
  dateField: {
    day: "Tag",
    incomplete: "Gib Tag, Monat und Jahr ein.",
    invalid: "Gib ein gültiges Datum ein.",
    month: "Monat",
    tooEarly: (date) => `Gib ein Datum ab dem ${date} ein.`,
    tooLate: (date) => `Gib ein Datum bis zum ${date} ein.`,
    year: "Jahr",
  },
  datePicker: {
    placeholder: "Datum wählen",
    presets: "Schnellauswahl",
    rangeEnd: "Wähle jetzt den letzten Tag",
    rangePlaceholder: "Zeitraum wählen",
    rangeStart: "Wähle den ersten Tag",
    rangeTitle: "Zeitraum wählen",
    title: "Datum wählen",
  },
  dialog: { close: "Schließen" },
  fieldCount: {
    limit: (max) => `Du kannst bis zu ${max} Zeichen eingeben.`,
    over: (value) => `${value} Zeichen zu viel`,
    remaining: (value) => `Noch ${value} Zeichen`,
  },
  fileUpload: {
    added: (name) => `${name} hinzugefügt.`,
    addedMany: (value) => `${count(value, "Datei", "Dateien")} hinzugefügt.`,
    countMany: (max) =>
      `Du kannst bis zu ${count(max, "Datei", "Dateien")} hinzufügen.`,
    countOne: "Du kannst nur eine Datei hinzufügen.",
    remove: (name) => `${name} entfernen`,
    removed: (name) => `${name} entfernt.`,
    sizeMany: (value, limit) =>
      `${count(value, "Datei ist", "Dateien sind")} zu groß. Wähle Dateien bis ${limit}.`,
    sizeOne: (name, limit) =>
      `${name} ist zu groß. Wähle eine Datei bis ${limit}.`,
    typeMany: (value) =>
      `${count(value, "Datei hat", "Dateien haben")} einen Typ, der hier nicht erlaubt ist.`,
    typeOne: (name) =>
      `${name} hat einen Dateityp, der hier nicht erlaubt ist.`,
  },
  hearts: {
    label: "Leben",
    value: (lives, max) => `${lives} von ${max} Leben`,
  },
  holdButton: { hold: "Gedrückt halten" },
  indicator: {
    count: (value) => `${value} neu`,
    dot: "Neu",
    overflow: (max) => `Mehr als ${max} neu`,
  },
  infiniteScroll: {
    end: "Du hast das Ende erreicht",
    loadMore: "Mehr laden",
    loading: "Lädt mehr",
  },
  leaderboard: { unit: "XP" },
  link: { newTab: "(öffnet in neuem Tab)" },
  numberStepper: { decrement: "Verringern", increment: "Erhöhen" },
  otpField: {
    character: (index, length) => `Zeichen ${index} von ${length}`,
  },
  pagination: {
    label: "Seitennavigation",
    more: "Weitere Seiten",
    next: "Weiter",
    page: (page) => `Seite ${page}`,
    previous: "Zurück",
    status: (page, total) => `Seite ${page} von ${total}`,
  },
  passwordInput: {
    hidden: "Dein Passwort ist verborgen",
    hide: "Verbergen",
    hidePassword: "Passwort verbergen",
    show: "Zeigen",
    showPassword: "Passwort zeigen",
    shown: "Dein Passwort ist sichtbar",
  },
  pointsCounter: {
    label: (value, formatted) =>
      `${formatted} ${rules.select(value) === "one" ? "Punkt" : "Punkte"}`,
  },
  poll: {
    votes: (value, formatted) =>
      `${formatted} ${rules.select(value) === "one" ? "Stimme" : "Stimmen"}`,
    yourVote: "Deine Stimme",
  },
  progressRing: {
    complete: "Ziel erreicht",
    value: (value, max) => `${value} von ${max}`,
  },
  pullToRefresh: {
    done: "Aktualisiert",
    refresh: "Aktualisieren",
    refreshing: "Wird aktualisiert",
  },
  rating: {
    item: (value) => count(value, "Stern", "Sterne"),
    value: (value, max) => `Bewertet mit ${decimal.format(value)} von ${max}`,
  },
  searchInput: { clear: "Suche leeren" },
  sheet: { close: "Schließen" },
  sidebar: { label: "Hauptnavigation", trigger: "Seitenleiste" },
  skipLink: { label: "Zum Inhalt springen" },
  slideToConfirm: { loading: "Lädt" },
  spinner: { label: "Wird geladen" },
  stat: { down: "Gesunken", up: "Gestiegen" },
  steps: {
    done: ", erledigt",
    step: (step, total) => `Schritt ${step} von ${total}`,
  },
  streak: {
    counter: (days, active) =>
      `Serie: ${count(days, "Tag", "Tage")}${active ? "" : ", heute noch offen"}`,
    goalMet: "Ziel erreicht",
    goalNotMet: "Ziel nicht erreicht",
  },
  tableOfContents: { label: "Auf dieser Seite" },
  timeline: {
    current: "Jetzt",
    done: "Erledigt",
    upcoming: "Demnächst",
  },
  timePicker: {
    done: "Fertig",
    hours: "Stunden",
    minutes: "Minuten",
    period: "AM oder PM",
    placeholder: "Uhrzeit wählen",
    title: "Uhrzeit wählen",
  },
  toast: { dismiss: "Schließen", region: "Benachrichtigungen" },
  xpBar: {
    gain: (amount) => `+${amount} XP`,
    gained: (amount, value, max) => `+${amount} XP, ${value} von ${max}`,
    label: "Erfahrung",
    level: (level) => `Level ${level}`,
    levelLabel: (level) => `Erfahrung für Level ${level}`,
    value: (value, max) => `${value} von ${max} XP`,
  },
};
