import { TableOfContents } from "@/components/ui/table-of-contents";

const sections = [
  { id: "toc-phone-start", level: 2, title: "Before you start" },
  { id: "toc-phone-words", level: 2, title: "New words" },
  { id: "toc-phone-food", level: 3, title: "Food" },
  { id: "toc-phone-drinks", level: 3, title: "Drinks" },
  { id: "toc-phone-practice", level: 2, title: "Practice" },
];

/* On a phone the links wait behind an "On this page" button, above the guide. */
export const Demo = () => (
  <TableOfContents
    items={sections}
    variant="collapsible"
    className="w-full max-w-sm"
  />
);
