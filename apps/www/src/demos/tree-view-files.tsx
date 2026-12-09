import { useState } from "react";

import {
  TreeView,
  TreeViewBranch,
  TreeViewItem,
  TreeViewPanel,
  TreeViewTrigger,
} from "@/components/ui/tree-view";

const Folder = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="text-sky-ink"
  >
    <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.6a2 2 0 0 1 1.5.7L12 7.2h6.5A2.5 2.5 0 0 1 21 9.7v7.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" />
  </svg>
);

const File = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinejoin="round"
    aria-hidden="true"
    className="text-muted-foreground"
  >
    <path d="M6 3.5h8l4.5 4.5v12.5H6z" />
    <path d="M14 3.5V8h4.5" />
  </svg>
);

/* A file list: the app controls which folders are open and which file is selected. */
export const Demo = () => {
  const [selected, setSelected] = useState("button.tsx");
  const [componentsOpen, setComponentsOpen] = useState(true);

  const file = (name: string) => (
    <TreeViewItem
      active={selected === name}
      onClick={() => {
        setSelected(name);
      }}
    >
      <File />
      <span className="truncate">{name}</span>
    </TreeViewItem>
  );

  return (
    <div className="border-border bg-card w-full max-w-xs rounded-xl border-2 p-2">
      <TreeView aria-label="Files">
        <TreeViewBranch defaultOpen>
          <TreeViewTrigger>
            <Folder />
            src
          </TreeViewTrigger>
          <TreeViewPanel>
            <TreeViewBranch
              open={componentsOpen}
              onOpenChange={setComponentsOpen}
            >
              <TreeViewTrigger>
                <Folder />
                components
              </TreeViewTrigger>
              <TreeViewPanel>
                {file("button.tsx")}
                {file("card.tsx")}
              </TreeViewPanel>
            </TreeViewBranch>
            {file("index.ts")}
          </TreeViewPanel>
        </TreeViewBranch>
        {file("package.json")}
      </TreeView>
    </div>
  );
};
