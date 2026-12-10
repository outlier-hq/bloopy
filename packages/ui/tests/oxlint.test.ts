import { readFileSync } from "node:fs";
import path from "node:path";

import { RuleTester } from "vite-plus/lint/plugins-dev";
import { describe, expect, it } from "vite-plus/test";

import plugin, {
  nestedCorners,
  recommended,
  shadcnLint,
} from "../oxlint/index.ts";
import { logicalSides } from "../oxlint/rules/logical-sides.ts";
import { noOnclickNavigation } from "../oxlint/rules/no-onclick-navigation.ts";
import { preferBloopyInput } from "../oxlint/rules/prefer-bloopy-input.ts";

// RuleTester runs its cases with the test functions of Vitest. It ignores what they return.
// oxlint-disable-next-line typescript/strict-void-return -- See above.
RuleTester.describe = describe;

// oxlint-disable-next-line typescript/strict-void-return -- See above.
RuleTester.it = it;

const tester = new RuleTester({
  languageOptions: { parserOptions: { lang: "tsx" } },
});

const design = readFileSync(
  path.join(import.meta.dirname, "../../../design/shape.md"),
  "utf-8"
);

describe("the bloopy lint plugin", () => {
  it("lets @shadcn/lint pass the nested corners that design/shape.md asks for", () => {
    const asked = design.match(/rounded-\[calc\(var\(--radius[^`]*\]/gu) ?? [];

    expect(asked.length).toBeGreaterThan(0);

    for (const corner of asked) {
      expect(nestedCorners).toContain(corner);
    }

    expect(
      shadcnLint.rules["shadcn/no-arbitrary-values"][1].allow
    ).toStrictEqual(["layout", ...nestedCorners]);
  });

  it("turns on every rule in the recommended config", () => {
    expect(Object.keys(recommended.rules).toSorted()).toStrictEqual(
      Object.keys(plugin.rules)
        .map((rule) => `bloopy/${rule}`)
        .toSorted()
    );
  });
});

tester.run("prefer-bloopy-input", preferBloopyInput, {
  valid: [
    '<input type="text" />',
    '<input type="email" name="email" />',
    "<input />",
    '<DatePicker label="Start" />',
  ],
  invalid: [
    { code: '<input type="date" />', errors: [{ messageId: "input" }] },
    { code: '<input type="time" />', errors: [{ messageId: "input" }] },
    { code: '<input type="color" />', errors: [{ messageId: "input" }] },
    { code: '<input type="file" />', errors: [{ messageId: "input" }] },
    { code: '<input type="number" />', errors: [{ messageId: "input" }] },
    {
      code: '<input type="password" />',
      errors: [{ message: /PasswordInput/u }],
    },
    {
      code: "<select><option>One</option></select>",
      errors: [{ messageId: "select" }],
    },
  ],
});

tester.run("no-onclick-navigation", noOnclickNavigation, {
  valid: [
    "<Button onClick={() => save()}>Save</Button>",
    "<Button onClick={handleClick}>Save</Button>",
    '<a href="/lessons" className={buttonStyles()}>Lessons</a>',
    // Only Bloopy buttons are checked.
    '<Card onClick={() => navigate("/lesson")} />',
    // Reading the location is fine.
    "<Button onClick={() => share(location.href)}>Share</Button>",
    // A handler written elsewhere is not followed.
    'const go = () => navigate("/lessons");\n<Button onClick={go}>Lessons</Button>',
  ],
  invalid: [
    {
      code: '<Button onClick={() => navigate("/lessons")}>Lessons</Button>',
      errors: [{ messageId: "navigation" }],
    },
    {
      code: '<Button onClick={() => router.push("/lessons")}>Lessons</Button>',
      errors: [{ messageId: "navigation" }],
    },
    {
      code: '<IconButton aria-label="Back" onClick={() => { history.replace("/"); }} />',
      errors: [{ messageId: "navigation" }],
    },
    {
      code: '<Button onClick={() => { window.location.href = "/shop"; }}>Shop</Button>',
      errors: [{ messageId: "navigation" }],
    },
    {
      code: '<Button onClick={() => setTimeout(() => navigate("/next"), 300)}>Next</Button>',
      errors: [{ messageId: "navigation" }],
    },
    {
      code: '<Button onClick={function () { location.assign("/shop"); }}>Shop</Button>',
      errors: [{ messageId: "navigation" }],
    },
  ],
});

tester.run("logical-sides", logicalSides, {
  valid: [
    '<div className="ps-4 me-2 start-0 text-start rounded-s-lg" />',
    // A variant for one direction is physical on purpose.
    '<div className="rtl:left-0 ltr:right-0 data-[side=left]:-left-2" />',
    '<div className="translate-x-2 inset-x-0" />',
  ],
  invalid: [
    {
      code: '<div className="pl-4" />',
      errors: [{ message: /Use `ps-4`/u }],
    },
    {
      code: '<div className="md:-left-2" />',
      errors: [{ message: /Use `md:-start-2`/u }],
    },
    {
      code: '<p className={cn("text-left", wide && "rounded-tr-lg")} />',
      errors: [
        { message: /Use `text-start`/u },
        { message: /Use `rounded-se-lg`/u },
      ],
    },
    {
      code: '<div className="border-r-2 mr-auto" />',
      errors: [{ message: /Use `border-e-2`/u }, { message: /Use `me-auto`/u }],
    },
  ],
});
