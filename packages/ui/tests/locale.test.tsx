import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { cleanup, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import {
  Autocomplete,
  AutocompleteInput,
  Avatar,
  AvatarGroup,
  ColorPicker,
  CopyButton,
  FileUpload,
  FileUploadList,
  HoldButton,
  Indicator,
  InfiniteScroll,
  Link,
  PointsCounter,
  SkipLink,
  StatChange,
  Timeline,
  TimelineDot,
  TimelineItem,
  Poll,
  PollOption,
  PollTotal,
  SlideToConfirm,
  TableOfContents,
  DateField,
  DatePicker,
  Dialog,
  DialogContent,
  DialogTitle,
  Field,
  FieldCount,
  FieldLabel,
  Hearts,
  Input,
  LocaleProvider,
  NumberTicker,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PasswordInput,
  Rating,
  Spinner,
  Steps,
  StreakCounter,
  TimePicker,
  arMessages,
  deMessages,
  enMessages,
  esMessages,
  frMessages,
  idMessages,
  jaMessages,
  ptBRMessages,
  useLocale,
  zhCNMessages,
} from "../src/index.ts";
import type { Messages } from "../src/index.ts";

/* jsdom has no matchMedia. A desktop screen, with reduced motion, so numbers land at once. */
const stubScreen = () => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn<
      (
        query: string
      ) => Pick<
        MediaQueryList,
        "matches" | "addEventListener" | "removeEventListener"
      >
    >((query) => ({
      addEventListener: vi.fn<MediaQueryList["addEventListener"]>(),
      matches: query.includes("reduce"),
      removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
    }))
  );
};

/* Shows the locale and two words, to check how providers merge. */
const Words = () => {
  const { locale, messages } = useLocale();

  return (
    <p>
      {locale} {messages.spinner.label} {messages.dialog.close}
    </p>
  );
};

const Indonesian = ({ children }: { children: ReactNode }) => (
  <LocaleProvider locale="id" messages={idMessages}>
    {children}
  </LocaleProvider>
);

describe(LocaleProvider, () => {
  beforeEach(() => {
    stubScreen();
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("speaks English without a provider", () => {
    render(<Spinner />);

    expect(screen.getByRole("status").textContent).toBe("Loading");
  });

  it("names the reward kit in Indonesian", () => {
    render(
      <Indonesian>
        <Spinner />
        <Hearts value={3} />
        <StreakCounter count={12} active={false} />
        <Steps count={3} step={2} />
        <Rating readOnly value={4.3} />
      </Indonesian>
    );

    expect(screen.getByText("Memuat")).toBeTruthy();
    expect(
      screen
        .getByRole("meter", { name: "Nyawa" })
        .getAttribute("aria-valuetext")
    ).toBe("3 dari 5 nyawa");
    expect(
      screen.getByRole("status", {
        name: "Runtunan 12 hari, hari ini belum selesai",
      })
    ).toBeTruthy();
    expect(screen.getByText("Langkah 1 dari 3, selesai")).toBeTruthy();
    expect(screen.getByRole("img", { name: "Nilai 4,3 dari 5" })).toBeTruthy();
  });

  it("names controls and navigation in Indonesian", () => {
    render(
      <Indonesian>
        <PasswordInput aria-label="Kata sandi" />
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#1" />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#3" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </Indonesian>
    );

    expect(
      screen.getByRole("button", { name: "Lihat kata sandi" })
    ).toBeTruthy();
    expect(
      screen.getByRole("navigation", { name: "Navigasi halaman" })
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: "Sebelumnya" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Berikutnya" })).toBeTruthy();
  });

  it("names the newest buttons in Indonesian", () => {
    render(
      <Indonesian>
        <CopyButton value="BLOOP-42" />
        <HoldButton>Atur ulang</HoldButton>
        <SlideToConfirm label="Geser untuk mulai" loading done />
        <InfiniteScroll
          hasMore
          loading={false}
          onLoadMore={vi.fn<() => void>()}
        >
          <ul />
        </InfiniteScroll>
      </Indonesian>
    );

    expect(screen.getByRole("button", { name: "Salin" })).toBeTruthy();
    expect(screen.getByText("Tekan dan tahan")).toBeTruthy();
    expect(screen.getByText("Memuat")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Muat lagi" })).toBeTruthy();
  });

  it("names the newest pickers in Indonesian", () => {
    const photo = new File(["x"], "foto.png", { type: "image/png" });

    render(
      <Indonesian>
        <ColorPicker aria-label="Warna tim" />
        <FileUpload defaultValue={[photo]}>
          <FileUploadList />
        </FileUpload>
        <Autocomplete items={["Jakarta"]}>
          <AutocompleteInput aria-label="Kota" showTrigger />
        </Autocomplete>
      </Indonesian>
    );

    expect(screen.getByRole("radio", { name: "Anggur" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Hapus foto.png" })).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Tampilkan saran" })
    ).toBeTruthy();
  });

  it("counts poll votes and names the contents in Indonesian", () => {
    render(
      <Indonesian>
        <TableOfContents items={[{ id: "a", level: 2, title: "Pembuka" }]} />
        <Poll results={{ malam: 1, pagi: 1234 }} revealed>
          <PollOption value="pagi">Pagi</PollOption>
          <PollOption value="malam">Malam</PollOption>
          <PollTotal />
        </Poll>
      </Indonesian>
    );

    expect(
      screen.getAllByRole("navigation", { name: "Di halaman ini" }).length
    ).toBeGreaterThan(0);
    expect(screen.getByText("1.235 suara")).toBeTruthy();
  });

  it("names the links and indicators in Indonesian", () => {
    render(
      <Indonesian>
        <SkipLink />
        <Link href="https://example.com" external>
          Pusat bantuan
        </Link>
        <Indicator count={3} />
        <Indicator count={250} />
      </Indonesian>
    );

    expect(
      screen.getByRole("link", { name: "Langsung ke konten" })
    ).toBeTruthy();
    expect(
      screen.getByRole("link", {
        name: /^Pusat bantuan ?\(buka di tab baru\)$/u,
      })
    ).toBeTruthy();
    expect(screen.getByText("3 baru")).toBeTruthy();
    expect(screen.getByText("Lebih dari 99 baru")).toBeTruthy();
  });

  it("names the stats, points, and timeline in Indonesian", () => {
    render(
      <Indonesian>
        <PointsCounter value={1250} icon={null} cue={false} />
        <dl>
          <StatChange trend="down">-3 minggu ini</StatChange>
        </dl>
        <Timeline>
          <TimelineItem state="done">
            <TimelineDot />
          </TimelineItem>
          <TimelineItem state="upcoming">
            <TimelineDot />
          </TimelineItem>
        </Timeline>
      </Indonesian>
    );

    expect(screen.getByRole("status", { name: "1.250 poin" })).toBeTruthy();
    expect(screen.getByRole("definition").textContent).toBe(
      "Turun -3 minggu ini"
    );
    expect(
      screen.getAllByRole("listitem").map((item) => item.textContent)
    ).toStrictEqual(["Selesai", "Akan datang"]);
  });

  it("names the time picker in Indonesian", () => {
    render(
      <Indonesian>
        <TimePicker sheet={false} defaultOpen />
      </Indonesian>
    );

    expect(screen.getByRole("radiogroup", { name: "Jam" })).toBeTruthy();
    expect(screen.getByRole("radiogroup", { name: "Menit" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Selesai" })).toBeTruthy();
  });

  it("names the date field, the range, and the count in Indonesian", () => {
    render(
      <Indonesian>
        <DateField aria-label="Tanggal lahir" />
        <DatePicker mode="range" sheet={false} />
        <Field>
          <FieldLabel>Bio</FieldLabel>
          <Input maxLength={140} />
          <FieldCount />
        </Field>
      </Indonesian>
    );

    // Indonesian writes the day first.
    expect(
      screen.getByRole("group", { name: "Tanggal lahir" }).textContent
    ).toBe("TanggalBulanTahun");
    expect(screen.getByText("Pilih rentang tanggal")).toBeTruthy();
    expect(
      screen.getByRole("textbox", {
        description: "Kamu bisa menulis hingga 140 karakter.",
      })
    ).toBeTruthy();
  });

  it("names the close button of a dialog", () => {
    render(
      <Indonesian>
        <Dialog open>
          <DialogContent>
            <DialogTitle>Keluar dari pelajaran?</DialogTitle>
          </DialogContent>
        </Dialog>
      </Indonesian>
    );

    expect(screen.getByRole("button", { name: "Tutup" })).toBeTruthy();
  });

  it("lets a prop win over the language pack", () => {
    render(
      <Indonesian>
        <Spinner label="Menyimpan runtunanmu" />
        <Hearts value={2} aria-label="Sisa nyawa" />
      </Indonesian>
    );

    expect(screen.getByText("Menyimpan runtunanmu")).toBeTruthy();
    expect(screen.getByRole("meter", { name: "Sisa nyawa" })).toBeTruthy();
  });

  it("merges a nested provider over the outer one", () => {
    render(
      <Indonesian>
        <LocaleProvider messages={{ spinner: { label: "Sebentar" } }}>
          <Words />
        </LocaleProvider>
      </Indonesian>
    );

    expect(screen.getByText("id Sebentar Tutup")).toBeTruthy();
  });

  it("formats numbers and dates in the provider's locale", () => {
    const { container } = render(
      <LocaleProvider locale="de">
        <NumberTicker value={1234.5} cue={false} />
      </LocaleProvider>
    );

    expect(container.textContent).toContain("1.234,5");

    cleanup();

    render(
      <Indonesian>
        <AvatarGroup label="Teman yang belajar ini" max={1} total={1205}>
          <Avatar name="Ade" />
        </AvatarGroup>
        <DatePicker sheet={false} defaultValue={new Date(2026, 11, 9)} />
      </Indonesian>
    );

    expect(screen.getByText("+1,2 rb")).toBeTruthy();
    expect(screen.getByRole("button").textContent).toContain("9 Des 2026");
  });

  it("lets the locale prop of a component win", () => {
    const { container } = render(
      <LocaleProvider locale="de">
        <NumberTicker value={1234.5} locale="en-US" cue={false} />
      </LocaleProvider>
    );

    expect(container.textContent).toContain("1,234.5");
  });
});

/* The keys of a pack, such as `dialog.close`, sorted. */
const keysOf = (messages: Messages) =>
  Object.entries(messages)
    .flatMap(([group, words]: [string, object]) =>
      Object.keys(words).map((key) => `${group}.${key}`)
    )
    .toSorted();

describe("language packs", () => {
  const packs = {
    ar: arMessages,
    de: deMessages,
    es: esMessages,
    fr: frMessages,
    id: idMessages,
    ja: jaMessages,
    "pt-BR": ptBRMessages,
    "zh-CN": zhCNMessages,
  };

  it.each(Object.entries(packs))(
    "%s has every English key and no other",
    (_code, pack) => {
      expect(keysOf(pack)).toStrictEqual(keysOf(enMessages));
    }
  );

  it.each(Object.entries(packs))(
    "%s puts the count and the date into the new form words",
    (_code, pack) => {
      expect(pack.fieldCount.remaining(7)).toContain("7");
      expect(pack.fieldCount.over(3)).toContain("3");
      expect(pack.dateField.tooEarly("1 Jan 1900")).toContain("1 Jan 1900");
    }
  );

  it.each(Object.entries(packs))(
    "%s puts the numbers into its sentences",
    (_code, pack) => {
      expect(pack.hearts.value(3, 5)).toMatch(/3.*5|5.*3/u);
      expect(pack.pagination.status(2, 9)).toMatch(/2.*9|9.*2/u);
      expect(pack.dataTable.selected(4, 40)).toMatch(/4.*40|40.*4/u);
      expect(pack.xpBar.gained(10, 120, 200)).toContain("+10");
    }
  );
});

/*
 * A guard: words that people read or hear come from `Messages`, so each language can change them.
 * It fails when a component gains an English default for a label-like prop, an English
 * `aria-label` or `aria-roledescription`, or English text in a screen-reader-only span.
 */
describe("hardcoded words", () => {
  const folder = path.join(import.meta.dirname, "../src/components");

  const sources = readdirSync(folder)
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => ({
      file,
      source: readFileSync(path.join(folder, file), "utf-8"),
    }));

  const patterns = [
    // A default value for a label-like prop, such as `clearLabel = "Clear"`.
    /^\s+(?<prop>\w*(?:[Ll]abel|Message|placeholder|title|empty|children)|"aria-label": \w+)\s*=\s*["'`][A-Za-z]/gmu,
    // A fixed English name, such as `aria-label="Close"`.
    /aria-(?:label|roledescription)="[A-Za-z]/gu,
    // English text in a screen-reader-only element, such as `<span className="sr-only">Close</span>`.
    /className="sr-only[^"]*">[A-Za-z]/gu,
  ];

  /* Words that stay the same in every language, with the reason. */
  const allowed = new Set<string>();

  it("takes every word from the locale", () => {
    const found = sources.flatMap(({ file, source }) =>
      patterns.flatMap((pattern) =>
        [...source.matchAll(pattern)].map(
          (match) => `${file}: ${match[0].trim()}`
        )
      )
    );

    expect(found.filter((entry) => !allowed.has(entry))).toStrictEqual([]);
  });
});
