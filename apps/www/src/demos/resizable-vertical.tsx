import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

export const Demo = () => (
  <div className="bg-card chunky-static h-80 w-full max-w-sm rounded-xl border-2 border-transparent">
    <ResizablePanelGroup orientation="vertical">
      <ResizablePanel defaultSize="55%" minSize="30%" className="p-4">
        <h3 className="font-display mb-2 text-lg font-semibold">
          Translate this sentence
        </h3>
        <p className="text-sm font-semibold">
          « Je voudrais un café, s&apos;il vous plaît. »
        </p>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize the notes" />
      <ResizablePanel defaultSize="45%" minSize="20%" className="p-4">
        <h3 className="font-display mb-2 text-lg font-semibold">Notes</h3>
        <p className="text-muted-foreground text-sm font-semibold">
          « voudrais » is a polite way to say « want ».
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  </div>
);
