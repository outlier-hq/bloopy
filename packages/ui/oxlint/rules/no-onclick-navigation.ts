import type { ESTree, Rule } from "vite-plus/lint/plugins";

import { elementName } from "../classes.ts";

/** The dotted path of a name, such as `window.location.href`. Empty for anything else. */
const pathOf = (node: ESTree.Node): string => {
  if (node.type === "Identifier") {
    return node.name;
  }

  if (node.type === "MemberExpression" && !node.computed) {
    const object = pathOf(node.object);

    return object === "" || node.property.type !== "Identifier"
      ? ""
      : `${object}.${node.property.name}`;
  }

  return "";
};

/** `navigate("/x")`, `router.push("/x")`, `history.replace("/x")`, or `location.assign("/x")`. */
const navigatingCall =
  /^(?:navigate|redirect)$|\.navigate$|(?:^|\.)(?:router|history)\.(?:push|replace)$|(?:^|\.)location\.(?:assign|replace)$/u;

/** `location.href = "/x"`, `window.location = "/x"`, or `location.pathname = "/x"`. */
const navigatingAssignment = /(?:^|\.)location(?:\.href|\.pathname)?$/u;

const buttons = new Set(["Button", "IconButton"]);

/**
 * The `onClick` attribute of a `Button` whose handler holds this node, written inline as an arrow
 * function or a function expression. Undefined when the node is anywhere else.
 */
const buttonOnClickOf = (node: ESTree.Node) => {
  const path: ESTree.Node[] = [];

  for (
    let current: ESTree.Node | null = node;
    current !== null && current.type !== "JSXAttribute";
    current = current.parent
  ) {
    path.push(current);
  }

  const attribute = path.at(-1)?.parent;

  // The outermost function between the node and the attribute.
  const handler = path.findLast(
    (step) =>
      step.type === "ArrowFunctionExpression" ||
      step.type === "FunctionExpression"
  );

  const button =
    attribute?.type === "JSXAttribute" &&
    attribute.parent.type === "JSXOpeningElement"
      ? attribute.parent
      : undefined;

  return attribute?.type === "JSXAttribute" &&
    button !== undefined &&
    handler !== undefined &&
    attribute.value?.type === "JSXExpressionContainer" &&
    attribute.value.expression === handler &&
    attribute.name.type === "JSXIdentifier" &&
    attribute.name.name === "onClick" &&
    buttons.has(elementName(button))
    ? { attribute, name: elementName(button) }
    : undefined;
};

/** Flags a `Button` whose `onClick` goes to another page. A link does that job. */
export const noOnclickNavigation: Rule = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Go to another page with a link, not with a Button whose onClick navigates.",
      url: "https://outlier-hq.github.io/bloopy/docs/lint-rules#no-onclick-navigation",
    },
    messages: {
      navigation:
        "`{{name}}` runs an action. To go to another page, use a link: `<a>` or your router's link, styled with `buttonStyles()`, or put it inside the button with `asChild`. A link opens in a new tab and shows its address.",
    },
    schema: [],
  },
  create(context) {
    const reported = new Set<ESTree.Node>();

    const check = (node: ESTree.Node) => {
      const found = buttonOnClickOf(node);

      if (found !== undefined && !reported.has(found.attribute)) {
        reported.add(found.attribute);
        context.report({
          node: found.attribute,
          messageId: "navigation",
          data: { name: found.name },
        });
      }
    };

    return {
      AssignmentExpression(node) {
        if (navigatingAssignment.test(pathOf(node.left))) {
          check(node);
        }
      },
      CallExpression(node) {
        if (navigatingCall.test(pathOf(node.callee))) {
          check(node);
        }
      },
    };
  },
};
