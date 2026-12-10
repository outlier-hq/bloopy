import { RuleTester } from "vite-plus/lint/plugins-dev";
import { describe, expect, it } from "vite-plus/test";

import plugin, { recommended } from "../oxlint/index.ts";
import { logicalSides } from "../oxlint/rules/logical-sides.ts";
import { noOnclickNavigation } from "../oxlint/rules/no-onclick-navigation.ts";
import { noRawStyle } from "../oxlint/rules/no-raw-style.ts";
import { preferBloopyInput } from "../oxlint/rules/prefer-bloopy-input.ts";

// RuleTester runs its cases with the test functions of Vitest. It ignores what they return.
// oxlint-disable-next-line typescript/strict-void-return -- See above.
RuleTester.describe = describe;

// oxlint-disable-next-line typescript/strict-void-return -- See above.
RuleTester.it = it;

const tester = new RuleTester({
  languageOptions: { parserOptions: { lang: "tsx" } },
});

describe("the bloopy lint plugin", () => {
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

tester.run("no-raw-style", noRawStyle, {
  valid: [
    // Layout and theme tokens are fine.
    'import { Button } from "@/components/ui/button";\n<Button className="w-full mt-4 bg-primary rounded-xl" />',
    'import { Card } from "@/components/ui/card";\n<Card className="rounded-[calc(var(--radius-lg)+1.25rem)] bg-grape-soft" />',
    // Only Bloopy parts are checked.
    'import { Thing } from "./thing";\n<Thing className="bg-[#58cc02] shadow-lg rounded-none" />',
    '<div className="bg-red-500 shadow-lg" />',
    // A part imported from another place, with the source set in the options.
    {
      code: 'import { Button } from "@/components/ui/button";\n<Button className="shadow-none" />',
      options: [{ sources: ["../components/"] }],
    },
  ],
  invalid: [
    {
      code: 'import { Button } from "@/components/ui/button";\n<Button className="bg-[#58cc02]" />',
      errors: [{ messageId: "color" }],
    },
    {
      code: 'import { Badge } from "@/components/ui/badge";\n<Badge className={cn("text-white", active && "bg-red-500/50")} />',
      errors: [{ messageId: "color" }, { messageId: "color" }],
    },
    {
      code: 'import { Card } from "@bloopy/ui";\n<Card className="hover:rounded-none rounded-[12px]" />',
      errors: [{ messageId: "radius" }, { messageId: "radius" }],
    },
    {
      code: `import { Button } from "@/components/ui/button";\n<Button className={\`shadow-none \${size}\`} />`,
      errors: [{ messageId: "shadow" }],
    },
    {
      code: 'import * as Ui from "@bloopy/ui";\n<Ui.Card className="shadow-xl" />',
      errors: [{ messageId: "shadow" }],
    },
    {
      code: 'import { Button } from "../components/button.tsx";\n<Button className="bg-[oklch(0.7_0.2_140)]" />',
      options: [{ sources: ["../components/"] }],
      errors: [{ messageId: "color" }],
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
