import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vite-plus/test";

import {
  BloopyProvider,
  ScrollArea,
  Spinner,
  idMessages,
  useDirection,
  useFeedback,
  useLocale,
} from "../src/index.ts";

/* Shows what the providers around it set. */
const Settings = () => {
  const direction = useDirection();
  const { sound, haptics } = useFeedback();
  const { locale } = useLocale();

  return (
    <p>{`${direction} ${locale ?? "browser"} ${String(sound)} ${String(haptics)}`}</p>
  );
};

describe(BloopyProvider, () => {
  afterEach(cleanup);

  it("sets the direction, the language, and the feedback", () => {
    render(
      <BloopyProvider
        direction="rtl"
        locale="id"
        messages={idMessages}
        sound
        haptics={false}
      >
        <Settings />
        <Spinner />
      </BloopyProvider>
    );

    expect(screen.getByText("rtl id true false")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe(
      idMessages.spinner.label
    );
  });

  it("changes only what an inner provider sets", () => {
    render(
      <BloopyProvider direction="rtl" locale="id" sound>
        <BloopyProvider messages={{ spinner: { label: "Sebentar" } }}>
          <Settings />
          <Spinner />
        </BloopyProvider>
      </BloopyProvider>
    );

    expect(screen.getByText("rtl id true false")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Sebentar");
  });

  it("speaks English and stays silent without props", () => {
    render(
      <BloopyProvider>
        <Settings />
      </BloopyProvider>
    );

    expect(screen.getByText("ltr browser false false")).toBeTruthy();
  });

  it("puts the nonce on the inline styles of Base UI parts", () => {
    // React keeps one copy of these styles for each document, so use a new one. Another test may
    // have put a copy without the nonce in the shared document.
    const page = document.implementation.createHTMLDocument();

    render(
      <BloopyProvider nonce="n0nce">
        <ScrollArea className="h-40">
          <p>Unit 1</p>
        </ScrollArea>
      </BloopyProvider>,
      { container: page.body }
    );

    const styles = [...page.querySelectorAll("style")];

    expect(styles.length).toBeGreaterThan(0);
    expect(styles.every((style) => style.nonce === "n0nce")).toBeTruthy();
  });
});
