import { useState } from "react";

import { Fab } from "@/components/ui/fab";
import { TabBar, TabBarItem } from "@/components/ui/tab-bar";

const tabs = [
  {
    icon: "M3 11.2 12 3.8l9 7.4V20a1.2 1.2 0 0 1-1.2 1.2H15v-6H9v6H4.2A1.2 1.2 0 0 1 3 20Z",
    label: "Learn",
  },
  {
    icon: "M12 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM3.5 20.5a8.5 8.5 0 0 1 17 0Z",
    label: "Profile",
  },
];

export const Demo = () => {
  const [active, setActive] = useState("Learn");

  return (
    // `--fab-offset` lifts the button above the tab bar.
    <div className="border-border bg-background relative flex h-80 w-full max-w-sm flex-col overflow-hidden rounded-[calc(var(--radius-lg)+0.75rem)] border-2 [--fab-offset:5.5rem]">
      <p className="text-muted-foreground flex flex-1 items-center justify-center p-6 text-center font-semibold">
        Your lessons show here.
      </p>
      <Fab
        className="absolute"
        icon={
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3.5}
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        }
      >
        New lesson
      </Fab>
      <TabBar aria-label="Main">
        {tabs.map((tab) => (
          <TabBarItem
            key={tab.label}
            label={tab.label}
            active={active === tab.label}
            onClick={() => {
              setActive(tab.label);
            }}
            icon={
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d={tab.icon} />
              </svg>
            }
          />
        ))}
      </TabBar>
    </div>
  );
};
