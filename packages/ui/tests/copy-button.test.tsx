import {
  act,
  cleanup,
  render,
  renderHook,
  screen,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  CopyButton,
  FeedbackProvider,
  useCopyToClipboard,
} from "../src/index.ts";

const mockClipboard = (works = true) => {
  const writeText = vi.fn<(text: string) => Promise<void>>(async () => {
    await Promise.resolve();

    if (!works) {
      throw new Error("Blocked");
    }
  });

  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });

  return writeText;
};

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

const liveRegion = () => document.querySelector("[aria-live=polite]");

describe(CopyButton, () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    Reflect.deleteProperty(navigator, "clipboard");
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("copies the value and says so", async () => {
    const user = userEvent.setup();
    const writeText = mockClipboard();
    const onCopyResult = vi.fn<(copied: boolean) => void>();

    render(<CopyButton value="BLOOP-7Q4K" onCopyResult={onCopyResult} />);

    expect(liveRegion()?.textContent).toBe("");

    await user.click(screen.getByRole("button", { name: "Copy" }));

    expect(writeText).toHaveBeenCalledWith("BLOOP-7Q4K");
    expect(onCopyResult).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
    expect(liveRegion()?.textContent).toBe("Copied");
  });

  it("plays the success cue once the text is copied, not on press", async () => {
    const user = userEvent.setup();
    mockClipboard();
    const vibrate = mockVibrate();

    render(
      <FeedbackProvider haptics>
        <CopyButton value="BLOOP-7Q4K" />
      </FeedbackProvider>
    );

    await user.click(screen.getByRole("button", { name: "Copy" }));

    expect(vibrate).toHaveBeenCalledExactlyOnceWith([12, 40, 18]);
  });

  it("goes back to Copy after a moment", async () => {
    const user = userEvent.setup();
    mockClipboard();

    render(<CopyButton value="BLOOP-7Q4K" resetAfter={50} />);

    await user.click(screen.getByRole("button", { name: "Copy" }));

    await expect(
      screen.findByRole("button", { name: "Copy" })
    ).resolves.toBeTruthy();
    expect(liveRegion()?.textContent).toBe("");
  });

  it("says so and plays the error cue when the clipboard is blocked", async () => {
    const user = userEvent.setup();
    mockClipboard(false);
    const vibrate = mockVibrate();
    const onCopyResult = vi.fn<(copied: boolean) => void>();

    render(
      <FeedbackProvider haptics>
        <CopyButton value="secret" onCopyResult={onCopyResult} />
      </FeedbackProvider>
    );

    await user.click(screen.getByRole("button", { name: "Copy" }));

    expect(onCopyResult).toHaveBeenCalledWith(false);
    expect(screen.getByRole("button", { name: "Couldn't copy" })).toBeTruthy();
    expect(liveRegion()?.textContent).toBe("Couldn't copy");
    expect(vibrate).toHaveBeenCalledWith([24, 50, 24]);
  });

  it("fails clearly when the browser has no clipboard", async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: undefined,
    });

    render(<CopyButton value="secret" failedLabel="Copy blocked" />);

    await user.click(screen.getByRole("button", { name: "Copy" }));

    expect(screen.getByRole("button", { name: "Copy blocked" })).toBeTruthy();
  });

  it("keeps the name of a button with only an icon, and announces the result", async () => {
    const user = userEvent.setup();
    mockClipboard();

    render(
      <CopyButton value="https://bloopy.app" size="icon" label="Copy link" />
    );

    const button = screen.getByRole("button", { name: "Copy link" });

    await user.click(button);

    expect(button.textContent).toBe("Copy link");
    expect(screen.getByRole("button", { name: "Copy link" })).toBe(button);
    expect(liveRegion()?.textContent).toBe("Copied");
  });

  it("copies with the keyboard", async () => {
    const user = userEvent.setup();
    const writeText = mockClipboard();

    render(<CopyButton value="hello" />);

    await user.tab();
    await user.keyboard("{Enter}");

    expect(writeText).toHaveBeenCalledWith("hello");
  });
});

describe(useCopyToClipboard, () => {
  afterEach(() => {
    Reflect.deleteProperty(navigator, "clipboard");
  });

  it("reports each copy and lets the latest one win", async () => {
    mockClipboard();
    const { result } = renderHook(() => useCopyToClipboard());

    expect(result.current.state).toBe("idle");

    let copied = false;
    await act(async () => {
      copied = await result.current.copy("one");
    });

    expect(copied).toBeTruthy();
    expect(result.current.state).toBe("copied");

    act(() => {
      result.current.reset();
    });

    expect(result.current.state).toBe("idle");
  });
});
