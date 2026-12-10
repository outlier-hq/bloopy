import { IconButton } from "@/components/ui/button";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
} from "@/components/ui/list";
import {
  TopAppBar,
  TopAppBarEnd,
  TopAppBarStart,
  TopAppBarTitle,
} from "@/components/ui/top-app-bar";

const lessons = [
  "Greetings",
  "At the café",
  "Numbers to 20",
  "Asking the way",
  "Colors",
  "Family",
  "Days of the week",
  "Weather",
];

export const Demo = () => (
  <div className="border-border bg-background h-96 w-full max-w-sm overflow-y-auto overscroll-contain rounded-[calc(var(--radius-lg)+0.75rem)] border-2">
    <TopAppBar>
      <TopAppBarStart>
        <IconButton variant="ghost" aria-label="Back">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="rtl:-scale-x-100"
          >
            <path d="M15 5 8 12l7 7" />
          </svg>
        </IconButton>
      </TopAppBarStart>
      {/* oxlint-disable-next-line jsx-a11y/heading-has-content -- The title passes its children to the h2. */}
      <TopAppBarTitle asChild>
        <h2>Unit 3</h2>
      </TopAppBarTitle>
      <TopAppBarEnd>
        <IconButton variant="ghost" aria-label="Search">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
        </IconButton>
      </TopAppBarEnd>
    </TopAppBar>
    <div className="p-3">
      <List aria-label="Lessons">
        {lessons.map((lesson, index) => (
          <ListItem key={lesson}>
            <ListItemButton>
              <ListItemContent>
                <ListItemTitle>{lesson}</ListItemTitle>
                <ListItemDescription>Lesson {index + 1}</ListItemDescription>
              </ListItemContent>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  </div>
);
