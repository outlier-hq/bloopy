import {
  TreeView,
  TreeViewBranch,
  TreeViewLink,
  TreeViewPanel,
  TreeViewTrigger,
} from "@/components/ui/tree-view";

const Check = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="text-success-ink ms-auto"
  >
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

/* A course outline: units open to show their lessons, and the open lesson is current. */
export const Demo = () => (
  <nav aria-label="Course outline" className="w-full max-w-xs">
    <TreeView>
      <TreeViewBranch>
        <TreeViewTrigger>Unit 1 · Basics</TreeViewTrigger>
        <TreeViewPanel>
          <TreeViewLink href="#hello">
            Hello <Check />
          </TreeViewLink>
          <TreeViewLink href="#numbers">
            Numbers <Check />
          </TreeViewLink>
        </TreeViewPanel>
      </TreeViewBranch>
      <TreeViewBranch defaultOpen>
        <TreeViewTrigger>Unit 2 · Food</TreeViewTrigger>
        <TreeViewPanel>
          <TreeViewLink href="#fruit">
            Fruit <Check />
          </TreeViewLink>
          <TreeViewLink href="#cafe" active>
            At the café
          </TreeViewLink>
          <TreeViewBranch defaultOpen>
            <TreeViewTrigger>Practice</TreeViewTrigger>
            <TreeViewPanel>
              <TreeViewLink href="#listen">Listening</TreeViewLink>
              <TreeViewLink href="#speak">Speaking</TreeViewLink>
            </TreeViewPanel>
          </TreeViewBranch>
        </TreeViewPanel>
      </TreeViewBranch>
      <TreeViewBranch disabled>
        <TreeViewTrigger>Unit 3 · Travel</TreeViewTrigger>
      </TreeViewBranch>
    </TreeView>
  </nav>
);
