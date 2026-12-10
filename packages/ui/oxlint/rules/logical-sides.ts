import type { Rule } from "vite-plus/lint/plugins";

import {
  classNameOf,
  classTokens,
  logicalOf,
  physical,
  utility,
  variantsOf,
} from "../classes.ts";

/** Variants that make a physical side right on purpose. */
const sided = /(?:^|:)(?:rtl|ltr):|data-\[side=(?:left|right)\]/u;

/** Flags a physical side, such as `pl-4` or `text-left`, which does not mirror right to left. */
export const logicalSides: Rule = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Use logical sides, such as ps-4 and text-start, so the layout mirrors right to left.",
      url: "https://outlier-hq.github.io/bloopy/docs/lint-rules#logical-sides",
    },
    messages: {
      physical:
        "`{{className}}` sets a physical side, so it does not mirror right to left. Use `{{logical}}`.",
    },
    schema: [],
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        const attribute = classNameOf(node);

        if (attribute === undefined) {
          return;
        }

        for (const token of classTokens(node)) {
          const base = utility(token);

          if (physical.test(base) && !sided.test(token)) {
            context.report({
              node: attribute,
              messageId: "physical",
              data: {
                className: token,
                logical: `${variantsOf(token)}${logicalOf(base)}`,
              },
            });
          }
        }
      },
    };
  },
};
