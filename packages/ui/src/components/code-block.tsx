"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  createContext,
  memo,
  use,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import type { ReactNode } from "react";
import type {
  GrammarState,
  HighlighterCore,
  LanguageRegistration,
  ThemedToken,
} from "shiki/core";

import { cn } from "../lib/cn.ts";
import { showCutOffText } from "../lib/cut-off-text.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { CopyButton } from "./copy-button.tsx";
import type { CopyButtonProps } from "./copy-button.tsx";
import { DirectionProvider } from "./direction.tsx";
import { ScrollArea } from "./scroll-area.tsx";

/*
 * The languages a code block highlights. Each grammar loads the first time a block uses it, so a
 * language costs nothing until then. To add one, add a line with its Shiki grammar, for example
 * `ruby: () => import("shiki/langs/ruby.mjs")`. https://shiki.style/languages lists them all.
 */
const grammars = {
  bash: async () => await import("shiki/langs/shellscript.mjs"),
  c: async () => await import("shiki/langs/c.mjs"),
  csharp: async () => await import("shiki/langs/csharp.mjs"),
  css: async () => await import("shiki/langs/css.mjs"),
  diff: async () => await import("shiki/langs/diff.mjs"),
  go: async () => await import("shiki/langs/go.mjs"),
  html: async () => await import("shiki/langs/html.mjs"),
  java: async () => await import("shiki/langs/java.mjs"),
  javascript: async () => await import("shiki/langs/javascript.mjs"),
  json: async () => await import("shiki/langs/json.mjs"),
  jsx: async () => await import("shiki/langs/jsx.mjs"),
  kotlin: async () => await import("shiki/langs/kotlin.mjs"),
  markdown: async () => await import("shiki/langs/markdown.mjs"),
  python: async () => await import("shiki/langs/python.mjs"),
  rust: async () => await import("shiki/langs/rust.mjs"),
  sql: async () => await import("shiki/langs/sql.mjs"),
  swift: async () => await import("shiki/langs/swift.mjs"),
  tsx: async () => await import("shiki/langs/tsx.mjs"),
  typescript: async () => await import("shiki/langs/typescript.mjs"),
  yaml: async () => await import("shiki/langs/yaml.mjs"),
} satisfies Record<string, () => Promise<{ default: LanguageRegistration[] }>>;

type Grammar = keyof typeof grammars;

/* Short names people also write, as in Markdown code fences. */
const aliases = {
  cs: "csharp",
  js: "javascript",
  kt: "kotlin",
  md: "markdown",
  py: "python",
  rs: "rust",
  sh: "bash",
  shell: "bash",
  ts: "typescript",
  yml: "yaml",
  zsh: "bash",
} as const satisfies Record<string, Grammar>;

/** A language that a code block highlights. `text` shows the code without colors. */
export type CodeLanguage = Grammar | keyof typeof aliases | "text";

const labels: Record<Grammar | "text", string> = {
  bash: "Shell",
  c: "C",
  csharp: "C#",
  css: "CSS",
  diff: "Diff",
  go: "Go",
  html: "HTML",
  java: "Java",
  javascript: "JavaScript",
  json: "JSON",
  jsx: "JSX",
  kotlin: "Kotlin",
  markdown: "Markdown",
  python: "Python",
  rust: "Rust",
  sql: "SQL",
  swift: "Swift",
  text: "Text",
  tsx: "TSX",
  typescript: "TypeScript",
  yaml: "YAML",
};

const isAlias = (name: string): name is keyof typeof aliases =>
  Object.hasOwn(aliases, name);

const isGrammar = (name: string): name is Grammar =>
  Object.hasOwn(grammars, name);

/* The grammar for a language name. A name Bloopy does not know shows as plain text. */
const toGrammar = (language: CodeLanguage): Grammar | "text" => {
  if (isAlias(language)) {
    return aliases[language];
  }

  return isGrammar(language) ? language : "text";
};

/*
 * Shiki's CSS variables theme names each token by its kind, such as a keyword or a string. Each
 * kind maps to a Bloopy ink, so the colors follow light and dark mode and every theme preset.
 */
const tokenStyles = new Map([
  ["var(--code-token-comment)", "text-muted-foreground italic"],
  ["var(--code-token-constant)", "text-tangerine-ink"],
  ["var(--code-token-function)", "text-sky-ink"],
  ["var(--code-token-keyword)", "text-bubblegum-ink"],
  ["var(--code-token-link)", "text-sky-ink underline"],
  ["var(--code-token-punctuation)", "text-muted-foreground"],
  ["var(--code-token-string)", "text-mint-ink"],
  ["var(--code-token-string-expression)", "text-mint-ink"],
]);

let highlighter: Promise<HighlighterCore> | undefined;
let readyHighlighter: HighlighterCore | undefined;
const grammarLoads = new Map<Grammar, Promise<void>>();

/* Shiki loads on first use, so a page without a code block never downloads it. */
const createHighlighter = async () => {
  const [shiki, { createJavaScriptRegexEngine }] = await Promise.all([
    import("shiki/core"),
    import("shiki/engine/javascript"),
  ]);

  readyHighlighter = await shiki.createHighlighterCore({
    // The JavaScript engine needs no WebAssembly download.
    engine: createJavaScriptRegexEngine({ forgiving: true }),
    langs: [],
    themes: [
      shiki.createCssVariablesTheme({
        name: "bloopy",
        variablePrefix: "--code-",
      }),
    ],
  });

  return readyHighlighter;
};

const loadGrammar = async (grammar: Grammar) => {
  let load = grammarLoads.get(grammar);

  if (load === undefined) {
    load = (async () => {
      highlighter ??= createHighlighter();
      const shiki = await highlighter;
      await shiki.loadLanguage(grammars[grammar]);
    })();

    grammarLoads.set(grammar, load);
  }

  try {
    await load;
  } catch (error) {
    // Let a failed download try again next time.
    grammarLoads.delete(grammar);

    if (readyHighlighter === undefined) {
      highlighter = undefined;
    }

    throw error;
  }
};

type Token = Pick<ThemedToken, "content" | "color">;

/* Highlighted code, and the place in it where code that grows can go on. */
interface Highlighted {
  grammar: Grammar;
  tokens: Token[][];
  /** The start of the code, up to the end of a line, whose tokens do not change when it grows. */
  settled: string;
  /** How many lines `settled` has. */
  settledLines: number;
  /** The state of the grammar at the end of `settled`. */
  state: GrammarState | undefined;
}

/* Recent results, so a block that renders again does not highlight its code again. */
const highlightCache = new Map<string, Highlighted>();

/* Shiki stops at a line that takes longer than this many milliseconds, and leaves it plain. */
const lineTimeLimit = 500;

/* Code is highlighted in batches of whole lines, of at least this many characters. */
const batchSize = 2000;

/*
 * Highlights the code. Code often grows at the end, such as an answer that streams in. It then
 * goes on from the last whole line it knows, so a new piece costs about the same however long the
 * code is, and the lines before it keep the same token arrays.
 */
const highlight = (
  shiki: HighlighterCore,
  code: string,
  grammar: Grammar
): Highlighted => {
  let known: Highlighted | undefined;

  for (const entry of highlightCache.values()) {
    if (
      entry.grammar === grammar &&
      entry.settled.length > (known?.settled.length ?? 0) &&
      code.startsWith(entry.settled)
    ) {
      known = entry;
    }
  }

  const run = (text: string, grammarState: GrammarState | undefined) =>
    shiki.codeToTokens(text, {
      grammarState,
      lang: grammar,
      theme: "bloopy",
      tokenizeTimeLimit: lineTimeLimit,
    });

  const tokens = known?.tokens.slice(0, known.settledLines) ?? [];
  let settledLines = tokens.length;
  let settledEnd = known?.settled.length ?? 0;
  let settledState = known?.state;

  const lastLine = code.lastIndexOf("\n") + 1;
  let state = settledState;
  let start = settledEnd;
  let inTime = true;

  while (start < lastLine) {
    const end = code.indexOf("\n", start + batchSize) + 1 || lastLine;
    const startTime = performance.now();
    const batch = run(code.slice(start, end), state);

    // The batch ends with a newline, so its last line is empty. The next batch starts there.
    for (const line of batch.tokens.slice(0, -1)) {
      tokens.push(line);
    }

    state = batch.grammarState;
    start = end;

    // Shiki may have stopped at a line in a slow batch, such as the first one, which also prepares
    // the grammar. Do not build on it, so the next piece highlights it again.
    inTime &&= performance.now() - startTime < lineTimeLimit;

    if (inTime) {
      settledLines = tokens.length;
      settledEnd = end;
      settledState = state;
    }
  }

  return {
    grammar,
    settled: code.slice(0, settledEnd),
    settledLines,
    state: settledState,
    tokens: [...tokens, ...run(code.slice(lastLine), state).tokens],
  };
};

/* The tokens of each line, or `undefined` until Shiki and the grammar have loaded. */
const tokenize = (code: string, grammar: Grammar) => {
  const key = `${grammar}\n${code}`;
  let highlighted = highlightCache.get(key);

  if (
    highlighted === undefined &&
    readyHighlighter?.getLoadedLanguages().includes(grammar) === true
  ) {
    highlighted = highlight(readyHighlighter, code, grammar);
    highlightCache.set(key, highlighted);

    if (highlightCache.size > 100) {
      highlightCache.delete(highlightCache.keys().next().value ?? "");
    }
  }

  return highlighted?.tokens;
};

/*
 * Highlights the code. It returns `undefined` while the grammar loads, so the block shows plain
 * code first, in the same lines, and colors it without moving anything.
 */
const useTokens = (code: string, grammar: Grammar | "text") => {
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  const tokens = grammar === "text" ? undefined : tokenize(code, grammar);
  const waiting = grammar !== "text" && tokens === undefined;

  useEffect(() => {
    let current = true;

    const load = async () => {
      if (grammar === "text" || !waiting) {
        return;
      }

      try {
        await loadGrammar(grammar);
      } catch {
        // The code stays readable without colors.
        return;
      }

      if (current) {
        rerender();
      }
    };

    void load();

    return () => {
      current = false;
    };
  }, [grammar, waiting]);

  return tokens;
};

interface CodeBlockContextValue {
  code: string;
  language: CodeLanguage;
}

const CodeBlockContext = createContext<CodeBlockContextValue | undefined>(
  undefined
);

const useCodeBlock = (part: string) => {
  const context = use(CodeBlockContext);

  if (context === undefined) {
    throw new Error(`${part} must be inside a CodeBlock.`);
  }

  return context;
};

export type CodeBlockProps = useRender.ComponentProps<"div"> & {
  /** The code to show and copy. A newline at the end is dropped. */
  code: string;
  /** The language to highlight. `text` shows the code without colors. */
  language?: CodeLanguage;
};

/**
 * Code in a raised card, highlighted with the Bloopy candy inks. Put a `CodeBlockHeader` and a
 * `CodeBlockContent` in it. The code always reads left to right, also on a right-to-left page.
 */
export const CodeBlock = ({
  code,
  language = "text",
  className,
  render,
  ...props
}: CodeBlockProps) => {
  const trimmed = code.replace(/\n+$/u, "");

  const value = useMemo(
    () => ({ code: trimmed, language }),
    [trimmed, language]
  );

  const element = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "chunky-static border-border bg-card text-card-foreground flex min-w-0 flex-col overflow-hidden rounded-2xl border-2 [--chunky-depth:var(--press-depth-sm)]",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "code-block" },
  });

  return <CodeBlockContext value={value}>{element}</CodeBlockContext>;
};

export type CodeBlockHeaderProps = useRender.ComponentProps<"div">;

/** The bar above the code, for a `CodeBlockTitle`, a `CodeBlockLanguage`, and a copy button. */
export const CodeBlockHeader = ({
  className,
  render,
  ...props
}: CodeBlockHeaderProps) =>
  useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "border-border bg-muted flex min-h-14 min-w-0 items-center gap-2 border-b-2 py-2 ps-4 pe-2",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "code-block-header" },
  });

export type CodeBlockTitleProps = useRender.ComponentProps<"span">;

/** The name of the code, such as a file name. A long name ends with an ellipsis, and shows in full on hover. */
export const CodeBlockTitle = ({
  className,
  render,
  ...props
}: CodeBlockTitleProps) =>
  useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(
          "min-w-0 truncate font-mono text-sm font-bold [&_svg]:inline-block [&_svg]:size-4 [&_svg]:align-[-0.125em]",
          className
        ),
        onPointerEnter: showCutOffText,
      },
      props
    ),
    render,
    state: { slot: "code-block-title" },
  });

export type CodeBlockLanguageProps = useRender.ComponentProps<"span">;

/** A small pill with the name of the language, such as "Python". Pass children to name it yourself. */
export const CodeBlockLanguage = ({
  className,
  children,
  render,
  ...props
}: CodeBlockLanguageProps) => {
  const { language } = useCodeBlock("CodeBlockLanguage");

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        children: children ?? labels[toGrammar(language)],
        className: cn(
          "bg-primary-soft text-primary-ink inline-flex h-7 shrink-0 items-center rounded-full px-3 text-xs font-extrabold whitespace-nowrap",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "code-block-language" },
  });
};

export type CodeBlockCopyButtonProps = Omit<
  CopyButtonProps,
  "value" | "label" | "cue"
> & {
  /** The text to copy. It is the code of the block by default. */
  value?: string;
  /** The feedback cue to play when the code is copied. Pass `false` for none. */
  cue?: FeedbackCue | false;
  /** The button text. */
  label?: ReactNode;
  /** The button text after copying, which screen readers also announce. */
  copiedLabel?: string;
};

/**
 * A `CopyButton` that copies the code. It turns into "Copied" for two seconds, plays a cue, and
 * tells screen readers. When the browser blocks the clipboard, it says so, and people can still
 * select the code.
 */
export const CodeBlockCopyButton = ({
  value,
  cue = "pop",
  size = "sm",
  className,
  ...props
}: CodeBlockCopyButtonProps) => {
  const { code } = useCodeBlock("CodeBlockCopyButton");

  return (
    <CopyButton
      data-slot="code-block-copy-button"
      value={value ?? code}
      cue={cue}
      size={size}
      className={cn("ms-auto", className)}
      {...props}
    />
  );
};

interface CodeLineProps {
  /** The colored tokens of the line, or its plain text. */
  line: Token[] | string;
  /** The line number to show, if any. */
  number: number | undefined;
  highlighted: boolean;
  last: boolean;
}

/* One line. It renders again only when the line changes, so code that grows costs one line. */
const CodeLine = memo(({ line, number, highlighted, last }: CodeLineProps) => {
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- `line` is text or tokens by its type.
  const tokens = typeof line === "string" ? [{ content: line }] : line;

  return (
    <span
      data-slot="code-block-line"
      data-highlighted={highlighted ? "" : undefined}
      className={cn(
        "min-h-lh px-4",
        number === undefined ? "block" : "col-span-full grid grid-cols-subgrid",
        highlighted && "bg-primary-soft border-primary border-s-4 ps-3"
      )}
    >
      {number !== undefined && (
        <span
          aria-hidden="true"
          className="text-muted-foreground pe-4 text-end tabular-nums select-none"
        >
          {number}
        </span>
      )}
      <span>
        {tokens.map((token: Token, index) => (
          <span
            // Tokens have no identity other than their position.
            // oxlint-disable-next-line react/no-array-index-key
            key={index}
            className={tokenStyles.get(token.color ?? "")}
          >
            {token.content}
          </span>
        ))}
        {!last && "\n"}
      </span>
    </span>
  );
});

CodeLine.displayName = "CodeLine";

const noLines: number[] = [];

export type CodeBlockContentProps = Omit<
  useRender.ComponentProps<"pre">,
  "children"
> & {
  /** Shows a line number in front of each line. */
  lineNumbers?: boolean;
  /** The number of the first line, for a snippet from the middle of a file. */
  startLine?: number;
  /** Line numbers to mark, such as `[2, 3]`, counted from `startLine`. */
  highlightLines?: number[];
};

/**
 * The code itself. Long lines scroll sideways inside the block, so the page never does. It shows
 * plain code at once and colors it when the language has loaded.
 */
export const CodeBlockContent = ({
  lineNumbers = false,
  startLine = 1,
  highlightLines = noLines,
  className,
  render,
  ...props
}: CodeBlockContentProps) => {
  const { code, language } = useCodeBlock("CodeBlockContent");
  const tokens = useTokens(code, toGrammar(language));
  const marked = new Set(highlightLines);

  const lines = tokens ?? code.split("\n");

  const pre = useRender({
    defaultTagName: "pre",
    props: mergeProps<"pre">(
      {
        children: (
          <code
            className={cn(
              "grid w-max min-w-full",
              lineNumbers && "grid-cols-[auto_1fr]"
            )}
          >
            {lines.map((line, index) => {
              const number = startLine + index;

              return (
                <CodeLine
                  // Lines have no identity other than their position.
                  // oxlint-disable-next-line react/no-array-index-key
                  key={index}
                  line={line}
                  number={lineNumbers ? number : undefined}
                  highlighted={marked.has(number)}
                  last={index === lines.length - 1}
                />
              );
            })}
          </code>
        ),
        className: cn(
          "text-foreground py-4 text-start font-mono text-sm leading-relaxed",
          className
        ),
      },
      props
    ),
    render,
    state: { language: toGrammar(language), slot: "code-block-content" },
  });

  return (
    // Code reads left to right in every language, so the scroll area does too.
    <DirectionProvider direction="ltr">
      <ScrollArea dir="ltr">{pre}</ScrollArea>
    </DirectionProvider>
  );
};
