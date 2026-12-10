import { Button } from "@/components/ui/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/components/ui/button-group";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";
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
  <ButtonGroup aria-label="Publish">
    <Button
      onClick={() => {
        toast({ title: "Lesson published" });
      }}
    >
      Publish lesson
    </Button>
    <ButtonGroupSeparator />
    <Menu>
      <MenuTrigger asChild className="rounded-e-full">
        <Button size="icon" aria-label="More ways to publish">
          <Icon d="m6 9.5 6 6 6-6" />
        </Button>
      </MenuTrigger>
      <MenuContent align="end">
        <MenuItem
          onClick={() => {
            toast({ title: "Publishing tomorrow at 9:00" });
          }}
        >
          <Icon d="M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
          Schedule for later
        </MenuItem>
        <MenuItem
          onClick={() => {
            toast({ title: "Draft saved" });
          }}
        >
          <Icon d="M6 3.5h12v17l-6-4-6 4Z" />
          Save as draft
        </MenuItem>
        <MenuItem
          onClick={() => {
            toast({ title: "Preview link copied" });
          }}
        >
          <Icon d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
          Preview as a learner
        </MenuItem>
      </MenuContent>
    </Menu>
  </ButtonGroup>
);
