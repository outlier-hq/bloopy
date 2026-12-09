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
  breadcrumb: { label: "Fil d’Ariane", more: "Afficher plus de pages" },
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
  codeBlock: { copied: "Copié", copy: "Copier", text: "Texte" },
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
  datePicker: { placeholder: "Choisir une date", title: "Choisir une date" },
  dialog: { close: "Fermer" },
  hearts: {
    label: "Vies",
    value: (lives, max) => `${count(lives, "vie", "vies")} sur ${max}`,
  },
  leaderboard: { unit: "XP" },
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
  spinner: { label: "Chargement" },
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
