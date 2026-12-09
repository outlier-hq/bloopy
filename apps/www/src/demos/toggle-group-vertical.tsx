import type { ReactNode } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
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
    orientation="vertical"
    aria-label="Lesson helpers"
    defaultValue={["hints", "sounds"]}
    className="w-full max-w-xs"
  >
    <ToggleGroupItem value="hints">
      <Icon>
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z" />
      </Icon>
      Hints
    </ToggleGroupItem>
    <ToggleGroupItem value="sounds">
      <Icon>
        <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" />
        <path d="M15.5 9a4 4 0 0 1 0 6" />
      </Icon>
      Sound effects
    </ToggleGroupItem>
    <ToggleGroupItem value="timer">
      <Icon>
        <circle cx="12" cy="13" r="7.5" />
        <path d="M12 9.5V13l2 2M10 2.5h4" />
      </Icon>
      Timer
    </ToggleGroupItem>
  </ToggleGroup>
);
