import { Button } from "@/components/ui/button";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuTrigger,
} from "@/components/ui/menu";

export const Demo = () => (
  <Menu sheet>
    <MenuTrigger asChild>
      <Button variant="secondary">Practice options</Button>
    </MenuTrigger>
    <MenuContent>
      <MenuGroup>
        <MenuGroupLabel>Practice</MenuGroupLabel>
        <MenuItem>Mistakes from this week</MenuItem>
        <MenuItem>Words you find hard</MenuItem>
        <MenuItem>Listening only</MenuItem>
      </MenuGroup>
      <MenuGroup>
        <MenuGroupLabel>Lesson</MenuGroupLabel>
        <MenuItem>Skip to the next unit</MenuItem>
        <MenuItem disabled>Download for offline</MenuItem>
      </MenuGroup>
    </MenuContent>
  </Menu>
);
