import type { ReactNode } from "react";

import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

import type { KeyDoc, PartDoc } from "../docs/components.ts";
import { Code, Inline } from "./prose.tsx";

const baseUiUrl = (page: string) =>
  `https://base-ui.com/react/components/${page}`;

const Table = ({
  head,
  wide = false,
  children,
}: {
  head: string[];
  /** Keeps a wide table readable on phones. It scrolls inside its frame. */
  wide?: boolean;
  children: ReactNode;
}) => (
  // ScrollArea makes the frame focusable when the table is wider, so a keyboard can scroll it.
  // Chromium lets a keyboard focus any scroller, but Safari does not.
  <ScrollArea className="border-border max-w-full rounded-xl border-2">
    <table
      className={cn(
        "w-full border-collapse text-start text-sm",
        wide && "min-w-xl"
      )}
    >
      <thead className="bg-muted/60">
        <tr>
          {head.map((cell) => (
            <th key={cell} scope="col" className="px-4 py-2.5 font-extrabold">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-border border-border divide-y-2 border-t-2">
        {children}
      </tbody>
    </table>
  </ScrollArea>
);

/** One table per part, with the props that Bloopy adds and the ones people need most. */
export const ApiReference = ({
  parts,
  baseUi,
}: {
  parts: PartDoc[];
  baseUi?: string;
}) => (
  <div className="flex flex-col gap-6">
    {parts.map((part) => (
      <section key={part.name} className="flex min-w-0 flex-col gap-3">
        <h3 className="font-display text-xl font-semibold">
          <Code className="text-base">{part.name}</Code>
        </h3>
        {part.description === undefined ? null : (
          <p className="max-w-2xl leading-relaxed text-pretty">
            <Inline text={part.description} />
          </p>
        )}
        {part.props.length === 0 ? null : (
          <Table wide head={["Prop", "Type", "Default", "Description"]}>
            {part.props.map((prop) => (
              <tr key={prop.name} className="align-top">
                <td className="px-4 py-3 whitespace-nowrap">
                  <Code>{prop.name}</Code>
                </td>
                <td className="text-muted-foreground px-4 py-3 font-mono text-xs leading-relaxed">
                  {prop.type}
                </td>
                <td className="px-4 py-3 font-mono text-xs whitespace-nowrap">
                  {prop.default ?? "—"}
                </td>
                <td className="px-4 py-3 leading-relaxed">
                  <Inline text={prop.description} />
                </td>
              </tr>
            ))}
          </Table>
        )}
        {part.baseUi === undefined || baseUi === undefined ? null : (
          <p className="text-muted-foreground max-w-2xl text-sm font-semibold">
            It also takes every prop of Base UI{" "}
            <a
              href={baseUiUrl(baseUi)}
              className="focus-ring text-primary-ink rounded underline underline-offset-2"
            >
              <Code>{part.baseUi}</Code>
            </a>
            .
          </p>
        )}
      </section>
    ))}
  </div>
);

/** The keys that work on a component. */
export const KeyboardTable = ({ keys }: { keys: KeyDoc[] }) => (
  <Table head={["Key", "Action"]}>
    {keys.map((row) => (
      <tr key={row.keys} className="align-top">
        <td className="px-4 py-3 whitespace-nowrap">
          <span className="flex flex-wrap gap-1.5">
            {row.keys.split(" ").map((key) => (
              <kbd
                key={key}
                className="border-border bg-card rounded-md border-2 border-b-4 px-1.5 py-0.5 font-mono text-xs font-bold"
              >
                {key}
              </kbd>
            ))}
          </span>
        </td>
        <td className="px-4 py-3 leading-relaxed">
          <Inline text={row.action} />
        </td>
      </tr>
    ))}
  </Table>
);
