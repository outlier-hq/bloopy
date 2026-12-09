import type { ReactNode } from "react";

import {
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  ToolbarToggle,
  ToolbarToggleGroup,
} from "@/components/ui/toolbar";

const Icon = ({
  children,
  mirror = false,
}: {
  children: ReactNode;
  mirror?: boolean;
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    // Icons that point to a side mirror in a right-to-left layout.
    className={mirror ? "rtl:-scale-x-100" : undefined}
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const Demo = () => (
  <Toolbar aria-label="Note formatting">
    <ToolbarToggle aria-label="Bold" defaultPressed>
      <Icon>
        <path d="M7 5h6a3.5 3.5 0 0 1 0 7H7Zm0 7h7a3.5 3.5 0 0 1 0 7H7Z" />
      </Icon>
    </ToolbarToggle>
    <ToolbarToggle aria-label="Italic">
      <Icon>
        <path d="M14 5h-4m4 14h-4m3-14-2 14" />
      </Icon>
    </ToolbarToggle>
    <ToolbarSeparator />
    <ToolbarToggleGroup aria-label="Alignment" defaultValue={["start"]}>
      <ToolbarToggle aria-label="Align to start" value="start">
        <Icon mirror>
          <path d="M4 6h16M4 12h10M4 18h13" />
        </Icon>
      </ToolbarToggle>
      <ToolbarToggle aria-label="Align to center" value="center">
        <Icon>
          <path d="M4 6h16M7 12h10M5.5 18h13" />
        </Icon>
      </ToolbarToggle>
      <ToolbarToggle aria-label="Align to end" value="end">
        <Icon mirror>
          <path d="M4 6h16M10 12h10M7 18h13" />
        </Icon>
      </ToolbarToggle>
    </ToolbarToggleGroup>
    <ToolbarSeparator />
    <ToolbarButton aria-label="Undo">
      <Icon mirror>
        <path d="M9 14 4 9l5-5" />
        <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
      </Icon>
    </ToolbarButton>
  </Toolbar>
);
