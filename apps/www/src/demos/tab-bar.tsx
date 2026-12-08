import { useState } from "react";

import { TabBar, TabBarItem } from "@/components/ui/tab-bar";

const tabs = [
  {
    icon: "M3 11.2 12 3.8l9 7.4V20a1.2 1.2 0 0 1-1.2 1.2H15v-6H9v6H4.2A1.2 1.2 0 0 1 3 20Z",
    label: "Learn",
  },
  {
    icon: "m12 2.8 2.7 5.7 6.2.8-4.6 4.3 1.2 6.2L12 16.8l-5.5 3 1.2-6.2-4.6-4.3 6.2-.8Z",
    label: "Quests",
  },
  {
    icon: "M12 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM3.5 20.5a8.5 8.5 0 0 1 17 0Z",
    label: "Profile",
  },
];

export const Demo = () => {
  const [active, setActive] = useState("Learn");

  return (
    <TabBar aria-label="Main" className="w-full max-w-sm rounded-xl border-2">
      {tabs.map((tab) => (
        <TabBarItem
          key={tab.label}
          label={tab.label}
          active={active === tab.label}
          onClick={() => {
            setActive(tab.label);
          }}
          icon={
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d={tab.icon} />
            </svg>
          }
        />
      ))}
    </TabBar>
  );
};
