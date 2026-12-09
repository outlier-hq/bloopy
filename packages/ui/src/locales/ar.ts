import type { Messages } from "../lib/locale.tsx";

const rules = new Intl.PluralRules("ar");

/**
 * The forms of an Arabic noun after a number. `one` and `two` stand alone, without the number,
 * as Arabic says "دقيقة واحدة" and "دقيقتان". The others follow the number.
 */
interface Forms {
  one: string;
  two: string;
  /** 3 to 10. */
  few: string;
  /** 11 to 99. */
  many: string;
  /** 0, 100, and up. */
  other: string;
}

/* A count and its noun in the right form. Numbers use Western digits, as the components do. */
const count = (value: number, forms: Forms) => {
  const form = rules.select(value);

  if (form === "one" || form === "two") {
    return forms[form];
  }

  return `${value} ${form === "few" || form === "many" ? forms[form] : forms.other}`;
};

const hours: Forms = {
  few: "ساعات",
  many: "ساعة",
  one: "ساعة واحدة",
  other: "ساعة",
  two: "ساعتان",
};

const minutes: Forms = {
  few: "دقائق",
  many: "دقيقة",
  one: "دقيقة واحدة",
  other: "دقيقة",
  two: "دقيقتان",
};

const seconds: Forms = {
  few: "ثوانٍ",
  many: "ثانية",
  one: "ثانية واحدة",
  other: "ثانية",
  two: "ثانيتان",
};

const stars: Forms = {
  few: "نجوم",
  many: "نجمة",
  one: "نجمة واحدة",
  other: "نجمة",
  two: "نجمتان",
};

/* After "من" (of), so two days is "يومين". */
const days: Forms = {
  few: "أيام",
  many: "يومًا",
  one: "يوم واحد",
  other: "يوم",
  two: "يومين",
};

/**
 * Arabic (`ar`). Pass it to `LocaleProvider` as `messages`, with `locale="ar"`, and wrap the app
 * in `<DirectionProvider direction="rtl">` with `dir="rtl"` on the `html` element. It wants review
 * by a native speaker.
 */
export const arMessages: Messages = {
  achievement: {
    locked: "، مقفل",
    progress: "التقدّم",
    unlocked: "، مفتوح",
  },
  answerFeedback: { correct: "صحيح", incorrect: "خطأ" },
  breadcrumb: { label: "مسار التنقّل", more: "عرض المزيد من الصفحات" },
  calendar: {
    selected: (day) => `${day}، محدّد`,
    today: (day) => `اليوم، ${day}`,
  },
  carousel: {
    goTo: (slide) => `الانتقال إلى الشريحة ${slide}`,
    next: "الشريحة التالية",
    previous: "الشريحة السابقة",
    roleDescription: "عرض شرائح",
    slide: (slide, total) => `${slide} من ${total}`,
    slideRoleDescription: "شريحة",
  },
  celebration: { action: "متابعة" },
  coachMarks: { back: "رجوع", done: "تم", next: "التالي", skip: "تخطٍّ" },
  codeBlock: { copied: "تم النسخ", copy: "نسخ", text: "نص" },
  combobox: {
    clear: "مسح",
    empty: "لا توجد نتائج مطابقة. جرّب كلمة أخرى.",
    remove: "إزالة",
    showOptions: "عرض الخيارات",
  },
  commandPalette: {
    close: "إغلاق",
    downArrow: "سهم لأسفل",
    empty: "لا يوجد أمر مطابق. جرّب كلمة أخرى.",
    enterKey: "Enter",
    escapeKey: "Esc",
    label: "لوحة الأوامر",
    move: "تنقّل",
    pick: "اختيار",
    search: "البحث في الأوامر",
    upArrow: "سهم لأعلى",
  },
  countdown: {
    timeLeft: (time) =>
      `الوقت المتبقي: ${[
        time.hours > 0 ? count(time.hours, hours) : "",
        time.minutes > 0 ? count(time.minutes, minutes) : "",
        time.seconds > 0 ? count(time.seconds, seconds) : "",
      ]
        .filter(Boolean)
        .join(" و")}`,
    timeUp: "انتهى الوقت",
  },
  dataTable: {
    columns: "الأعمدة",
    empty: "لا توجد نتائج.",
    search: "بحث",
    selectAll: "تحديد كل الصفوف في هذه الصفحة",
    selectRow: "تحديد الصف",
    selected: (selected, total) => `الصفوف المحدّدة: ${selected} من ${total}`,
    showColumns: "عرض الأعمدة",
  },
  datePicker: { placeholder: "اختر تاريخًا", title: "اختر تاريخًا" },
  dialog: { close: "إغلاق" },
  hearts: {
    label: "الأرواح",
    value: (lives, max) => `الأرواح: ${lives} من ${max}`,
  },
  leaderboard: { unit: "XP" },
  numberStepper: { decrement: "إنقاص", increment: "زيادة" },
  otpField: {
    character: (index, length) => `الحرف ${index} من ${length}`,
  },
  pagination: {
    label: "التنقّل بين الصفحات",
    more: "صفحات أخرى",
    next: "التالي",
    page: (page) => `الصفحة ${page}`,
    previous: "السابق",
    status: (page, total) => `الصفحة ${page} من ${total}`,
  },
  passwordInput: {
    hidden: "كلمة المرور مخفية",
    hide: "إخفاء",
    hidePassword: "إخفاء كلمة المرور",
    show: "إظهار",
    showPassword: "إظهار كلمة المرور",
    shown: "كلمة المرور ظاهرة",
  },
  progressRing: {
    complete: "تحقّق الهدف",
    value: (value, max) => `${value} من ${max}`,
  },
  pullToRefresh: {
    done: "تم التحديث",
    refresh: "تحديث",
    refreshing: "جارٍ التحديث",
  },
  rating: {
    item: (value) => count(value, stars),
    value: (value, max) => `التقييم ${Math.round(value * 10) / 10} من ${max}`,
  },
  searchInput: { clear: "مسح البحث" },
  sheet: { close: "إغلاق" },
  sidebar: { label: "التنقّل الرئيسي", trigger: "الشريط الجانبي" },
  spinner: { label: "جارٍ التحميل" },
  steps: {
    done: "، مكتملة",
    step: (step, total) => `الخطوة ${step} من ${total}`,
  },
  streak: {
    counter: (streak, active) =>
      `سلسلة من ${count(streak, days)}${active ? "" : "، لم تكتمل اليوم"}`,
    goalMet: "تحقّق الهدف",
    goalNotMet: "لم يتحقّق الهدف",
  },
  toast: { dismiss: "إغلاق", region: "الإشعارات" },
  xpBar: {
    gain: (amount) => `+${amount} XP`,
    gained: (amount, value, max) => `+${amount} XP، ${value} من ${max}`,
    label: "الخبرة",
    level: (level) => `المستوى ${level}`,
    levelLabel: (level) => `خبرة المستوى ${level}`,
    value: (value, max) => `${value} من ${max} XP`,
  },
};
