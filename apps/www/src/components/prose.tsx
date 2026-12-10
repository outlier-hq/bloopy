import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Renders text with `backtick` spans as inline code. */
export const Inline = ({ text }: { text: string }) => (
  <>
    {text.split(/(?<code>`[^`]+`)/u).map((part, index) =>
      part.startsWith("`") && part.endsWith("`") ? (
        // Parts have no identity other than their position.
        // oxlint-disable-next-line react/no-array-index-key
        <Code key={index}>{part.slice(1, -1)}</Code>
      ) : (
        part
      )
    )}
  </>
);

export const Code = ({ className, ...props }: ComponentProps<"code">) => (
  <code
    className={cn(
      // oxlint-disable-next-line shadcn/no-arbitrary-values -- Inline code scales with the text around it, so its size is relative.
      "bg-muted text-foreground rounded-md px-1.5 py-0.5 font-mono text-[0.85em] font-semibold",
      className
    )}
    {...props}
  />
);

export const H1 = ({ children }: { children: ReactNode }) => (
  <h1 className="font-display text-4xl font-semibold text-balance sm:text-5xl">
    {children}
  </h1>
);

export const Lede = ({ children }: { children: ReactNode }) => (
  <p className="text-muted-foreground max-w-2xl text-lg font-semibold text-pretty">
    {children}
  </p>
);

export const H2 = ({ id, children }: { id?: string; children: ReactNode }) => (
  <h2 id={id} className="font-display mt-6 scroll-mt-24 text-2xl font-semibold">
    {children}
  </h2>
);

export const P = ({ className, ...props }: ComponentProps<"p">) => (
  <p
    className={cn("max-w-2xl leading-relaxed text-pretty", className)}
    {...props}
  />
);

export const List = ({ items }: { items: string[] }) => (
  <ul className="flex max-w-2xl flex-col gap-2">
    {items.map((item) => (
      <li key={item} className="flex gap-3 leading-relaxed">
        <span
          aria-hidden="true"
          className="bg-primary mt-2 size-2 shrink-0 rounded-full"
        />
        <span>
          <Inline text={item} />
        </span>
      </li>
    ))}
  </ul>
);
