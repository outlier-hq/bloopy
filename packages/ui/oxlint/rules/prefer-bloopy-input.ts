import type { ESTree, Rule } from "vite-plus/lint/plugins";

import { elementName, stringValue } from "../classes.ts";

/** The Bloopy component for each native input type, from "Pick the right component" in design/components.md. */
const components = new Map([
  ["color", "`ColorPicker`"],
  [
    "date",
    "`DatePicker`, or `DateField` for a date people know by heart, such as a birthday",
  ],
  ["file", "`FileUpload`"],
  ["number", "`NumberStepper`"],
  ["password", "`PasswordInput`"],
  ["time", "`TimePicker`"],
]);

/** Flags a native input or select where Bloopy has a component that does the same job. */
export const preferBloopyInput: Rule = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Use the Bloopy component in place of a native date, time, color, file, number, or password input, or a bare select.",
      url: "https://outlier-hq.github.io/bloopy/docs/lint-rules#prefer-bloopy-input",
    },
    messages: {
      input:
        'Use {{component}} in place of `<input type="{{type}}">`. It has the Bloopy look, touch targets, and translated labels.',
      select:
        "Use `Select` in place of a bare `<select>`, or `NativeSelect` when the phone's own picker works better.",
    },
    schema: [],
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        const name = elementName(node);

        if (name === "select") {
          context.report({ node, messageId: "select" });

          return;
        }

        if (name !== "input") {
          return;
        }

        const type = stringValue(
          node.attributes.find(
            (attribute): attribute is ESTree.JSXAttribute =>
              attribute.type === "JSXAttribute" &&
              attribute.name.type === "JSXIdentifier" &&
              attribute.name.name === "type"
          )?.value
        );

        const component = components.get(type ?? "");

        if (type !== undefined && component !== undefined) {
          context.report({
            node,
            messageId: "input",
            data: { component, type },
          });
        }
      },
    };
  },
};
