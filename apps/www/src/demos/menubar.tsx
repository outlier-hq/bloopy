import { Kbd, KbdGroup } from "@/components/ui/kbd";
import {
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
} from "@/components/ui/menu";
import {
  Menubar,
  MenubarContent,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { toast } from "@/components/ui/toast";

const Shortcut = ({ keys }: { keys: string[] }) => (
  <KbdGroup className="ms-auto ps-4">
    {keys.map((key) => (
      <Kbd key={key}>{key}</Kbd>
    ))}
  </KbdGroup>
);

export const Demo = () => (
  <Menubar>
    <MenubarMenu>
      <MenubarTrigger>File</MenubarTrigger>
      <MenubarContent>
        <MenuItem
          onClick={() => {
            toast({ title: "New lesson started" });
          }}
        >
          New lesson
          <Shortcut keys={["Ctrl", "N"]} />
        </MenuItem>
        <MenuItem>
          Open course
          <Shortcut keys={["Ctrl", "O"]} />
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="destructive">Quit lesson</MenuItem>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger>Edit</MenubarTrigger>
      <MenubarContent>
        <MenuItem>
          Undo
          <Shortcut keys={["Ctrl", "Z"]} />
        </MenuItem>
        <MenuItem>
          Redo
          <Shortcut keys={["Ctrl", "Y"]} />
        </MenuItem>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger>View</MenubarTrigger>
      <MenubarContent>
        <MenuGroup>
          <MenuGroupLabel>Text size</MenuGroupLabel>
          <MenuItem>Bigger</MenuItem>
          <MenuItem>Smaller</MenuItem>
        </MenuGroup>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger>Help</MenubarTrigger>
      <MenubarContent>
        <MenuItem>Keyboard shortcuts</MenuItem>
        <MenuItem disabled>Contact us</MenuItem>
      </MenubarContent>
    </MenubarMenu>
  </Menubar>
);
