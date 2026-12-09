import type { Messages } from "../lib/locale.tsx";

const rules = new Intl.PluralRules("pt-BR");
const decimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

/* A count and its noun, such as "1 estrela" or "3 estrelas". */
const count = (value: number, one: string, other: string) =>
  `${value} ${rules.select(value) === "one" ? one : other}`;

/**
 * Brazilian Portuguese (`pt-BR`). Pass it to `LocaleProvider` as `messages`, with
 * `locale="pt-BR"`. It wants review by a native speaker.
 */
export const ptBRMessages: Messages = {
  achievement: {
    locked: ", bloqueada",
    progress: "Progresso",
    unlocked: ", desbloqueada",
  },
  answerFeedback: { correct: "Correto", incorrect: "Incorreto" },
  breadcrumb: { label: "Trilha de navegação", more: "Mostrar mais páginas" },
  calendar: {
    selected: (day) => `${day}, selecionado`,
    today: (day) => `Hoje, ${day}`,
  },
  carousel: {
    goTo: (slide) => `Ir para o slide ${slide}`,
    next: "Próximo slide",
    previous: "Slide anterior",
    roleDescription: "carrossel",
    slide: (slide, total) => `${slide} de ${total}`,
    slideRoleDescription: "slide",
  },
  celebration: { action: "Continuar" },
  coachMarks: {
    back: "Voltar",
    done: "Concluir",
    next: "Próximo",
    skip: "Pular",
  },
  codeBlock: { copied: "Copiado", copy: "Copiar", text: "Texto" },
  combobox: {
    clear: "Limpar",
    empty: "Nada encontrado. Tente outra palavra.",
    remove: "Remover",
    showOptions: "Mostrar opções",
  },
  commandPalette: {
    close: "Fechar",
    downArrow: "Seta para baixo",
    empty: "Nenhum comando encontrado. Tente outra palavra.",
    enterKey: "Enter",
    escapeKey: "Esc",
    label: "Paleta de comandos",
    move: "Mover",
    pick: "Escolher",
    search: "Buscar comandos",
    upArrow: "Seta para cima",
  },
  countdown: {
    timeLeft: ({ hours, minutes, seconds }) =>
      `Tempo restante: ${[
        hours > 0 ? count(hours, "hora", "horas") : "",
        minutes > 0 ? count(minutes, "minuto", "minutos") : "",
        seconds > 0 ? count(seconds, "segundo", "segundos") : "",
      ]
        .filter(Boolean)
        .join(" ")}`,
    timeUp: "Tempo esgotado",
  },
  dataTable: {
    columns: "Colunas",
    empty: "Nenhum resultado.",
    search: "Buscar",
    selectAll: "Selecionar todas as linhas desta página",
    selectRow: "Selecionar linha",
    selected: (selected, total) =>
      `${selected} de ${count(total, "linha selecionada", "linhas selecionadas")}`,
    showColumns: "Mostrar colunas",
  },
  datePicker: { placeholder: "Escolha uma data", title: "Escolha uma data" },
  dialog: { close: "Fechar" },
  hearts: {
    label: "Vidas",
    value: (lives, max) => `${lives} de ${count(max, "vida", "vidas")}`,
  },
  leaderboard: { unit: "XP" },
  numberStepper: { decrement: "Diminuir", increment: "Aumentar" },
  otpField: {
    character: (index, length) => `Caractere ${index} de ${length}`,
  },
  pagination: {
    label: "Paginação",
    more: "Mais páginas",
    next: "Próxima",
    page: (page) => `Página ${page}`,
    previous: "Anterior",
    status: (page, total) => `Página ${page} de ${total}`,
  },
  passwordInput: {
    hidden: "Sua senha está oculta",
    hide: "Ocultar",
    hidePassword: "Ocultar senha",
    show: "Mostrar",
    showPassword: "Mostrar senha",
    shown: "Sua senha está visível",
  },
  progressRing: {
    complete: "Meta concluída",
    value: (value, max) => `${value} de ${max}`,
  },
  pullToRefresh: {
    done: "Atualizado",
    refresh: "Atualizar",
    refreshing: "Atualizando",
  },
  rating: {
    item: (value) => count(value, "estrela", "estrelas"),
    value: (value, max) => `Nota ${decimal.format(value)} de ${max}`,
  },
  searchInput: { clear: "Limpar busca" },
  sheet: { close: "Fechar" },
  sidebar: { label: "Principal", trigger: "Barra lateral" },
  spinner: { label: "Carregando" },
  steps: {
    done: ", concluída",
    step: (step, total) => `Etapa ${step} de ${total}`,
  },
  streak: {
    counter: (days, active) =>
      `Sequência de ${count(days, "dia", "dias")}${active ? "" : ", falta hoje"}`,
    goalMet: "Meta cumprida",
    goalNotMet: "Meta não cumprida",
  },
  toast: { dismiss: "Fechar", region: "Notificações" },
  xpBar: {
    gain: (amount) => `+${amount} XP`,
    gained: (amount, value, max) => `+${amount} XP, ${value} de ${max}`,
    label: "Experiência",
    level: (level) => `Nível ${level}`,
    levelLabel: (level) => `Experiência do nível ${level}`,
    value: (value, max) => `${value} de ${max} XP`,
  },
};
