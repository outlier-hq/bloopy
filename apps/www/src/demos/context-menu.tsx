import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { MenuItem, MenuSeparator } from "@/components/ui/menu";
import { toast } from "@/components/ui/toast";

const Icon = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

export const Demo = () => (
  <ContextMenu>
    <ContextMenuTrigger className="border-border text-muted-foreground flex aspect-[5/3] w-full max-w-72 items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center text-base font-semibold text-balance">
      Right-click here, or long-press on a touch screen
    </ContextMenuTrigger>
    <ContextMenuContent>
      <MenuItem
        onClick={() => {
          toast({ title: "Link copied" });
        }}
      >
        <Icon d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
        Share
      </MenuItem>
      <MenuItem
        onClick={() => {
          toast({ title: "Saved for later" });
        }}
      >
        <Icon d="M6 3.5h12v17l-6-4-6 4Z" />
        Save for later
      </MenuItem>
      <MenuItem>
        <Icon d="M5 21V4M5 4h11l-2 4 2 4H5" />
        Report a problem
      </MenuItem>
      <MenuSeparator />
      <MenuItem variant="destructive">
        <Icon d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
        Reset progress
      </MenuItem>
    </ContextMenuContent>
  </ContextMenu>
);
