"use client";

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
  autocomplete: {
    empty: "Nada corresponde. Você pode manter o que digitou.",
    showSuggestions: "Mostrar sugestões",
  },
  breadcrumb: { label: "Trilha de navegação", more: "Mostrar mais páginas" },
  button: { loading: "Carregando" },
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
  codeBlock: { text: "Texto" },
  colorPicker: {
    bubblegum: "Chiclete",
    grape: "Uva",
    hex: "Código hexadecimal",
    hue: "Matiz",
    lemon: "Limão",
    lightness: "Luminosidade",
    mint: "Menta",
    saturation: "Saturação",
    sky: "Céu",
    swatches: "Cores",
    tangerine: "Tangerina",
  },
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
  copyButton: {
    copied: "Copiado",
    copy: "Copiar",
    failed: "Não foi possível copiar",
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
  dateField: {
    day: "Dia",
    incomplete: "Preencha o dia, o mês e o ano.",
    invalid: "Digite uma data válida.",
    month: "Mês",
    tooEarly: (date) => `Digite uma data a partir de ${date}.`,
    tooLate: (date) => `Digite uma data até ${date}.`,
    year: "Ano",
  },
  datePicker: {
    placeholder: "Escolha uma data",
    presets: "Atalhos",
    rangeEnd: "Agora escolha o último dia",
    rangePlaceholder: "Escolha as datas",
    rangeStart: "Escolha o primeiro dia",
    rangeTitle: "Escolha as datas",
    title: "Escolha uma data",
  },
  dialog: { close: "Fechar" },
  fieldCount: {
    limit: (max) =>
      `Você pode escrever até ${count(max, "caractere", "caracteres")}.`,
    over: (value) => `${count(value, "caractere", "caracteres")} a mais`,
    remaining: (value) =>
      `${rules.select(value) === "one" ? "Resta" : "Restam"} ${count(value, "caractere", "caracteres")}`,
  },
  fileUpload: {
    added: (name) => `${name} adicionado.`,
    addedMany: (value) =>
      `${count(value, "arquivo adicionado", "arquivos adicionados")}.`,
    countMany: (max) =>
      `Você pode adicionar até ${count(max, "arquivo", "arquivos")}.`,
    countOne: "Você só pode adicionar um arquivo.",
    remove: (name) => `Remover ${name}`,
    removed: (name) => `${name} removido.`,
    sizeMany: (value, limit) =>
      `${count(value, "arquivo é", "arquivos são")} grandes demais. Escolha arquivos de até ${limit}.`,
    sizeOne: (name, limit) =>
      `${name} é grande demais. Escolha um arquivo de até ${limit}.`,
    typeMany: (value) =>
      `${count(value, "arquivo não é", "arquivos não são")} de um tipo que pode ser adicionado aqui.`,
    typeOne: (name) =>
      `${name} não é um tipo de arquivo que pode ser adicionado aqui.`,
  },
  hearts: {
    label: "Vidas",
    value: (lives, max) => `${lives} de ${count(max, "vida", "vidas")}`,
  },
  holdButton: { hold: "Toque e segure" },
  indicator: {
    count: (value) => count(value, "novo", "novos"),
    dot: "Novo",
    overflow: (max) => `Mais de ${max} novos`,
  },
  infiniteScroll: {
    end: "Você chegou ao fim",
    loadMore: "Carregar mais",
    loading: "Carregando mais",
  },
  leaderboard: { unit: "XP" },
  link: { newTab: "(abre em uma nova aba)" },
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
  pointsCounter: {
    label: (value, formatted) =>
      `${formatted} ${rules.select(value) === "one" ? "ponto" : "pontos"}`,
  },
  poll: {
    votes: (value, formatted) =>
      `${formatted} ${rules.select(value) === "one" ? "voto" : "votos"}`,
    yourVote: "Seu voto",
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
  skipLink: { label: "Pular para o conteúdo" },
  slideToConfirm: { loading: "Carregando" },
  spinner: { label: "Carregando" },
  stat: { down: "Caiu", up: "Subiu" },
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
  tableOfContents: { label: "Nesta página" },
  timeline: {
    current: "Agora",
    done: "Concluído",
    upcoming: "Em breve",
  },
  timePicker: {
    done: "Pronto",
    hours: "Horas",
    minutes: "Minutos",
    period: "AM ou PM",
    placeholder: "Escolha um horário",
    title: "Escolha um horário",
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
