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
import { Switch } from "@/components/ui/switch";

const Chevron = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="rtl:-scale-x-100"
    aria-hidden="true"
  >
    <path d="m9 6 6 6-6 6" />
  </svg>
);

const Bubble = ({
  className,
  children,
}: {
  className: string;
  children: string;
}) => (
  <span
    aria-hidden="true"
    className={`flex size-11 items-center justify-center rounded-full text-xl ${className}`}
  >
    {children}
  </span>
);

export const Demo = () => (
  <List aria-label="Settings" className="w-full max-w-sm">
    <ListItem>
      <ListItemButton>
        <ListItemStart>
          <Bubble className="bg-grape-soft">🎯</Bubble>
        </ListItemStart>
        <ListItemContent>
          <ListItemTitle>Daily goal</ListItemTitle>
          <ListItemDescription>20 XP a day</ListItemDescription>
        </ListItemContent>
        <ListItemEnd>
          <Chevron />
        </ListItemEnd>
      </ListItemButton>
    </ListItem>
    <ListItem>
      <ListItemButton>
        <ListItemStart>
          <Bubble className="bg-sky-soft">🗣️</Bubble>
        </ListItemStart>
        <ListItemContent>
          <ListItemTitle>Course</ListItemTitle>
          <ListItemDescription>Spanish, unit 3</ListItemDescription>
        </ListItemContent>
        <ListItemEnd>
          <Chevron />
        </ListItemEnd>
      </ListItemButton>
    </ListItem>
    <ListItem>
      <ListItemStart>
        <Bubble className="bg-tangerine-soft">🔔</Bubble>
      </ListItemStart>
      <ListItemContent>
        <ListItemTitle id="reminders">Reminders</ListItemTitle>
        <ListItemDescription>Every evening at 7 PM</ListItemDescription>
      </ListItemContent>
      <ListItemEnd>
        <Switch aria-labelledby="reminders" defaultChecked />
      </ListItemEnd>
    </ListItem>
  </List>
);
