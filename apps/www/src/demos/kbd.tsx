import { Kbd, KbdGroup } from "@/components/ui/kbd";

export const Demo = () => (
  <div className="flex flex-col items-center gap-4 text-base font-semibold">
    <p className="flex items-center gap-2">
      Press <Kbd>Esc</Kbd> to close.
    </p>
    <p className="flex items-center gap-2">
      Search with
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </p>
    <p className="flex items-center gap-2">
      Or on a Mac
      <KbdGroup>
        <Kbd>
          <span aria-hidden="true">⌘</span>
          <span className="sr-only">Command</span>
        </Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </p>
  </div>
);
