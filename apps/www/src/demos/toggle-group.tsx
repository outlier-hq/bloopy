import type { ReactNode } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const Demo = () => (
  <ToggleGroup
    multiple
    size="icon"
    aria-label="Text style"
    defaultValue={["bold"]}
  >
    <ToggleGroupItem value="bold" aria-label="Bold">
      <Icon>
        <path d="M7 5h6a3.5 3.5 0 0 1 0 7H7Zm0 7h7a3.5 3.5 0 0 1 0 7H7Z" />
      </Icon>
    </ToggleGroupItem>
    <ToggleGroupItem value="italic" aria-label="Italic">
      <Icon>
        <path d="M14 5h-4m4 14h-4m3-14-2 14" />
      </Icon>
    </ToggleGroupItem>
    <ToggleGroupItem value="underline" aria-label="Underline">
      <Icon>
        <path d="M7 4v6a5 5 0 0 0 10 0V4M5 20h14" />
      </Icon>
    </ToggleGroupItem>
  </ToggleGroup>
);
