import { Suspense, lazy } from "react";
import type { ComponentType, LazyExoticComponent } from "react";

import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

import { CodeBlock } from "./code-block.tsx";
import { PhoneFrame } from "./phone-frame.tsx";

// Each demo and its source load with the page that shows them, so the main bundle stays small.
const demoLoaders = import.meta.glob<ComponentType>("../demos/*.tsx", {
  import: "Demo",
});

const sourceLoaders = import.meta.glob<string>("../demos/*.tsx", {
  import: "default",
  query: "?raw",
});

interface LazyDemo {
  Demo: LazyExoticComponent<ComponentType>;
  Source: LazyExoticComponent<ComponentType>;
}

const lazyDemos = new Map<string, LazyDemo>();

const getDemo = (name: string): LazyDemo => {
  const cached = lazyDemos.get(name);

  if (cached !== undefined) {
    return cached;
  }

  const loadDemo = demoLoaders[`../demos/${name}.tsx`];
  const loadSource = sourceLoaders[`../demos/${name}.tsx`];

  if (loadDemo === undefined || loadSource === undefined) {
    throw new Error(`There is no demo named "${name}".`);
  }

  const demo: LazyDemo = {
    Demo: lazy(async () => ({ default: await loadDemo() })),
    Source: lazy(async () => {
      const code = await loadSource();
      const Source = () => <CodeBlock code={code} />;

      return { default: Source };
    }),
  };

  lazyDemos.set(name, demo);

  return demo;
};

// The browser tests wait until no demo shows this.
const Loading = () => (
  <Spinner data-demo-loading="" className="text-muted-foreground" />
);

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
  const { Demo, Source } = getDemo(name);

  return (
    <Tabs defaultValue="preview" className="min-w-0">
      <TabsList className="w-fit self-start">
        <TabsTab value="preview">Preview</TabsTab>
        <TabsTab value="code">Code</TabsTab>
      </TabsList>
      <TabsPanel
        value="preview"
        // The visual tests screenshot each demo by this name.
        data-demo={name}
        className={cn(
          "border-border bg-card flex min-h-64 items-center justify-center rounded-2xl border-2 px-4 py-10 sm:px-8",
          // A phone frame needs the width more than the padding on a phone.
          phone && "px-2 pt-6 pb-8"
        )}
      >
        <Suspense fallback={<Loading />}>
          {phone ? (
            <PhoneFrame>
              <Demo />
            </PhoneFrame>
          ) : (
            <Demo />
          )}
        </Suspense>
      </TabsPanel>
      <TabsPanel value="code">
        <Suspense fallback={<Loading />}>
          <Source />
        </Suspense>
      </TabsPanel>
    </Tabs>
  );
};
