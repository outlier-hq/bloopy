import { IconButton } from "@/components/ui/button";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu";

const Icon = ({ path }: { path: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.75}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={path} />
  </svg>
);

/* An action sheet: a menu that is a bottom sheet on every screen. */
export const Demo = () => (
  <Menu sheet>
    <MenuTrigger asChild>
      <IconButton variant="secondary" aria-label="Photo actions">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="5" cy="12" r="2.2" />
          <circle cx="12" cy="12" r="2.2" />
          <circle cx="19" cy="12" r="2.2" />
        </svg>
      </IconButton>
    </MenuTrigger>
    <MenuContent>
      <MenuItem>
        <Icon path="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
        Share photo
      </MenuItem>
      <MenuItem>
        <Icon path="M12 4v12M7 11l5 5 5-5M5 20h14" />
        Save to device
      </MenuItem>
      <MenuItem>
        <Icon path="M4 20h4L19 9l-4-4L4 16Z" />
        Edit caption
      </MenuItem>
      <MenuSeparator />
      <MenuItem variant="destructive">
        <Icon path="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
        Delete photo
      </MenuItem>
    </MenuContent>
  </Menu>
);
