import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

const lessons = ["Greetings", "At the café", "Numbers 1–10", "Family"];

export const Demo = () => (
  // The group fills its parent, so the parent sets the size.
  <div className="bg-card chunky-static h-64 w-full max-w-xl rounded-xl border-2 border-transparent">
    <ResizablePanelGroup>
      <ResizablePanel defaultSize="40%" minSize="25%" className="p-4">
        <h3 className="font-display mb-2 text-lg font-semibold">Unit 1</h3>
        <ul className="flex flex-col gap-1">
          {lessons.map((lesson) => (
            <li key={lesson} className="truncate text-sm font-semibold">
              {lesson}
            </li>
          ))}
        </ul>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize the lesson list" />
      <ResizablePanel defaultSize="60%" minSize="30%" className="p-4">
        <h3 className="font-display mb-2 text-lg font-semibold">At the café</h3>
        <p className="text-muted-foreground text-sm font-semibold">
          Order a coffee and a croissant, then ask for the bill. Drag the grip
          to give the lesson more room.
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  </div>
);
