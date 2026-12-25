import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLanguage,
  CodeBlockTitle,
  DirectionProvider,
  FeedbackProvider,
} from "../src/index.ts";
import type { CodeLanguage } from "../src/index.ts";

const python = `def greet(name):
    # Say hi
    return "Hi " + name
`;

const mockClipboard = () => {
  const writeText = vi.fn<(text: string) => Promise<void>>(async () => {
    // The copy succeeds.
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

const Example = ({
  code = python,
  language = "python",
  lineNumbers,
  highlightLines,
  value,
}: {
  code?: string;
  language?: CodeLanguage;
  lineNumbers?: boolean;
  highlightLines?: number[];
  value?: string;
}) => (
  <CodeBlock code={code} language={language}>
    <CodeBlockHeader>
      <CodeBlockTitle>greet.py</CodeBlockTitle>
      <CodeBlockLanguage />
      <CodeBlockCopyButton value={value} />
    </CodeBlockHeader>
    <CodeBlockContent
      lineNumbers={lineNumbers}
      highlightLines={highlightLines}
    />
  </CodeBlock>
);

const codeElement = () => {
  const code = document.querySelector("pre code");

  if (code === null) {
    throw new Error("The code block has no code.");
  }

  return code;
};

describe("code block", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "clipboard");
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("shows the title, the language, and the plain code at once", () => {
    render(<Example />);

    expect(screen.getByText("greet.py")).toBeTruthy();
    expect(screen.getByText("Python")).toBeTruthy();
    // The newline at the end is dropped.
    expect(codeElement().textContent).toBe(python.trimEnd());
    expect(
      document.querySelectorAll("[data-slot=code-block-line]")
    ).toHaveLength(3);
  });

  it("colors the code with Bloopy inks once the grammar loads", async () => {
    render(<Example />);

    const keyword = await screen.findByText("def", undefined, {
      timeout: 5000,
    });

    expect(keyword.className).toContain("text-bubblegum-ink");
    expect(screen.getByText("# Say hi").className).toContain("italic");
    expect(screen.getByText('"Hi "').className).toContain("text-mint-ink");
    // Highlighting changes colors only. The text and the lines stay the same.
    expect(codeElement().textContent).toBe(python.trimEnd());
  });

  it("colors code that grows piece by piece as it colors whole code", async () => {
    const whole = `def greet():
    """Say hi.

    def is only a word here.
    """
    return "Hi"`;

    const { rerender } = render(<Example code="def" />);
    await screen.findByText("def", { selector: ".text-bubblegum-ink" });

    for (let end = 4; end <= whole.length; end += 3) {
      rerender(<Example code={whole.slice(0, end)} />);

      expect(codeElement().textContent).toBe(
        whole.slice(0, end).replace(/\n+$/u, "")
      );
    }

    rerender(<Example code={whole} />);

    // The text between the quotes stays a comment, though it started many pieces ago.
    expect(screen.getByText("def is only a word here.").className).toContain(
      "italic"
    );
    expect(screen.getByText("return").className).toContain(
      "text-bubblegum-ink"
    );
    expect(codeElement().textContent).toBe(whole);
  });

  it("colors code again when a line in the middle changes", async () => {
    const { rerender } = render(<Example code={"a = 1\nb = 2\nc = 3"} />);
    await screen.findAllByText("=", { selector: ".text-bubblegum-ink" });

    rerender(<Example code={'a = 1\nb = """\nc = 3'} />);

    expect(codeElement().textContent).toBe('a = 1\nb = """\nc = 3');
    expect(screen.getByText("c = 3").className).toContain("text-mint-ink");
  });

  it("keeps text and unknown languages plain", () => {
    // SAFETY: apps without TypeScript can pass any name, and this checks what they get.
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    const ruby = "ruby" as CodeLanguage;

    render(
      <>
        <Example code="SELECT 1" language="text" />
        <Example code="puts 'hi'" language={ruby} />
      </>
    );

    expect(screen.getAllByText("Text")).toHaveLength(2);
    expect(screen.getByText("SELECT 1").className).toBe("");
    expect(screen.getByText("puts 'hi'").className).toBe("");
  });

  it("copies the code, says so, and plays a cue", async () => {
    const user = userEvent.setup();
    const writeText = mockClipboard();
    const vibrate = mockVibrate();

    render(
      <FeedbackProvider haptics>
        <Example />
      </FeedbackProvider>
    );

    await user.click(screen.getByRole("button", { name: "Copy" }));

    expect(writeText).toHaveBeenCalledWith(python.trimEnd());
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
    expect(document.querySelector("[aria-live=polite]")?.textContent).toBe(
      "Copied"
    );
    expect(vibrate).toHaveBeenCalledOnce();
  });

  it("copies its own value when it has one", async () => {
    const user = userEvent.setup();
    const writeText = mockClipboard();

    render(<Example value="pip install greet" />);

    await user.click(screen.getByRole("button", { name: "Copy" }));

    expect(writeText).toHaveBeenCalledWith("pip install greet");
  });

  it("says so when the clipboard is blocked, and stays ready to copy", async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: vi
          .fn<(text: string) => Promise<void>>()
          .mockRejectedValue(new Error("Blocked")),
      },
    });

    render(<Example />);

    await user.click(screen.getByRole("button", { name: "Copy" }));

    expect(screen.getByRole("button", { name: "Couldn't copy" })).toBeTruthy();
    expect(document.querySelector("[aria-live=polite]")?.textContent).toBe(
      "Couldn't copy"
    );
  });

  it("numbers the lines for the eye only, and marks highlighted lines", () => {
    render(<Example lineNumbers highlightLines={[2]} />);

    const lines = document.querySelectorAll<HTMLElement>(
      "[data-slot=code-block-line]"
    );

    expect(
      [...lines].map((line) => line.querySelector("[aria-hidden]")?.textContent)
    ).toStrictEqual(["1", "2", "3"]);
    expect(
      [...lines].map((line) => Object.hasOwn(line.dataset, "highlighted"))
    ).toStrictEqual([false, true, false]);
  });

  it("reads the code left to right on a right-to-left page", async () => {
    render(
      <div dir="rtl">
        <DirectionProvider direction="rtl">
          <Example />
        </DirectionProvider>
      </div>
    );

    expect(
      document
        .querySelector("[data-slot=code-block-content]")
        ?.closest("[dir]")
        ?.getAttribute("dir")
    ).toBe("ltr");

    await waitFor(() => {
      expect(
        screen.getByText("greet.py").closest("[dir]")?.getAttribute("dir")
      ).toBe("rtl");
    });
  });

  it("needs a CodeBlock around its parts", () => {
    vi.spyOn(console, "error").mockImplementation(() => {
      // React logs the error that the test expects.
    });

    expect(() => render(<CodeBlockContent />)).toThrow(
      "CodeBlockContent must be inside a CodeBlock."
    );

    vi.restoreAllMocks();
  });
});
