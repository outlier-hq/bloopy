import type { Messages } from "../lib/locale.tsx";

/* A rating such as 4,3, with the Indonesian decimal comma. */
const decimal = new Intl.NumberFormat("id", { maximumFractionDigits: 1 });

/** Indonesian (`id`). Pass it to `LocaleProvider` as `messages`, with `locale="id"`. */
export const idMessages: Messages = {
  achievement: {
    locked: ", terkunci",
    progress: "Progres",
    unlocked: ", terbuka",
  },
  answerFeedback: { correct: "Benar", incorrect: "Salah" },
  breadcrumb: { label: "Jejak halaman", more: "Tampilkan halaman lain" },
  calendar: {
    selected: (day) => `${day}, dipilih`,
    today: (day) => `Hari ini, ${day}`,
  },
  carousel: {
    goTo: (slide) => `Ke slide ${slide}`,
    next: "Slide berikutnya",
    previous: "Slide sebelumnya",
    roleDescription: "korsel",
    slide: (slide, count) => `${slide} dari ${count}`,
    slideRoleDescription: "slide",
  },
  celebration: { action: "Lanjut" },
  coachMarks: {
    back: "Kembali",
    done: "Selesai",
    next: "Lanjut",
    skip: "Lewati",
  },
  codeBlock: { copied: "Tersalin", copy: "Salin", text: "Teks" },
  combobox: {
    clear: "Hapus",
    empty: "Tidak ada yang cocok. Coba kata lain.",
    remove: "Hapus",
    showOptions: "Tampilkan pilihan",
  },
  commandPalette: {
    close: "Tutup",
    downArrow: "Panah bawah",
    empty: "Tidak ada perintah yang cocok. Coba kata lain.",
    enterKey: "Enter",
    escapeKey: "Esc",
    label: "Palet perintah",
    move: "Pindah",
    pick: "Pilih",
    search: "Cari perintah",
    upArrow: "Panah atas",
  },
  countdown: {
    timeLeft: ({ hours, minutes, seconds }) =>
      `Sisa ${[
        hours > 0 ? `${hours} jam` : "",
        minutes > 0 ? `${minutes} menit` : "",
        seconds > 0 ? `${seconds} detik` : "",
      ]
        .filter(Boolean)
        .join(" ")}`,
    timeUp: "Waktu habis",
  },
  dataTable: {
    columns: "Kolom",
    empty: "Tidak ada hasil.",
    search: "Cari",
    selectAll: "Pilih semua baris di halaman ini",
    selectRow: "Pilih baris",
    selected: (selected, total) => `${selected} dari ${total} baris dipilih`,
    showColumns: "Tampilkan kolom",
  },
  datePicker: { placeholder: "Pilih tanggal", title: "Pilih tanggal" },
  dialog: { close: "Tutup" },
  hearts: {
    label: "Nyawa",
    value: (lives, max) => `${lives} dari ${max} nyawa`,
  },
  leaderboard: { unit: "XP" },
  numberStepper: { decrement: "Kurangi", increment: "Tambah" },
  otpField: {
    character: (index, length) => `Karakter ${index} dari ${length}`,
  },
  pagination: {
    label: "Navigasi halaman",
    more: "Halaman lainnya",
    next: "Berikutnya",
    page: (page) => `Halaman ${page}`,
    previous: "Sebelumnya",
    status: (page, total) => `Halaman ${page} dari ${total}`,
  },
  passwordInput: {
    hidden: "Kata sandi disembunyikan",
    hide: "Sembunyikan",
    hidePassword: "Sembunyikan kata sandi",
    show: "Lihat",
    showPassword: "Lihat kata sandi",
    shown: "Kata sandi terlihat",
  },
  progressRing: {
    complete: "Target tercapai",
    value: (value, max) => `${value} dari ${max}`,
  },
  pullToRefresh: {
    done: "Sudah diperbarui",
    refresh: "Muat ulang",
    refreshing: "Memuat ulang",
  },
  rating: {
    item: (value) => `${value} bintang`,
    value: (value, max) => `Nilai ${decimal.format(value)} dari ${max}`,
  },
  searchInput: { clear: "Hapus pencarian" },
  sheet: { close: "Tutup" },
  sidebar: { label: "Utama", trigger: "Bilah samping" },
  spinner: { label: "Memuat" },
  steps: {
    done: ", selesai",
    step: (step, count) => `Langkah ${step} dari ${count}`,
  },
  streak: {
    counter: (count, active) =>
      `Runtunan ${count} hari${active ? "" : ", hari ini belum selesai"}`,
    goalMet: "Target tercapai",
    goalNotMet: "Target belum tercapai",
  },
  toast: { dismiss: "Tutup", region: "Notifikasi" },
  xpBar: {
    gain: (amount) => `+${amount} XP`,
    gained: (amount, value, max) => `+${amount} XP, ${value} dari ${max}`,
    label: "Poin pengalaman",
    level: (level) => `Level ${level}`,
    levelLabel: (level) => `Poin pengalaman level ${level}`,
    value: (value, max) => `${value} dari ${max} XP`,
  },
};
