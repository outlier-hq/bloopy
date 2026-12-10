import { IconButton } from "@/components/ui/button";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu";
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
  <Menu>
    <MenuTrigger asChild>
      <IconButton variant="secondary" aria-label="Lesson options">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="5" cy="12" r="2.25" />
          <circle cx="12" cy="12" r="2.25" />
          <circle cx="19" cy="12" r="2.25" />
        </svg>
      </IconButton>
    </MenuTrigger>
    <MenuContent>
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
    </MenuContent>
  </Menu>
);
