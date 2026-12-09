import type { Messages } from "../lib/locale.tsx";

/**
 * Japanese (`ja`). Pass it to `LocaleProvider` as `messages`, with `locale="ja"`. It wants review
 * by a native speaker.
 */
export const jaMessages: Messages = {
  achievement: {
    locked: "、ロック中",
    progress: "進み具合",
    unlocked: "、解除済み",
  },
  answerFeedback: { correct: "正解", incorrect: "不正解" },
  autocomplete: {
    empty: "一致する候補はありません。入力した内容はそのまま使えます。",
    showSuggestions: "候補を表示",
  },
  breadcrumb: { label: "パンくずリスト", more: "ほかのページを表示" },
  calendar: {
    selected: (day) => `${day}、選択中`,
    today: (day) => `今日、${day}`,
  },
  carousel: {
    goTo: (slide) => `スライド${slide}へ移動`,
    next: "次のスライド",
    previous: "前のスライド",
    roleDescription: "カルーセル",
    slide: (slide, total) => `${total}枚中${slide}枚目`,
    slideRoleDescription: "スライド",
  },
  celebration: { action: "続ける" },
  coachMarks: { back: "戻る", done: "完了", next: "次へ", skip: "スキップ" },
  codeBlock: { text: "テキスト" },
  colorPicker: {
    bubblegum: "バブルガム",
    grape: "グレープ",
    hex: "カラーコード",
    hue: "色相",
    lemon: "レモン",
    lightness: "明度",
    mint: "ミント",
    saturation: "彩度",
    sky: "スカイ",
    swatches: "カラー",
    tangerine: "オレンジ",
  },
  combobox: {
    clear: "クリア",
    empty: "一致するものがありません。別の言葉で試してみてね。",
    remove: "削除",
    showOptions: "候補を表示",
  },
  commandPalette: {
    close: "閉じる",
    downArrow: "下矢印",
    empty: "一致するコマンドがありません。別の言葉で試してみてね。",
    enterKey: "Enter",
    escapeKey: "Esc",
    label: "コマンドパレット",
    move: "移動",
    pick: "選択",
    search: "コマンドを検索",
    upArrow: "上矢印",
  },
  copyButton: {
    copied: "コピーしました",
    copy: "コピー",
    failed: "コピーできませんでした",
  },
  countdown: {
    timeLeft: ({ hours, minutes, seconds }) =>
      `残り${hours > 0 ? `${hours}時間` : ""}${minutes > 0 ? `${minutes}分` : ""}${seconds > 0 ? `${seconds}秒` : ""}`,
    timeUp: "時間切れ",
  },
  dataTable: {
    columns: "列",
    empty: "結果がありません。",
    search: "検索",
    selectAll: "このページの行をすべて選択",
    selectRow: "行を選択",
    selected: (selected, total) => `${total}行中${selected}行を選択中`,
    showColumns: "表示する列",
  },
  datePicker: { placeholder: "日付を選択", title: "日付を選択" },
  dialog: { close: "閉じる" },
  fileUpload: {
    added: (name) => `${name}を追加しました。`,
    addedMany: (count) => `${count}個のファイルを追加しました。`,
    countMany: (max) => `ファイルは${max}個まで追加できます。`,
    countOne: "ファイルは1つだけ追加できます。",
    remove: (name) => `${name}を削除`,
    removed: (name) => `${name}を削除しました。`,
    sizeMany: (count, limit) =>
      `${count}個のファイルが大きすぎます。${limit}以下のファイルを選んでください。`,
    sizeOne: (name, limit) =>
      `${name}は大きすぎます。${limit}以下のファイルを選んでください。`,
    typeMany: (count) => `${count}個のファイルはここに追加できない種類です。`,
    typeOne: (name) => `${name}はここに追加できない種類のファイルです。`,
  },
  hearts: {
    label: "ライフ",
    value: (lives, max) => `ライフ${max}個中${lives}個`,
  },
  holdButton: { hold: "長押ししてください" },
  infiniteScroll: {
    end: "最後まで表示しました",
    loadMore: "さらに読み込む",
    loading: "読み込み中",
  },
  leaderboard: { unit: "XP" },
  numberStepper: { decrement: "減らす", increment: "増やす" },
  otpField: {
    character: (index, length) => `${length}文字中${index}文字目`,
  },
  pagination: {
    label: "ページ送り",
    more: "ほかのページ",
    next: "次へ",
    page: (page) => `${page}ページ`,
    previous: "前へ",
    status: (page, total) => `${total}ページ中${page}ページ目`,
  },
  passwordInput: {
    hidden: "パスワードを隠しました",
    hide: "隠す",
    hidePassword: "パスワードを隠す",
    show: "表示",
    showPassword: "パスワードを表示",
    shown: "パスワードを表示しています",
  },
  poll: {
    votes: (_count, formatted) => `${formatted}票`,
    yourVote: "あなたの票",
  },
  progressRing: {
    complete: "目標達成",
    value: (value, max) => `${max}中${value}`,
  },
  pullToRefresh: {
    done: "更新しました",
    refresh: "更新",
    refreshing: "更新中",
  },
  rating: {
    item: (value) => `星${value}`,
    value: (value, max) => `${max}点中${Math.round(value * 10) / 10}点`,
  },
  searchInput: { clear: "検索をクリア" },
  sheet: { close: "閉じる" },
  sidebar: { label: "メイン", trigger: "サイドバー" },
  slideToConfirm: { loading: "読み込み中" },
  spinner: { label: "読み込み中" },
  steps: {
    done: "、完了",
    step: (step, total) => `${total}ステップ中${step}ステップ目`,
  },
  streak: {
    counter: (days, active) => `${days}日連続${active ? "" : "、今日はまだ"}`,
    goalMet: "目標達成",
    goalNotMet: "目標未達成",
  },
  tableOfContents: { label: "このページの内容" },
  toast: { dismiss: "閉じる", region: "通知" },
  xpBar: {
    gain: (amount) => `+${amount} XP`,
    gained: (amount, value, max) => `+${amount} XP、${max}中${value}`,
    label: "経験値",
    level: (level) => `レベル${level}`,
    levelLabel: (level) => `レベル${level}の経験値`,
    value: (value, max) => `${max} XP中${value} XP`,
  },
};
