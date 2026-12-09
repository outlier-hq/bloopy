import { useState } from "react";
import { SugarHigh, tokenize } from "sugar-high/core";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const tokenColors = new Map([
  ["class", "text-sky-ink"],
  ["comment", "text-muted-foreground italic"],
  ["entity", "text-mint-ink"],
  ["identifier", "text-foreground"],
  ["jsxliterals", "text-foreground"],
  ["keyword", "text-bubblegum-ink"],
  ["property", "text-tangerine-ink"],
  ["sign", "text-muted-foreground"],
  ["string", "text-mint-ink"],
]);

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <Button
      size="sm"
      variant="secondary"
      className="absolute top-3 right-3 h-8 px-3 text-xs"
      onClick={() => {
        void copy();
      }}
    >
      {copied ? "Copied!" : "Copy"}
    </Button>
  );
};

export interface CodeBlockProps {
  code: string;
  /** Shell commands are not highlighted. */
  language?: "tsx" | "shell" | "css";
  className?: string;
}

/** Highlighted code with a copy button. */
export const CodeBlock = ({
  code,
  language = "tsx",
  className,
}: CodeBlockProps) => {
  const text = code.trim();

  return (
    // Code reads left to right, also on a right-to-left page.
    <div dir="ltr" className={cn("relative min-w-0", className)}>
      <pre className="border-border bg-muted/60 overflow-x-auto rounded-xl border-2 p-4 pr-20 font-mono text-[13px] leading-relaxed">
        <code>
          {language === "shell"
            ? text
            : tokenize(text).map(([type, value], index) => (
                <span
                  // Tokens have no identity other than their position.
                  // oxlint-disable-next-line react/no-array-index-key
                  key={index}
                  className={tokenColors.get(SugarHigh.TokenTypes[type] ?? "")}
                >
                  {value}
                </span>
              ))}
        </code>
      </pre>
      <CopyButton text={text} />
    </div>
  );
};

/** The shadcn command that installs a registry item. */
export const installCommand = (item: string) =>
  `npx shadcn@latest add ${__SITE_URL__}/r/${item}.json`;
