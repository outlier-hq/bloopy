import { useState } from "react";

import { Indicator } from "@/components/ui/indicator";
import { TabBar, TabBarItem } from "@/components/ui/tab-bar";

const tabs = [
  {
    count: undefined,
    icon: "M3 11.2 12 3.8l9 7.4V20a1.2 1.2 0 0 1-1.2 1.2H15v-6H9v6H4.2A1.2 1.2 0 0 1 3 20Z",
    label: "Learn",
  },
  {
    count: 2,
    icon: "M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 1-1Z",
    label: "Chats",
  },
  {
    count: 0,
    icon: "M12 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM3.5 20.5a8.5 8.5 0 0 1 17 0Z",
    label: "Profile",
  },
];

export const Demo = () => {
  const [active, setActive] = useState("Learn");

  return (
    <TabBar
      aria-label="Main"
      className="w-full max-w-sm rounded-xl border-2 [--indicator-ring:var(--card)]"
    >
      {tabs.map((tab) => (
        <TabBarItem
          key={tab.label}
          // The icon is hidden from screen readers, so the label says the count too.
          label={
            tab.count === undefined || tab.count === 0 ? (
              tab.label
            ) : (
              <>
                {tab.label}
                <span className="sr-only">, {tab.count} unread</span>
              </>
            )
          }
          active={active === tab.label}
          onClick={() => {
            setActive(tab.label);
          }}
          icon={
            tab.count === undefined ? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={tab.icon} />
              </svg>
            ) : (
              <Indicator count={tab.count} label={null}>
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="size-6"
                >
                  <path d={tab.icon} />
                </svg>
              </Indicator>
            )
          }
        />
      ))}
    </TabBar>
  );
};
