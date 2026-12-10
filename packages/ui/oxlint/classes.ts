/**
 * Reads Tailwind classes out of JSX, for the rules that check `className`.
 */
import type { ESTree } from "vite-plus/lint/plugins";

/** Functions that join class names. Their string arguments are classes too. */
const joiners = new Set([
  "cn",
  "clsx",
  "cx",
  "twMerge",
  "twJoin",
  "classNames",
]);

/** Where the utility starts: after the last `:` that is not inside brackets or parentheses. */
const utilityStart = (token: string) => {
  let depth = 0;
  let start = 0;

  for (let index = 0; index < token.length; index += 1) {
    const character = token[index];

    if (character === "[" || character === "(") {
      depth += 1;
    } else if (character === "]" || character === ")") {
      depth -= 1;
    } else if (character === ":" && depth === 0) {
      start = index + 1;
    }
  }

  return start;
};

/**
 * The utility without its variants: `rtl:data-checked:-translate-x-6` becomes `-translate-x-6`.
 * A `:` inside brackets or parentheses, as in `bg-[color:red]`, is not a variant.
 */
export const utility = (token: string) =>
  token.slice(utilityStart(token)).replace(/^!/u, "");

/** The variants of a token, such as `hover:rtl:`. Empty when it has none. */
export const variantsOf = (token: string) =>
  token.slice(0, utilityStart(token));

/** The text of a string literal. Undefined for a number, boolean, null, bigint, or RegExp literal. */
export const stringValue = (node: ESTree.Node | null | undefined) =>
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- A literal from the parser, not input: this picks the string kind.
  node?.type === "Literal" && typeof node.value === "string"
    ? node.value
    : undefined;

/**
 * The class text in a `className` value. It reads string literals, the text of template literals,
 * and the arguments of `cn`, `clsx`, and the like, through `&&`, `||`, `??`, `? :`, arrays, and
 * the keys of objects. It skips what it cannot know before run time, such as variables.
 */
const classStrings = (node: ESTree.Node | null | undefined): string[] => {
  if (node === null || node === undefined) {
    return [];
  }

  if (node.type === "Literal") {
    return [stringValue(node)].filter((text) => text !== undefined);
  }

  if (node.type === "TemplateLiteral") {
    return node.quasis.map((quasi) => quasi.value.cooked ?? "");
  }

  if (node.type === "JSXExpressionContainer") {
    return node.expression.type === "JSXEmptyExpression"
      ? []
      : classStrings(node.expression);
  }

  if (node.type === "CallExpression") {
    return node.callee.type === "Identifier" && joiners.has(node.callee.name)
      ? node.arguments.flatMap((argument) => classStrings(argument))
      : [];
  }

  if (node.type === "LogicalExpression") {
    // In `active && "ring-2"`, the left side is a condition, not a class.
    return node.operator === "&&"
      ? classStrings(node.right)
      : [...classStrings(node.left), ...classStrings(node.right)];
  }

  if (node.type === "ConditionalExpression") {
    return [...classStrings(node.consequent), ...classStrings(node.alternate)];
  }

  if (node.type === "ArrayExpression") {
    return node.elements.flatMap((element) =>
      element === null ? [] : classStrings(element)
    );
  }

  if (node.type === "ObjectExpression") {
    return node.properties.flatMap((property) =>
      property.type === "Property" && property.key.type === "Literal"
        ? classStrings(property.key)
        : []
    );
  }

  return [];
};

/** The `className` attribute of an element, if it has one. */
export const classNameOf = (element: ESTree.JSXOpeningElement) =>
  element.attributes.find(
    (attribute): attribute is ESTree.JSXAttribute =>
      attribute.type === "JSXAttribute" &&
      attribute.name.type === "JSXIdentifier" &&
      attribute.name.name === "className"
  );

/** Each class in the `className` of an element, in order. */
export const classTokens = (element: ESTree.JSXOpeningElement) =>
  classStrings(classNameOf(element)?.value).flatMap((text) =>
    text.split(/\s+/u).filter((token) => token !== "")
  );

/** The name of an element as written: `Button`, `Dialog.Popup`, or `input`. */
export const elementName = (element: ESTree.JSXOpeningElement): string => {
  const name = (
    node: ESTree.JSXElementName | ESTree.JSXMemberExpressionObject
  ): string => {
    if (node.type === "JSXMemberExpression") {
      return `${name(node.object)}.${node.property.name}`;
    }

    if (node.type === "JSXNamespacedName") {
      return `${node.namespace.name}:${node.name.name}`;
    }

    return node.type === "JSXIdentifier" ? node.name : "";
  };

  return name(element.name);
};

/**
 * A class that sets a physical side, such as `pl-4`, `-left-2`, `rounded-tr-lg`, or `text-left`.
 * It does not mirror in a right-to-left layout.
 */
export const physical =
  /^-?(?:left|right|ml|mr|pl|pr|scroll-ml|scroll-mr|scroll-pl|scroll-pr)-(?:\d|px|full|auto|\[|\()|^(?:border-[lr]|rounded-(?:[lr]|tl|tr|bl|br))(?:-|$)|^(?:text|float|clear)-(?:left|right)$/u;

/** The logical prefix for each physical one. */
const logicalPrefixes = new Map([
  ["border-l", "border-s"],
  ["border-r", "border-e"],
  ["left", "start"],
  ["ml", "ms"],
  ["mr", "me"],
  ["pl", "ps"],
  ["pr", "pe"],
  ["right", "end"],
  ["rounded-bl", "rounded-es"],
  ["rounded-br", "rounded-ee"],
  ["rounded-l", "rounded-s"],
  ["rounded-r", "rounded-e"],
  ["rounded-tl", "rounded-ss"],
  ["rounded-tr", "rounded-se"],
  ["scroll-ml", "scroll-ms"],
  ["scroll-mr", "scroll-me"],
  ["scroll-pl", "scroll-ps"],
  ["scroll-pr", "scroll-pe"],
]);

/** The logical class for a physical one: `pl-4` becomes `ps-4`, and `text-left` `text-start`. */
export const logicalOf = (base: string) => {
  const side = /^(?<kind>text|float|clear)-(?<side>left|right)$/u.exec(base);

  if (side?.groups !== undefined) {
    return `${side.groups.kind}-${side.groups.side === "left" ? "start" : "end"}`;
  }

  const match =
    /^(?<minus>-?)(?<prefix>scroll-[mp][lr]|border-[lr]|rounded-(?:[tb][lr]|[lr])|[mp][lr]|left|right)(?<rest>-.*)?$/u.exec(
      base
    );

  const logical = logicalPrefixes.get(match?.groups?.prefix ?? "");

  return logical === undefined || match?.groups === undefined
    ? base
    : `${match.groups.minus ?? ""}${logical}${match.groups.rest ?? ""}`;
};
