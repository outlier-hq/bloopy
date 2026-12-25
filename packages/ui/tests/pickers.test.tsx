import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  ColorPicker,
  ColorSwatch,
  Field,
  FieldLabel,
  FileUpload,
  FileUploadDropzone,
  FileUploadError,
  FileUploadList,
  FileUploadTrigger,
  Poll,
  PollOption,
  PollQuestion,
  PollTotal,
  formatFileSize,
  normalizeHex,
} from "../src/index.ts";
import type { FileUploadProps, FileUploadRejection } from "../src/index.ts";

const file = (name: string, size: number, type: string) =>
  new File([new Uint8Array(size)], name, { lastModified: 1, type });

const fileInput = () => {
  const input = document.querySelector('input[type="file"]');

  if (!(input instanceof HTMLInputElement)) {
    throw new TypeError("No file input");
  }

  return input;
};

/* userEvent checks `accept` itself. The upload must see every file to say why it rejects one. */
const user = () => userEvent.setup({ applyAccept: false });

const Upload = (props: FileUploadProps) => (
  <Field>
    <FieldLabel nativeLabel={false} render={<div />}>
      Profile photo
    </FieldLabel>
    <FileUpload {...props}>
      <FileUploadDropzone data-testid="zone">
        <FileUploadTrigger>Choose a photo</FileUploadTrigger>
      </FileUploadDropzone>
      <FileUploadError />
      <FileUploadList />
    </FileUpload>
  </Field>
);

describe("file upload", () => {
  afterEach(() => {
    cleanup();
  });

  it("opens the hidden file input from a button named by the field label", async () => {
    render(<Upload accept="image/*" />);

    const trigger = screen.getByRole("button", {
      name: "Profile photo Choose a photo",
    });

    const click = vi.spyOn(fileInput(), "click");

    await userEvent.click(trigger);

    expect(click).toHaveBeenCalledOnce();
    expect(fileInput().hidden).toBeTruthy();
    expect(fileInput().accept).toBe("image/*");
  });

  it("adds a picked file and lists it with its size and a remove button", async () => {
    const onValueChange = vi.fn<(files: File[]) => void>();

    render(<Upload onValueChange={onValueChange} />);
    await user().upload(fileInput(), file("bloop.png", 2400, "image/png"));

    expect(onValueChange.mock.calls[0]?.[0].map((f) => f.name)).toStrictEqual([
      "bloop.png",
    ]);

    const item = screen.getByRole("listitem");

    expect(within(item).getByText("bloop.png")).toBeTruthy();
    expect(within(item).getByText(formatFileSize(2400))).toBeTruthy();
    expect(
      within(item).getByRole("button", { name: "Remove bloop.png" })
    ).toBeTruthy();
    expect(screen.getByText("Added bloop.png.")).toBeTruthy();
  });

  it("replaces the file without `multiple`, and adds to the files with it", async () => {
    render(<Upload />);

    await user().upload(fileInput(), file("one.png", 10, "image/png"));
    await user().upload(fileInput(), file("two.png", 10, "image/png"));

    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("two.png")).toBeTruthy();

    cleanup();
    render(<Upload multiple />);
    await user().upload(fileInput(), file("one.png", 10, "image/png"));
    await user().upload(fileInput(), [
      file("two.png", 10, "image/png"),
      // The same file again adds nothing.
      file("one.png", 10, "image/png"),
    ]);

    expect(
      screen.getAllByRole("listitem").map((item) => item.textContent)
    ).toStrictEqual([
      expect.stringContaining("one.png"),
      expect.stringContaining("two.png"),
    ]);
  });

  it("adds a file once when one pick holds it twice, and keeps files that only share a name", async () => {
    render(<Upload multiple />);

    await user().upload(fileInput(), [
      file("one.png", 10, "image/png"),
      file("one.png", 10, "image/png"),
      file("one.png", 20, "image/png"),
    ]);

    expect(
      screen.getAllByRole("listitem").map((item) => item.textContent)
    ).toStrictEqual([
      expect.stringContaining(formatFileSize(10)),
      expect.stringContaining(formatFileSize(20)),
    ]);
  });

  it("rejects a file of the wrong type and says why through the field", async () => {
    const onFileReject = vi.fn<(rejections: FileUploadRejection[]) => void>();

    render(
      <Upload multiple accept="image/*,.pdf" onFileReject={onFileReject} />
    );
    await user().upload(fileInput(), [
      file("notes.docx", 10, "application/msword"),
      file("notes.pdf", 10, "application/pdf"),
    ]);

    expect(
      onFileReject.mock.calls[0]?.[0].map(({ file: { name }, reason }) => ({
        name,
        reason,
      }))
    ).toStrictEqual([{ name: "notes.docx", reason: "type" }]);
    expect(screen.getByText("notes.pdf")).toBeTruthy();

    const message = "notes.docx is not a type of file you can add here.";

    const error = screen
      .getAllByText(message)
      .find((node) => node.id.startsWith("base-ui"));

    expect(error).toBeDefined();
    expect(
      screen
        .getByRole("button", { name: "Profile photo Choose a photo" })
        .getAttribute("aria-describedby")
    ).toContain(error?.id);
    expect(screen.getByTestId("zone").dataset.invalid).toBe("");
  });

  it("rejects a file that is too big, and files over the count", async () => {
    render(<Upload multiple maxFiles={2} maxSize={1000} />);

    await user().upload(fileInput(), file("big.mov", 5000, "video/mp4"));

    expect(
      screen.getAllByText(
        `big.mov is too big. Pick a file up to ${formatFileSize(1000)}.`
      ).length
    ).toBeGreaterThan(0);

    await user().upload(fileInput(), [
      file("a.png", 10, "image/png"),
      file("b.png", 10, "image/png"),
      file("c.png", 10, "image/png"),
    ]);

    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(
      screen.getAllByText("You can add up to 2 files.").length
    ).toBeGreaterThan(0);
  });

  it("removes a file and moves focus to the next remove button, then the trigger", async () => {
    render(<Upload multiple />);
    await user().upload(fileInput(), [
      file("a.png", 10, "image/png"),
      file("b.png", 10, "image/png"),
    ]);

    await userEvent.click(screen.getByRole("button", { name: "Remove a.png" }));

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Remove b.png" })
    );

    await userEvent.click(screen.getByRole("button", { name: "Remove b.png" }));

    expect(screen.queryByRole("list")).toBeNull();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Profile photo Choose a photo" })
    );
    expect(screen.getByText("Removed b.png.")).toBeTruthy();
  });

  it("adds files dropped on the zone", () => {
    const onValueChange = vi.fn<(files: File[]) => void>();

    render(<Upload multiple onValueChange={onValueChange} />);

    const zone = screen.getByTestId("zone");

    const dataTransfer = {
      dropEffect: "none",
      files: [file("drop.png", 10, "image/png")],
      types: ["Files"],
    };

    fireEvent.dragEnter(zone, { dataTransfer });

    expect(zone.dataset.dragging).toBe("");

    fireEvent.drop(zone, { dataTransfer });

    expect(zone.dataset.dragging).toBeUndefined();
    expect(onValueChange.mock.calls[0]?.[0].map((f) => f.name)).toStrictEqual([
      "drop.png",
    ]);
  });

  it("does nothing while disabled", () => {
    const onValueChange = vi.fn<(files: File[]) => void>();

    render(<Upload disabled onValueChange={onValueChange} />);

    expect(
      screen.getByRole("button", { name: "Profile photo Choose a photo" })
    ).toHaveProperty("disabled", true);

    fireEvent.drop(screen.getByTestId("zone"), {
      dataTransfer: {
        files: [file("drop.png", 10, "image/png")],
        types: ["Files"],
      },
    });

    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("formats file sizes in thousands", () => {
    expect(formatFileSize(512, "en")).toBe("512 bytes");
    expect(formatFileSize(2400, "en")).toBe("2 kB");
    expect(formatFileSize(2_450_000, "en")).toBe("2.5 MB");
  });
});

describe("color picker", () => {
  afterEach(() => {
    cleanup();
  });

  it("normalizes hex codes", () => {
    expect(normalizeHex("#ABC")).toBe("#aabbcc");
    expect(normalizeHex("ff8800")).toBe("#ff8800");
    expect(normalizeHex("#ff88")).toBeNull();
    expect(normalizeHex("red")).toBeNull();
  });

  it("shows the palette as round radios named by color", () => {
    render(<ColorPicker aria-label="Team color" />);

    expect(screen.getByRole("group", { name: "Team color" })).toBeTruthy();

    const group = screen.getByRole("radiogroup", { name: "Colors" });

    expect(
      within(group)
        .getAllByRole("radio")
        .map((radio) => radio.getAttribute("aria-label"))
    ).toStrictEqual([
      "Grape",
      "Bubblegum",
      "Tangerine",
      "Lemon",
      "Mint",
      "Sky",
    ]);
  });

  it("gives the hex code of the swatch people pick", async () => {
    const onValueChange = vi.fn<(value: string) => void>();

    render(
      <ColorPicker aria-label="Team color" onValueChange={onValueChange} />
    );
    await userEvent.click(screen.getByRole("radio", { name: "Grape" }));

    expect(onValueChange).toHaveBeenCalledWith("#815ae4");
    expect(
      screen.getByRole("radio", { name: "Grape" }).getAttribute("aria-checked")
    ).toBe("true");
  });

  it("checks the swatch that matches the value, and takes custom swatches", () => {
    render(
      <ColorPicker
        aria-label="Team color"
        value="#FF0000"
        swatches={[
          { color: "#00ff00", label: "Green" },
          { color: "#ff0000", label: "Red" },
        ]}
      />
    );

    expect(
      screen.getByRole("radio", { name: "Red" }).getAttribute("aria-checked")
    ).toBe("true");
    expect(
      screen.getByRole("radio", { name: "Green" }).getAttribute("aria-checked")
    ).toBe("false");
  });

  it("mixes a color with the sliders and the keyboard", () => {
    const onValueChange = vi.fn<(value: string) => void>();

    render(
      <ColorPicker
        aria-label="Team color"
        custom
        defaultValue="#ff0000"
        onValueChange={onValueChange}
      />
    );

    const hue = screen.getByRole("slider", { name: "Hue" });

    expect(hue.getAttribute("aria-valuetext")).toBe("0 degrees");
    expect(
      screen
        .getByRole("slider", { name: "Lightness" })
        .getAttribute("aria-valuetext")
    ).toBe("50%");

    fireEvent.keyDown(hue, { key: "ArrowRight" });

    expect(onValueChange).toHaveBeenLastCalledWith("#ff0400");

    fireEvent.keyDown(screen.getByRole("slider", { name: "Lightness" }), {
      key: "Home",
    });

    expect(onValueChange).toHaveBeenLastCalledWith("#000000");
  });

  it("applies a hex code typed in the field", async () => {
    const onValueChange = vi.fn<(value: string) => void>();

    render(
      <ColorPicker
        aria-label="Team color"
        custom
        defaultValue="#815ae4"
        onValueChange={onValueChange}
      />
    );

    const field = screen.getByRole("textbox", { name: "Hex code" });

    await userEvent.clear(field);
    await userEvent.type(field, "#12AB34");

    expect(onValueChange).toHaveBeenLastCalledWith("#12ab34");

    await userEvent.clear(field);
    await userEvent.type(field, "0f0{Enter}");

    expect(onValueChange).toHaveBeenLastCalledWith("#00ff00");
    expect(field).toHaveProperty("value", "#00ff00");

    await userEvent.clear(field);
    await userEvent.type(field, "nope");
    await userEvent.tab();

    expect(field).toHaveProperty("value", "#00ff00");
  });

  it("submits the hex code with a form", async () => {
    render(
      <form data-testid="form">
        <ColorPicker aria-label="Team color" name="color" />
      </form>
    );

    await userEvent.click(screen.getByRole("radio", { name: "Mint" }));

    const form = screen.getByTestId("form");

    expect(
      form instanceof HTMLFormElement && new FormData(form).get("color")
    ).toBe("#60e0a8");
  });

  it("shows a swatch as an image only when it has a label", () => {
    render(
      <>
        <ColorSwatch color="grape" label="Grape" />
        <ColorSwatch color="#ff8800" data-testid="plain" />
      </>
    );

    expect(screen.getByRole("img", { name: "Grape" })).toBeTruthy();
    expect(screen.getByTestId("plain").getAttribute("aria-hidden")).toBe(
      "true"
    );
  });
});

const ControlledPoll = ({
  onValueChange,
}: {
  onValueChange?: (value: string) => void;
}) => {
  const [results, setResults] = useState<Record<string, number>>({
    cats: 1,
    dogs: 1,
    owls: 1,
  });

  return (
    <Poll
      results={results}
      onValueChange={(choice) => {
        setResults({ ...results, [choice]: (results[choice] ?? 0) + 1 });
        onValueChange?.(choice);
      }}
    >
      <PollQuestion>Best mascot?</PollQuestion>
      <PollOption value="cats">Cats</PollOption>
      <PollOption value="dogs">Dogs</PollOption>
      <PollOption value="owls">Owls</PollOption>
      <PollTotal />
    </Poll>
  );
};

describe("poll", () => {
  afterEach(() => {
    cleanup();
  });

  it("shows the options as buttons in a group named by the question", () => {
    render(<ControlledPoll />);

    const group = screen.getByRole("group", { name: "Best mascot?" });

    expect(
      within(group)
        .getAllByRole("button")
        .map((button) => button.textContent)
    ).toStrictEqual(["Cats", "Dogs", "Owls"]);
    expect(screen.getByText("3 votes")).toBeTruthy();
  });

  it("votes with one press, then shows the results and reads them once", async () => {
    const onValueChange = vi.fn<(value: string) => void>();

    render(<ControlledPoll onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Owls" }));

    expect(onValueChange).toHaveBeenCalledWith("owls");
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("4 votes")).toBeTruthy();

    await waitFor(() => {
      expect(screen.getByRole("status").textContent).toBe(
        "Cats, 25%, 1 vote. Dogs, 25%, 1 vote. Owls, 50%, 2 votes, Your vote"
      );
    });

    expect(document.activeElement).toBe(
      screen.getByRole("group", { name: "Best mascot?" })
    );
  });

  it("gives whole percentages that add up to 100", () => {
    render(
      <Poll results={{ a: 1, b: 1, c: 1 }} revealed aria-label="Thirds">
        <PollOption value="a">A</PollOption>
        <PollOption value="b">B</PollOption>
        <PollOption value="c">C</PollOption>
      </Poll>
    );

    expect(
      [...document.querySelectorAll("[data-poll-summary]")].map(
        (row) => row.textContent
      )
    ).toStrictEqual(["A, 34%, 1 vote", "B, 33%, 1 vote", "C, 33%, 1 vote"]);
  });

  it("opens on the results for a vote cast before, and marks it", () => {
    render(
      <Poll results={{ no: 0, yes: 3 }} value="yes" aria-label="Again?">
        <PollOption value="yes">Yes</PollOption>
        <PollOption value="no">No</PollOption>
      </Poll>
    );

    expect(screen.queryByRole("button")).toBeNull();
    expect(
      [...document.querySelectorAll("[data-voted]")].map((row) =>
        row.textContent?.startsWith("Yes")
      )
    ).toStrictEqual([true]);
    expect(screen.getByRole("status").textContent).toBe("");
  });

  it("does not vote while disabled", async () => {
    const onValueChange = vi.fn<(value: string) => void>();

    render(
      <Poll
        results={{ a: 0 }}
        disabled
        onValueChange={onValueChange}
        aria-label="Closed"
      >
        <PollOption value="a">A</PollOption>
      </Poll>
    );

    await userEvent.click(screen.getByRole("button", { name: "A" }));

    expect(onValueChange).not.toHaveBeenCalled();
  });
});
