"use client";

import type { Messages } from "../lib/locale.tsx";

const rules = new Intl.PluralRules("es");
const decimal = new Intl.NumberFormat("es", { maximumFractionDigits: 1 });

/* A count and its noun, such as "1 estrella" or "3 estrellas". */
const count = (value: number, one: string, other: string) =>
  `${value} ${rules.select(value) === "one" ? one : other}`;

/**
 * Spanish (`es`). Pass it to `LocaleProvider` as `messages`, with `locale="es"`. It wants review
 * by a native speaker.
 */
export const esMessages: Messages = {
  achievement: {
    locked: ", bloqueado",
    progress: "Progreso",
    unlocked: ", desbloqueado",
  },
  answerFeedback: { correct: "Correcto", incorrect: "Incorrecto" },
  autocomplete: {
    empty: "Nada coincide. Puedes quedarte con lo que escribiste.",
    showSuggestions: "Mostrar sugerencias",
  },
  breadcrumb: { label: "Ruta de navegación", more: "Mostrar más páginas" },
  button: { loading: "Cargando" },
  calendar: {
    selected: (day) => `${day}, seleccionado`,
    today: (day) => `Hoy, ${day}`,
  },
  carousel: {
    goTo: (slide) => `Ir a la diapositiva ${slide}`,
    next: "Diapositiva siguiente",
    previous: "Diapositiva anterior",
    roleDescription: "carrusel",
    slide: (slide, total) => `${slide} de ${total}`,
    slideRoleDescription: "diapositiva",
  },
  celebration: { action: "Continuar" },
  coachMarks: {
    back: "Atrás",
    done: "Listo",
    next: "Siguiente",
    skip: "Omitir",
  },
  codeBlock: { text: "Texto" },
  colorPicker: {
    bubblegum: "Chicle",
    grape: "Uva",
    hex: "Código hexadecimal",
    hue: "Tono",
    lemon: "Limón",
    lightness: "Luminosidad",
    mint: "Menta",
    saturation: "Saturación",
    sky: "Cielo",
    swatches: "Colores",
    tangerine: "Mandarina",
  },
  combobox: {
    clear: "Borrar",
    empty: "No hay coincidencias. Prueba con otra palabra.",
    remove: "Quitar",
    showOptions: "Mostrar opciones",
  },
  commandPalette: {
    close: "Cerrar",
    downArrow: "Flecha abajo",
    empty: "Ningún comando coincide. Prueba con otra palabra.",
    enterKey: "Intro",
    escapeKey: "Esc",
    label: "Paleta de comandos",
    move: "Mover",
    pick: "Elegir",
    search: "Buscar comandos",
    upArrow: "Flecha arriba",
  },
  copyButton: {
    copied: "Copiado",
    copy: "Copiar",
    failed: "No se pudo copiar",
  },
  countdown: {
    timeLeft: ({ hours, minutes, seconds }) =>
      `Tiempo restante: ${[
        hours > 0 ? count(hours, "hora", "horas") : "",
        minutes > 0 ? count(minutes, "minuto", "minutos") : "",
        seconds > 0 ? count(seconds, "segundo", "segundos") : "",
      ]
        .filter(Boolean)
        .join(" ")}`,
    timeUp: "Se acabó el tiempo",
  },
  dataTable: {
    columns: "Columnas",
    empty: "No hay resultados.",
    search: "Buscar",
    selectAll: "Seleccionar todas las filas de esta página",
    selectRow: "Seleccionar fila",
    selected: (selected, total) =>
      `${selected} de ${count(total, "fila seleccionada", "filas seleccionadas")}`,
    showColumns: "Mostrar columnas",
  },
  dateField: {
    day: "Día",
    incomplete: "Escribe el día, el mes y el año.",
    invalid: "Escribe una fecha válida.",
    month: "Mes",
    tooEarly: (date) => `Escribe una fecha igual o posterior al ${date}.`,
    tooLate: (date) => `Escribe una fecha igual o anterior al ${date}.`,
    year: "Año",
  },
  datePicker: {
    placeholder: "Elige una fecha",
    presets: "Atajos",
    rangeEnd: "Ahora elige el último día",
    rangePlaceholder: "Elige las fechas",
    rangeStart: "Elige el primer día",
    rangeTitle: "Elige las fechas",
    title: "Elige una fecha",
  },
  dialog: { close: "Cerrar" },
  fieldCount: {
    limit: (max) =>
      `Puedes escribir hasta ${count(max, "carácter", "caracteres")}.`,
    over: (value) =>
      `${rules.select(value) === "one" ? "Sobra" : "Sobran"} ${count(value, "carácter", "caracteres")}`,
    remaining: (value) =>
      `${rules.select(value) === "one" ? "Queda" : "Quedan"} ${count(value, "carácter", "caracteres")}`,
  },
  fileUpload: {
    added: (name) => `Se añadió ${name}.`,
    addedMany: (value) =>
      `Se añadieron ${count(value, "archivo", "archivos")}.`,
    countMany: (max) =>
      `Puedes añadir hasta ${count(max, "archivo", "archivos")}.`,
    countOne: "Solo puedes añadir un archivo.",
    remove: (name) => `Quitar ${name}`,
    removed: (name) => `Se quitó ${name}.`,
    sizeMany: (value, limit) =>
      `${count(value, "archivo es", "archivos son")} demasiado grandes. Elige archivos de hasta ${limit}.`,
    sizeOne: (name, limit) =>
      `${name} es demasiado grande. Elige un archivo de hasta ${limit}.`,
    typeMany: (value) =>
      `${count(value, "archivo no es", "archivos no son")} de un tipo que se pueda añadir aquí.`,
    typeOne: (name) =>
      `${name} no es un tipo de archivo que se pueda añadir aquí.`,
  },
  hearts: {
    label: "Vidas",
    value: (lives, max) => `${lives} de ${count(max, "vida", "vidas")}`,
  },
  holdButton: { hold: "Mantén pulsado" },
  indicator: {
    count: (value) => count(value, "nuevo", "nuevos"),
    dot: "Nuevo",
    overflow: (max) => `Más de ${max} nuevos`,
  },
  infiniteScroll: {
    end: "Has llegado al final",
    loadMore: "Cargar más",
    loading: "Cargando más",
  },
  leaderboard: { unit: "XP" },
  link: { newTab: "(se abre en una pestaña nueva)" },
  numberStepper: { decrement: "Disminuir", increment: "Aumentar" },
  otpField: {
    character: (index, length) => `Carácter ${index} de ${length}`,
  },
  pagination: {
    label: "Paginación",
    more: "Más páginas",
    next: "Siguiente",
    page: (page) => `Página ${page}`,
    previous: "Anterior",
    status: (page, total) => `Página ${page} de ${total}`,
  },
  passwordInput: {
    hidden: "Tu contraseña está oculta",
    hide: "Ocultar",
    hidePassword: "Ocultar contraseña",
    show: "Mostrar",
    showPassword: "Mostrar contraseña",
    shown: "Tu contraseña está visible",
  },
  pointsCounter: {
    label: (value, formatted) =>
      `${formatted} ${rules.select(value) === "one" ? "punto" : "puntos"}`,
  },
  poll: {
    votes: (value, formatted) =>
      `${formatted} ${rules.select(value) === "one" ? "voto" : "votos"}`,
    yourVote: "Tu voto",
  },
  progressRing: {
    complete: "Meta cumplida",
    value: (value, max) => `${value} de ${max}`,
  },
  pullToRefresh: {
    done: "Actualizado",
    refresh: "Actualizar",
    refreshing: "Actualizando",
  },
  rating: {
    item: (value) => count(value, "estrella", "estrellas"),
    value: (value, max) => `Calificación: ${decimal.format(value)} de ${max}`,
  },
  searchInput: { clear: "Borrar búsqueda" },
  sheet: { close: "Cerrar" },
  sidebar: { label: "Principal", trigger: "Barra lateral" },
  skipLink: { label: "Saltar al contenido" },
  slideToConfirm: { loading: "Cargando" },
  spinner: { label: "Cargando" },
  stat: { down: "Baja", up: "Sube" },
  steps: {
    done: ", completado",
    step: (step, total) => `Paso ${step} de ${total}`,
  },
  streak: {
    counter: (days, active) =>
      `Racha de ${count(days, "día", "días")}${active ? "" : ", pendiente hoy"}`,
    goalMet: "Meta cumplida",
    goalNotMet: "Meta no cumplida",
  },
  tableOfContents: { label: "En esta página" },
  timeline: {
    current: "Ahora",
    done: "Hecho",
    upcoming: "Próximamente",
  },
  timePicker: {
    done: "Listo",
    hours: "Horas",
    minutes: "Minutos",
    period: "a. m. o p. m.",
    placeholder: "Elige una hora",
    title: "Elige una hora",
  },
  toast: { dismiss: "Cerrar", region: "Notificaciones" },
  xpBar: {
    gain: (amount) => `+${amount} XP`,
    gained: (amount, value, max) => `+${amount} XP, ${value} de ${max}`,
    label: "Experiencia",
    level: (level) => `Nivel ${level}`,
    levelLabel: (level) => `Experiencia del nivel ${level}`,
    value: (value, max) => `${value} de ${max} XP`,
  },
};
