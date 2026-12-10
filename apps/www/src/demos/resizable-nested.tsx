import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

const Pane = ({ title, hint }: { title: string; hint: string }) => (
  <div className="flex h-full flex-col gap-1 p-4">
    <h3 className="font-display truncate text-lg font-semibold">{title}</h3>
    <p className="text-muted-foreground text-sm font-semibold">{hint}</p>
  </div>
);

export const Demo = () => (
  <div className="bg-card chunky-static h-80 w-full max-w-2xl rounded-xl border-2 border-transparent">
    <ResizablePanelGroup>
      <ResizablePanel
        defaultSize="30%"
        minSize="20%"
        collapsible
        collapsedSize="0%"
      >
        <Pane
          title="Units"
          hint="Drag its line all the way to the edge to hide it."
        />
      </ResizablePanel>
      <ResizableHandle aria-label="Resize the units" />
      <ResizablePanel defaultSize="70%" minSize="40%">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="65%" minSize="25%">
            <Pane title="Lesson" hint="Each group sets its own direction." />
          </ResizablePanel>
          <ResizableHandle aria-label="Resize the notes" />
          <ResizablePanel defaultSize="35%" minSize="20%">
            <Pane title="Notes" hint="Focus a line and use the arrow keys." />
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  </div>
);
