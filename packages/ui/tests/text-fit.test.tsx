import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vite-plus/test";

import {
  BreadcrumbPage,
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  FileUpload,
  FileUploadList,
  FileUploadTrigger,
  ListItemTitle,
  TopAppBarTitle,
  TreeView,
  TreeViewLink,
  WheelPicker,
  WheelPickerItem,
} from "../src/index.ts";

/* jsdom does no layout, so each test says how wide the text is and how wide its box is. */
const setWidths = (element: Element, text: number, box: number) => {
  Object.defineProperty(element, "scrollWidth", {
    configurable: true,
    value: text,
  });
  Object.defineProperty(element, "clientWidth", {
    configurable: true,
    value: box,
  });
};

describe("text that ends with an ellipsis", () => {
  afterEach(cleanup);

  it.each([
    [
      "a list row's title",
      <ListItemTitle key="list">
        Unit 4 · Ordering food at a café
      </ListItemTitle>,
    ],
    [
      "a top app bar's title",
      <TopAppBarTitle key="bar">
        Unit 4 · Ordering food at a café
      </TopAppBarTitle>,
    ],
    [
      "the current breadcrumb",
      <BreadcrumbPage key="crumb">
        Unit 4 · Ordering food at a café
      </BreadcrumbPage>,
    ],
  ])("shows %s in full on hover, only while it is cut off", (_name, node) => {
    render(node);

    const text = screen.getByText("Unit 4 · Ordering food at a café");

    fireEvent.pointerEnter(text);

    expect(text.hasAttribute("title")).toBeFalsy();

    setWidths(text, 400, 200);
    fireEvent.pointerEnter(text);

    expect(text.title).toBe("Unit 4 · Ordering food at a café");

    setWidths(text, 200, 200);
    fireEvent.pointerEnter(text);

    expect(text.hasAttribute("title")).toBeFalsy();
  });

  it("keeps a title that the app passes", () => {
    render(
      <ListItemTitle title="Ordering food">
        Unit 4 · Ordering food
      </ListItemTitle>
    );

    const text = screen.getByText("Unit 4 · Ordering food");

    setWidths(text, 400, 200);
    fireEvent.pointerEnter(text);

    expect(text.title).toBe("Ordering food");
  });

  it("cuts a file name off before its extension", async () => {
    render(
      <FileUpload multiple>
        <FileUploadTrigger>Add files</FileUploadTrigger>
        <FileUploadList />
      </FileUpload>
    );

    const input = document.querySelector('input[type="file"]');

    if (!(input instanceof HTMLInputElement)) {
      throw new TypeError("No file input");
    }

    await userEvent.setup({ applyAccept: false }).upload(input, [
      new File(["x"], "my holiday photo from the beach.jpeg", {
        type: "image/jpeg",
      }),
      new File(["x"], ".gitignore", { type: "text/plain" }),
    ]);

    const photo = screen.getByText(
      "my holiday photo from the beach.jpeg"
    ).parentElement;

    expect(photo?.title).toBe("my holiday photo from the beach.jpeg");
    expect(
      Array.from(
        photo?.querySelectorAll("[aria-hidden='true']") ?? [],
        (part) => part.textContent
      )
    ).toStrictEqual(["my holiday photo from the beach", ".jpeg"]);
    // A name with no extension stays one piece of text.
    expect(screen.getByText(".gitignore").className).toMatch(/\btruncate\b/u);
  });
});

/*
 * Files whose truncated text needs no hover handler: a file name has a fixed `title`, a native
 * select shows its options, and the words in a slide to confirm sit where no pointer reaches.
 */
const ownWayToReadTheRest = new Set([
  "file-upload.tsx",
  "native-select.tsx",
  "slide-to-confirm.tsx",
]);

describe("every truncated text", () => {
  it("has a way to read the rest", () => {
    const folder = path.join(import.meta.dirname, "../src/components");

    const missing = readdirSync(folder).filter((file) => {
      const source = readFileSync(path.join(folder, file), "utf-8");

      return (
        /\btruncate\b/u.test(source) &&
        !source.includes("onPointerEnter: showCutOffText") &&
        !source.includes("onPointerEnter={showCutOffText}") &&
        !ownWayToReadTheRest.has(file)
      );
    });

    expect(missing).toStrictEqual([]);
  });

  it("shows a code block's file name in full on hover", () => {
    render(
      <CodeBlock code="const a = 1;">
        <CodeBlockHeader>
          <CodeBlockTitle>
            src/components/a-very-long-file-name.tsx
          </CodeBlockTitle>
        </CodeBlockHeader>
      </CodeBlock>
    );

    const title = screen.getByText("src/components/a-very-long-file-name.tsx");

    setWidths(title, 400, 200);
    fireEvent.pointerEnter(title);

    expect(title.title).toBe("src/components/a-very-long-file-name.tsx");
  });
});

describe("labels that change weight", () => {
  afterEach(cleanup);

  // A bolder label is wider and could wrap to a second line.
  it("keeps the weight of the active tree leaf", () => {
    render(
      <TreeView>
        <TreeViewLink href="#cafe" active>
          At the café
        </TreeViewLink>
      </TreeView>
    );

    expect(
      screen.getByRole("link", { name: "At the café" }).className
    ).not.toMatch(/font-extrabold/u);
  });

  // The hidden `::after` copy reads `data-label` at the centered row's weight.
  it("holds the width of the bold, centered wheel row", () => {
    render(
      <WheelPicker aria-label="Fruit" defaultValue="kiwi">
        <WheelPickerItem value="kiwi">Kiwi</WheelPickerItem>
        <WheelPickerItem value="mango">{7}</WheelPickerItem>
      </WheelPicker>
    );

    const [kiwi, seven] = screen.getAllByRole("radio");

    expect(kiwi?.dataset.label).toBe("Kiwi");
    expect(seven?.dataset.label).toBe("7");
    expect(kiwi?.className).toMatch(/after:content-\[attr\(data-label\)\]/u);
    expect(kiwi?.className).toMatch(/after:font-semibold/u);
  });
});
