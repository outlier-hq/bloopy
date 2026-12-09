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
  breadcrumb: { label: "Ruta de navegación", more: "Mostrar más páginas" },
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
  codeBlock: { copied: "Copiado", copy: "Copiar", text: "Texto" },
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
  datePicker: { placeholder: "Elige una fecha", title: "Elige una fecha" },
  dialog: { close: "Cerrar" },
  hearts: {
    label: "Vidas",
    value: (lives, max) => `${lives} de ${count(max, "vida", "vidas")}`,
  },
  leaderboard: { unit: "XP" },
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
  spinner: { label: "Cargando" },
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
