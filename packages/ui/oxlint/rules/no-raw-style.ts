import type { Rule } from "vite-plus/lint/plugins";

import { classNameOf, classTokens, elementName, utility } from "../classes.ts";

/** Where apps import Bloopy parts from, unless the rule's `sources` option says otherwise. */
const defaultSources = ["@/components/ui/", "@bloopy/ui"];

/** Utilities that take a color. */
const colorUtility =
  "(?:bg|text|border(?:-[xytrblse])?|ring|ring-offset|outline|fill|stroke|from|via|to|decoration|caret|accent|divide|placeholder|inset-ring)";

/** Tailwind's own palette. Bloopy's colors are role tokens and the candy palette instead. */
const tailwindPalette =
  "(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|mauve|olive|mist|taupe)";

const rawColor = new RegExp(
  `^${colorUtility}-(?:\\[(?:#|(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color)\\b)|${tailwindPalette}-\\d{2,3}(?:/|$)|(?:white|black)(?:/|$))`,
  "u"
);

/**
 * A radius that ignores the theme: `rounded-none`, or an arbitrary value without a theme variable,
 * such as `rounded-[12px]`. A token such as `rounded-xl` scales with `--radius`, so it stays allowed.
 */
const radius = /^rounded(?:-[a-z]{1,2})?-(?:none|\[(?![^\]]*var\()[^\]]*\])$/u;

const shadow = /^(?:inset-)?shadow(?:-|$)/u;

/** What is wrong with a class on a Bloopy part, if anything. */
const problemOf = (base: string) => {
  if (shadow.test(base)) {
    return "shadow";
  }

  if (radius.test(base)) {
    return "radius";
  }

  return rawColor.test(base) ? "color" : undefined;
};

/**
 * Flags a hardcoded color, radius, or shadow in the `className` of a Bloopy part. These come from
 * the theme, and the shadow carries the press depth. Width, margin, position, and layout classes
 * stay allowed, and so do theme tokens, such as `bg-primary` and `rounded-xl`.
 */
export const noRawStyle: Rule = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Do not hardcode a color, radius, or shadow on a Bloopy part. They come from the theme.",
      url: "https://outlier-hq.github.io/bloopy/docs/lint-rules#no-raw-style",
    },
    messages: {
      color:
        "`{{className}}` hardcodes a color on `{{name}}`. Use a role token, such as `bg-primary` or `text-success-ink`, or a `tone` or `variant` prop.",
      radius:
        "`{{className}}` hardcodes the corners of `{{name}}`. Use a radius token, such as `rounded-xl`, so the corners follow `--radius` in the theme.",
      shadow:
        "`{{className}}` changes the shadow of `{{name}}`, which carries its press depth. Change the press depth in the theme, not on one part.",
    },
    schema: [
      {
        type: "object",
        properties: {
          sources: {
            type: "array",
            items: { type: "string" },
            description:
              "Import paths of Bloopy parts. A part counts when its import path starts with one of them.",
          },
        },
        additionalProperties: false,
      },
    ],
  },
  create(context) {
    // SAFETY: The linter checks the options against `meta.schema` before the rule runs.
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See the SAFETY note above.
    const options = context.options[0] as { sources?: string[] } | undefined;
    const sources = options?.sources ?? defaultSources;
    const parts = new Set<string>();
    const namespaces = new Set<string>();

    return {
      ImportDeclaration(node) {
        if (!sources.some((source) => node.source.value.startsWith(source))) {
          return;
        }

        for (const specifier of node.specifiers) {
          if (specifier.type === "ImportNamespaceSpecifier") {
            namespaces.add(specifier.local.name);
          } else {
            parts.add(specifier.local.name);
          }
        }
      },
      JSXOpeningElement(node) {
        const name = elementName(node);
        const namespace = name.split(".")[0] ?? "";

        if (!(
          parts.has(name) ||
          (name.includes(".") && namespaces.has(namespace))
        )) {
          return;
        }

        const attribute = classNameOf(node);

        for (const token of classTokens(node)) {
          const messageId = problemOf(utility(token));

          if (messageId !== undefined && attribute !== undefined) {
            context.report({
              node: attribute,
              messageId,
              data: { className: token, name },
            });
          }
        }
      },
    };
  },
};
