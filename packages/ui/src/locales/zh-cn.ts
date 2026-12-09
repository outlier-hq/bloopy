"use client";

import type { Messages } from "../lib/locale.tsx";

/**
 * Simplified Chinese (`zh-CN`). Pass it to `LocaleProvider` as `messages`, with
 * `locale="zh-CN"`. It wants review by a native speaker.
 */
export const zhCNMessages: Messages = {
  achievement: {
    locked: "，未解锁",
    progress: "进度",
    unlocked: "，已解锁",
  },
  answerFeedback: { correct: "正确", incorrect: "错误" },
  autocomplete: {
    empty: "没有匹配项。你输入的内容仍可使用。",
    showSuggestions: "显示建议",
  },
  breadcrumb: { label: "面包屑导航", more: "显示更多页面" },
  button: { loading: "加载中" },
  calendar: {
    selected: (day) => `${day}，已选中`,
    today: (day) => `今天，${day}`,
  },
  carousel: {
    goTo: (slide) => `转到第 ${slide} 张`,
    next: "下一张",
    previous: "上一张",
    roleDescription: "轮播",
    slide: (slide, total) => `第 ${slide} 张，共 ${total} 张`,
    slideRoleDescription: "幻灯片",
  },
  celebration: { action: "继续" },
  coachMarks: { back: "上一步", done: "完成", next: "下一步", skip: "跳过" },
  codeBlock: { text: "文本" },
  colorPicker: {
    bubblegum: "泡泡糖",
    grape: "葡萄",
    hex: "十六进制色值",
    hue: "色相",
    lemon: "柠檬",
    lightness: "亮度",
    mint: "薄荷",
    saturation: "饱和度",
    sky: "天空",
    swatches: "颜色",
    tangerine: "橘子",
  },
  combobox: {
    clear: "清除",
    empty: "没有匹配项，换个词试试吧。",
    remove: "移除",
    showOptions: "显示选项",
  },
  commandPalette: {
    close: "关闭",
    downArrow: "下箭头",
    empty: "没有匹配的命令，换个词试试吧。",
    enterKey: "Enter",
    escapeKey: "Esc",
    label: "命令面板",
    move: "移动",
    pick: "选择",
    search: "搜索命令",
    upArrow: "上箭头",
  },
  copyButton: { copied: "已复制", copy: "复制", failed: "无法复制" },
  countdown: {
    timeLeft: ({ hours, minutes, seconds }) =>
      `还剩 ${[
        hours > 0 ? `${hours} 小时` : "",
        minutes > 0 ? `${minutes} 分钟` : "",
        seconds > 0 ? `${seconds} 秒` : "",
      ]
        .filter(Boolean)
        .join(" ")}`,
    timeUp: "时间到",
  },
  dataTable: {
    columns: "列",
    empty: "没有结果。",
    search: "搜索",
    selectAll: "选择本页所有行",
    selectRow: "选择行",
    selected: (selected, total) => `已选择 ${selected} 行，共 ${total} 行`,
    showColumns: "显示列",
  },
  dateField: {
    day: "日",
    incomplete: "请填写年、月、日。",
    invalid: "请输入有效的日期。",
    month: "月",
    tooEarly: (date) => `请输入 ${date} 或之后的日期。`,
    tooLate: (date) => `请输入 ${date} 或之前的日期。`,
    year: "年",
  },
  datePicker: {
    placeholder: "选择日期",
    presets: "快捷选项",
    rangeEnd: "现在选择结束日期",
    rangePlaceholder: "选择日期范围",
    rangeStart: "选择开始日期",
    rangeTitle: "选择日期范围",
    title: "选择日期",
  },
  dialog: { close: "关闭" },
  fieldCount: {
    limit: (max) => `最多可输入 ${max} 个字符。`,
    over: (count) => `超出 ${count} 个字符`,
    remaining: (count) => `还可输入 ${count} 个字符`,
  },
  fileUpload: {
    added: (name) => `已添加 ${name}。`,
    addedMany: (count) => `已添加 ${count} 个文件。`,
    countMany: (max) => `最多可添加 ${max} 个文件。`,
    countOne: "只能添加一个文件。",
    remove: (name) => `移除 ${name}`,
    removed: (name) => `已移除 ${name}。`,
    sizeMany: (count, limit) =>
      `${count} 个文件太大。请选择不超过 ${limit} 的文件。`,
    sizeOne: (name, limit) => `${name} 太大。请选择不超过 ${limit} 的文件。`,
    typeMany: (count) => `${count} 个文件的类型不能在这里添加。`,
    typeOne: (name) => `${name} 的文件类型不能在这里添加。`,
  },
  hearts: {
    label: "生命",
    value: (lives, max) => `剩余 ${lives} 条命，共 ${max} 条`,
  },
  holdButton: { hold: "按住不放" },
  indicator: {
    count: (value) => `${value} 条新消息`,
    dot: "有新消息",
    overflow: (max) => `超过 ${max} 条新消息`,
  },
  infiniteScroll: {
    end: "已经到底了",
    loadMore: "加载更多",
    loading: "正在加载",
  },
  leaderboard: { unit: "XP" },
  link: { newTab: "（在新标签页中打开）" },
  numberStepper: { decrement: "减少", increment: "增加" },
  otpField: {
    character: (index, length) => `第 ${index} 个字符，共 ${length} 个`,
  },
  pagination: {
    label: "分页",
    more: "更多页面",
    next: "下一页",
    page: (page) => `第 ${page} 页`,
    previous: "上一页",
    status: (page, total) => `第 ${page} 页，共 ${total} 页`,
  },
  passwordInput: {
    hidden: "密码已隐藏",
    hide: "隐藏",
    hidePassword: "隐藏密码",
    show: "显示",
    showPassword: "显示密码",
    shown: "密码已显示",
  },
  pointsCounter: { label: (_value, formatted) => `${formatted} 积分` },
  poll: {
    votes: (_count, formatted) => `${formatted} 票`,
    yourVote: "你的选择",
  },
  progressRing: {
    complete: "目标达成",
    value: (value, max) => `${value}，共 ${max}`,
  },
  pullToRefresh: {
    done: "已更新",
    refresh: "刷新",
    refreshing: "正在刷新",
  },
  rating: {
    item: (value) => `${value} 颗星`,
    value: (value, max) => `评分 ${Math.round(value * 10) / 10}，满分 ${max}`,
  },
  searchInput: { clear: "清除搜索" },
  sheet: { close: "关闭" },
  sidebar: { label: "主导航", trigger: "侧边栏" },
  skipLink: { label: "跳到主要内容" },
  slideToConfirm: { loading: "正在加载" },
  spinner: { label: "加载中" },
  stat: { down: "下降", up: "上升" },
  steps: {
    done: "，已完成",
    step: (step, total) => `第 ${step} 步，共 ${total} 步`,
  },
  streak: {
    counter: (days, active) =>
      `连续 ${days} 天${active ? "" : "，今天还没完成"}`,
    goalMet: "已达成目标",
    goalNotMet: "未达成目标",
  },
  tableOfContents: { label: "本页内容" },
  timeline: { current: "进行中", done: "已完成", upcoming: "即将到来" },
  timePicker: {
    done: "完成",
    hours: "小时",
    minutes: "分钟",
    period: "上午或下午",
    placeholder: "选择时间",
    title: "选择时间",
  },
  toast: { dismiss: "关闭", region: "通知" },
  xpBar: {
    gain: (amount) => `+${amount} XP`,
    gained: (amount, value, max) => `+${amount} XP，${value}/${max}`,
    label: "经验值",
    level: (level) => `等级 ${level}`,
    levelLabel: (level) => `等级 ${level} 经验值`,
    value: (value, max) => `${value}/${max} XP`,
  },
};
