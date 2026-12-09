"use client";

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
  autocomplete: {
    empty: "Tidak ada yang cocok. Teksmu tetap bisa dipakai.",
    showSuggestions: "Tampilkan saran",
  },
  breadcrumb: { label: "Jejak halaman", more: "Tampilkan halaman lain" },
  button: { loading: "Memuat" },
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
  codeBlock: { text: "Teks" },
  colorPicker: {
    bubblegum: "Permen karet",
    grape: "Anggur",
    hex: "Kode hex",
    hue: "Rona",
    lemon: "Lemon",
    lightness: "Kecerahan",
    mint: "Mint",
    saturation: "Saturasi",
    sky: "Langit",
    swatches: "Warna",
    tangerine: "Jeruk",
  },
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
  copyButton: { copied: "Tersalin", copy: "Salin", failed: "Gagal menyalin" },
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
  dateField: {
    day: "Tanggal",
    incomplete: "Isi tanggal, bulan, dan tahun.",
    invalid: "Masukkan tanggal yang benar.",
    month: "Bulan",
    tooEarly: (date) => `Masukkan tanggal ${date} atau setelahnya.`,
    tooLate: (date) => `Masukkan tanggal ${date} atau sebelumnya.`,
    year: "Tahun",
  },
  datePicker: {
    placeholder: "Pilih tanggal",
    presets: "Pilihan cepat",
    rangeEnd: "Sekarang pilih hari terakhir",
    rangePlaceholder: "Pilih rentang tanggal",
    rangeStart: "Pilih hari pertama",
    rangeTitle: "Pilih rentang tanggal",
    title: "Pilih tanggal",
  },
  dialog: { close: "Tutup" },
  fieldCount: {
    limit: (max) => `Kamu bisa menulis hingga ${max} karakter.`,
    over: (count) => `Kelebihan ${count} karakter`,
    remaining: (count) => `Sisa ${count} karakter`,
  },
  fileUpload: {
    added: (name) => `${name} ditambahkan.`,
    addedMany: (count) => `${count} file ditambahkan.`,
    countMany: (max) => `Kamu bisa menambahkan hingga ${max} file.`,
    countOne: "Kamu hanya bisa menambahkan satu file.",
    remove: (name) => `Hapus ${name}`,
    removed: (name) => `${name} dihapus.`,
    sizeMany: (count, limit) =>
      `${count} file terlalu besar. Pilih file hingga ${limit}.`,
    sizeOne: (name, limit) =>
      `${name} terlalu besar. Pilih file hingga ${limit}.`,
    typeMany: (count) =>
      `${count} file bukan jenis yang bisa ditambahkan di sini.`,
    typeOne: (name) =>
      `${name} bukan jenis file yang bisa ditambahkan di sini.`,
  },
  hearts: {
    label: "Nyawa",
    value: (lives, max) => `${lives} dari ${max} nyawa`,
  },
  holdButton: { hold: "Tekan dan tahan" },
  indicator: {
    count: (value) => `${value} baru`,
    dot: "Baru",
    overflow: (max) => `Lebih dari ${max} baru`,
  },
  infiniteScroll: {
    end: "Kamu sudah sampai di akhir",
    loadMore: "Muat lagi",
    loading: "Memuat lagi",
  },
  leaderboard: { unit: "XP" },
  link: { newTab: "(buka di tab baru)" },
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
  pointsCounter: { label: (_value, formatted) => `${formatted} poin` },
  poll: {
    votes: (_count, formatted) => `${formatted} suara`,
    yourVote: "Pilihanmu",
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
  skipLink: { label: "Langsung ke konten" },
  slideToConfirm: { loading: "Memuat" },
  spinner: { label: "Memuat" },
  stat: { down: "Turun", up: "Naik" },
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
  tableOfContents: { label: "Di halaman ini" },
  timeline: {
    current: "Sekarang",
    done: "Selesai",
    upcoming: "Akan datang",
  },
  timePicker: {
    done: "Selesai",
    hours: "Jam",
    minutes: "Menit",
    period: "AM atau PM",
    placeholder: "Pilih waktu",
    title: "Pilih waktu",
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
