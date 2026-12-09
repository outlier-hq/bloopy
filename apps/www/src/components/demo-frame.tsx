import type { ComponentType } from "react";

import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

import { CodeBlock } from "./code-block.tsx";
import { PhoneFrame } from "./phone-frame.tsx";

const components = import.meta.glob<ComponentType>("../demos/*.tsx", {
  eager: true,
  import: "Demo",
});

const sources = import.meta.glob<string>("../demos/*.tsx", {
  eager: true,
  import: "default",
  query: "?raw",
});

/**
 * A live demo from `src/demos`, with its source code one tab away. Pass `phone` to show a whole
 * screen, such as a block, in a phone frame.
 */
export const DemoFrame = ({
  name,
  phone = false,
}: {
  name: string;
  phone?: boolean;
}) => {
  const Demo = components[`../demos/${name}.tsx`];
  const source = sources[`../demos/${name}.tsx`];

  if (Demo === undefined || source === undefined) {
    throw new Error(`There is no demo named "${name}".`);
  }

  return (
    <Tabs defaultValue="preview" className="min-w-0">
      <TabsList className="w-fit self-start">
        <TabsTab value="preview">Preview</TabsTab>
        <TabsTab value="code">Code</TabsTab>
      </TabsList>
      <TabsPanel
        value="preview"
        className={cn(
          "border-border bg-card flex min-h-64 items-center justify-center rounded-2xl border-2 px-4 py-10 sm:px-8",
          // A phone frame needs the width more than the padding on a phone.
          phone && "px-2 pt-6 pb-8"
        )}
      >
        {phone ? (
          <PhoneFrame>
            <Demo />
          </PhoneFrame>
        ) : (
          <Demo />
        )}
      </TabsPanel>
      <TabsPanel value="code">
        <CodeBlock code={source} />
      </TabsPanel>
    </Tabs>
  );
};
