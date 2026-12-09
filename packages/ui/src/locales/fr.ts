"use client";

import type { Messages } from "../lib/locale.tsx";

const rules = new Intl.PluralRules("fr");
const decimal = new Intl.NumberFormat("fr", { maximumFractionDigits: 1 });

/* A count and its noun, such as "1 étoile" or "3 étoiles". French counts 0 and 1 as one. */
const count = (value: number, one: string, other: string) =>
  `${value} ${rules.select(value) === "one" ? one : other}`;

/* French puts a narrow no-break space before a colon. */
const colon = " :";

/**
 * French (`fr`). Pass it to `LocaleProvider` as `messages`, with `locale="fr"`. It wants review
 * by a native speaker.
 */
export const frMessages: Messages = {
  achievement: {
    locked: ", verrouillé",
    progress: "Progression",
    unlocked: ", débloqué",
  },
  answerFeedback: { correct: "Correct", incorrect: "Incorrect" },
  autocomplete: {
    empty: "Aucune suggestion. Vous pouvez garder ce que vous avez saisi.",
    showSuggestions: "Afficher les suggestions",
  },
  breadcrumb: { label: "Fil d’Ariane", more: "Afficher plus de pages" },
  button: { loading: "Chargement" },
  calendar: {
    selected: (day) => `${day}, sélectionné`,
    today: (day) => `Aujourd’hui, ${day}`,
  },
  carousel: {
    goTo: (slide) => `Aller à la diapositive ${slide}`,
    next: "Diapositive suivante",
    previous: "Diapositive précédente",
    roleDescription: "carrousel",
    slide: (slide, total) => `${slide} sur ${total}`,
    slideRoleDescription: "diapositive",
  },
  celebration: { action: "Continuer" },
  coachMarks: {
    back: "Retour",
    done: "Terminé",
    next: "Suivant",
    skip: "Passer",
  },
  codeBlock: { text: "Texte" },
  colorPicker: {
    bubblegum: "Chewing-gum",
    grape: "Raisin",
    hex: "Code hexadécimal",
    hue: "Teinte",
    lemon: "Citron",
    lightness: "Luminosité",
    mint: "Menthe",
    saturation: "Saturation",
    sky: "Ciel",
    swatches: "Couleurs",
    tangerine: "Mandarine",
  },
  combobox: {
    clear: "Effacer",
    empty: "Aucun résultat. Essaie un autre mot.",
    remove: "Retirer",
    showOptions: "Afficher les options",
  },
  commandPalette: {
    close: "Fermer",
    downArrow: "Flèche bas",
    empty: "Aucune commande ne correspond. Essaie un autre mot.",
    enterKey: "Entrée",
    escapeKey: "Échap",
    label: "Palette de commandes",
    move: "Naviguer",
    pick: "Choisir",
    search: "Rechercher une commande",
    upArrow: "Flèche haut",
  },
  copyButton: { copied: "Copié", copy: "Copier", failed: "Copie impossible" },
  countdown: {
    timeLeft: ({ hours, minutes, seconds }) =>
      `Temps restant${colon} ${[
        hours > 0 ? count(hours, "heure", "heures") : "",
        minutes > 0 ? count(minutes, "minute", "minutes") : "",
        seconds > 0 ? count(seconds, "seconde", "secondes") : "",
      ]
        .filter(Boolean)
        .join(" ")}`,
    timeUp: "Temps écoulé",
  },
  dataTable: {
    columns: "Colonnes",
    empty: "Aucun résultat.",
    search: "Rechercher",
    selectAll: "Sélectionner toutes les lignes de cette page",
    selectRow: "Sélectionner la ligne",
    selected: (selected, total) =>
      `${count(selected, "ligne sélectionnée", "lignes sélectionnées")} sur ${total}`,
    showColumns: "Afficher les colonnes",
  },
  dateField: {
    day: "Jour",
    incomplete: "Indiquez le jour, le mois et l’année.",
    invalid: "Indiquez une date valide.",
    month: "Mois",
    tooEarly: (date) => `Indiquez une date à partir du ${date}.`,
    tooLate: (date) => `Indiquez une date jusqu’au ${date}.`,
    year: "Année",
  },
  datePicker: {
    placeholder: "Choisir une date",
    presets: "Raccourcis",
    rangeEnd: "Choisissez maintenant le dernier jour",
    rangePlaceholder: "Choisir les dates",
    rangeStart: "Choisissez le premier jour",
    rangeTitle: "Choisir les dates",
    title: "Choisir une date",
  },
  dialog: { close: "Fermer" },
  fieldCount: {
    limit: (max) =>
      `Vous pouvez saisir jusqu’à ${count(max, "caractère", "caractères")}.`,
    over: (value) => count(value, "caractère en trop", "caractères en trop"),
    remaining: (value) =>
      count(value, "caractère restant", "caractères restants"),
  },
  fileUpload: {
    added: (name) => `${name} ajouté.`,
    addedMany: (value) =>
      `${count(value, "fichier ajouté", "fichiers ajoutés")}.`,
    countMany: (max) =>
      `Vous pouvez ajouter jusqu’à ${count(max, "fichier", "fichiers")}.`,
    countOne: "Vous ne pouvez ajouter qu’un fichier.",
    remove: (name) => `Retirer ${name}`,
    removed: (name) => `${name} retiré.`,
    sizeMany: (value, limit) =>
      `${count(value, "fichier est trop lourd", "fichiers sont trop lourds")}. Choisissez des fichiers de ${limit} maximum.`,
    sizeOne: (name, limit) =>
      `${name} est trop lourd. Choisissez un fichier de ${limit} maximum.`,
    typeMany: (value) =>
      `${count(value, "fichier n’est", "fichiers ne sont")} pas d’un type accepté ici.`,
    typeOne: (name) => `${name} n’est pas un type de fichier accepté ici.`,
  },
  hearts: {
    label: "Vies",
    value: (lives, max) => `${count(lives, "vie", "vies")} sur ${max}`,
  },
  holdButton: { hold: "Appuyez longuement" },
  indicator: {
    count: (value) => count(value, "nouveau", "nouveaux"),
    dot: "Nouveau",
    overflow: (max) => `Plus de ${max} nouveaux`,
  },
  infiniteScroll: {
    end: "Vous êtes arrivé au bout",
    loadMore: "Charger plus",
    loading: "Chargement",
  },
  leaderboard: { unit: "XP" },
  link: { newTab: "(s’ouvre dans un nouvel onglet)" },
  numberStepper: { decrement: "Diminuer", increment: "Augmenter" },
  otpField: {
    character: (index, length) => `Caractère ${index} sur ${length}`,
  },
  pagination: {
    label: "Pagination",
    more: "Plus de pages",
    next: "Suivant",
    page: (page) => `Page ${page}`,
    previous: "Précédent",
    status: (page, total) => `Page ${page} sur ${total}`,
  },
  passwordInput: {
    hidden: "Ton mot de passe est masqué",
    hide: "Masquer",
    hidePassword: "Masquer le mot de passe",
    show: "Afficher",
    showPassword: "Afficher le mot de passe",
    shown: "Ton mot de passe est visible",
  },
  pointsCounter: {
    label: (value, formatted) =>
      `${formatted} ${rules.select(value) === "one" ? "point" : "points"}`,
  },
  poll: {
    votes: (value, formatted) =>
      `${formatted} ${rules.select(value) === "one" ? "vote" : "votes"}`,
    yourVote: "Votre vote",
  },
  progressRing: {
    complete: "Objectif atteint",
    value: (value, max) => `${value} sur ${max}`,
  },
  pullToRefresh: {
    done: "Actualisé",
    refresh: "Actualiser",
    refreshing: "Actualisation",
  },
  rating: {
    item: (value) => count(value, "étoile", "étoiles"),
    value: (value, max) => `Note${colon} ${decimal.format(value)} sur ${max}`,
  },
  searchInput: { clear: "Effacer la recherche" },
  sheet: { close: "Fermer" },
  sidebar: { label: "Principal", trigger: "Barre latérale" },
  skipLink: { label: "Aller au contenu" },
  slideToConfirm: { loading: "Chargement" },
  spinner: { label: "Chargement" },
  stat: { down: "En baisse", up: "En hausse" },
  steps: {
    done: ", terminée",
    step: (step, total) => `Étape ${step} sur ${total}`,
  },
  streak: {
    counter: (days, active) =>
      `Série de ${count(days, "jour", "jours")}${active ? "" : ", à faire aujourd’hui"}`,
    goalMet: "Objectif atteint",
    goalNotMet: "Objectif non atteint",
  },
  tableOfContents: { label: "Sur cette page" },
  timeline: {
    current: "En cours",
    done: "Terminé",
    upcoming: "À venir",
  },
  timePicker: {
    done: "OK",
    hours: "Heures",
    minutes: "Minutes",
    period: "AM ou PM",
    placeholder: "Choisir une heure",
    title: "Choisir une heure",
  },
  toast: { dismiss: "Fermer", region: "Notifications" },
  xpBar: {
    gain: (amount) => `+${amount} XP`,
    gained: (amount, value, max) => `+${amount} XP, ${value} sur ${max}`,
    label: "Expérience",
    level: (level) => `Niveau ${level}`,
    levelLabel: (level) => `Expérience du niveau ${level}`,
    value: (value, max) => `${value} XP sur ${max}`,
  },
};
