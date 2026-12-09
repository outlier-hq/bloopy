import { Badge } from "@/components/ui/badge";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemStart,
  ListItemTitle,
} from "@/components/ui/list";

const lessons = [
  { emoji: "👋", title: "Greetings", detail: "5 of 5 done", done: true },
  { emoji: "🍜", title: "Food", detail: "3 of 6 done", done: false },
  { emoji: "✈️", title: "Travel", detail: "Not started", done: false },
];

export const Demo = () => (
  <List variant="separate" aria-label="Lessons" className="w-full max-w-sm">
    {lessons.map((lesson) => (
      <ListItem key={lesson.title}>
        <ListItemButton>
          <ListItemStart>
            <span
              aria-hidden="true"
              className="bg-primary-soft flex size-12 items-center justify-center rounded-2xl text-2xl"
            >
              {lesson.emoji}
            </span>
          </ListItemStart>
          <ListItemContent>
            <ListItemTitle>{lesson.title}</ListItemTitle>
            <ListItemDescription>{lesson.detail}</ListItemDescription>
          </ListItemContent>
          {lesson.done ? (
            <ListItemEnd>
              <Badge tone="success">Done</Badge>
            </ListItemEnd>
          ) : null}
        </ListItemButton>
      </ListItem>
    ))}
  </List>
);
