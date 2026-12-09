import { useState } from "react";

import { Avatar } from "@/components/ui/avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const Icon = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.75}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

const groups = [
  {
    items: [
      { d: "M3.5 11 12 4l8.5 7v9h-5.5v-6h-6v6H3.5Z", label: "Home" },
      { d: "M5 4h10l4 4v12H5ZM9 12h6M9 16h6", label: "Practice" },
      { d: "M7 4h10v5a5 5 0 0 1-10 0ZM12 14v4M8 20h8", label: "Leagues" },
    ],
    label: "Learn",
  },
  {
    items: [
      {
        d: "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM4.5 20a7.5 7.5 0 0 1 15 0",
        label: "Profile",
      },
      { d: "M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6", label: "Settings" },
    ],
    label: "Account",
  },
];

/* Parts of your own can read the sidebar, for example to hide text when it collapses. */
const Brand = () => {
  const { collapsed } = useSidebar();

  return (
    <SidebarHeader>
      <span className="chunky-static bg-primary text-primary-foreground font-display flex size-10 shrink-0 items-center justify-center rounded-xl text-xl font-semibold [--chunky-edge:var(--primary-edge)]">
        B
      </span>
      {collapsed ? null : (
        <span className="font-display truncate text-xl font-semibold">
          Bloopy Learn
        </span>
      )}
    </SidebarHeader>
  );
};

const Person = () => {
  const { collapsed } = useSidebar();

  return (
    <SidebarFooter>
      <div className="flex min-w-0 items-center gap-3 px-1">
        <Avatar name="Ada Lovelace" size="sm" className="ms-1" />
        {collapsed ? null : (
          <span className="truncate text-sm font-extrabold">Ada Lovelace</span>
        )}
      </div>
    </SidebarFooter>
  );
};

export const Demo = () => {
  const [page, setPage] = useState("Home");

  return (
    <SidebarProvider className="border-border bg-background h-[30rem] max-w-3xl overflow-hidden rounded-2xl border-2">
      <Sidebar>
        <Brand />
        <SidebarContent>
          {groups.map((group) => (
            <SidebarGroup key={group.label} label={group.label}>
              {group.items.map((item) => (
                <SidebarItem
                  key={item.label}
                  href={`#${item.label.toLowerCase()}`}
                  icon={<Icon d={item.d} />}
                  active={page === item.label}
                  onClick={(event) => {
                    event.preventDefault();
                    setPage(item.label);
                  }}
                >
                  {item.label}
                </SidebarItem>
              ))}
            </SidebarGroup>
          ))}
        </SidebarContent>
        <Person />
      </Sidebar>
      <main className="flex min-w-0 flex-1 flex-col gap-3 p-4">
        <div className="flex items-center gap-2">
          <SidebarTrigger />
          <h3 className="font-display truncate text-2xl font-semibold">
            {page}
          </h3>
        </div>
        <p className="text-muted-foreground text-base font-semibold text-pretty">
          Press the button next to the title to collapse the sidebar. On a
          phone, it opens the sidebar as a sheet.
        </p>
      </main>
    </SidebarProvider>
  );
};
