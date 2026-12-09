import { Fab } from "@/components/ui/fab";
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
} from "@/components/ui/list";

const decks = [
  { cards: 24, name: "Kitchen words" },
  { cards: 18, name: "Verbs to know" },
  { cards: 31, name: "Travel phrases" },
];

export const Demo = () => (
  // In an app, the button floats over the screen. Here it floats over the box, with `absolute`.
  <div className="border-border bg-background relative h-80 w-full max-w-sm overflow-hidden rounded-[calc(var(--radius-lg)+0.75rem)] border-2 p-3">
    <List>
      {decks.map((deck) => (
        <ListItem key={deck.name}>
          <ListItemContent>
            <ListItemTitle>{deck.name}</ListItemTitle>
            <ListItemDescription>{deck.cards} cards</ListItemDescription>
          </ListItemContent>
        </ListItem>
      ))}
    </List>
    <Fab
      className="absolute"
      aria-label="New deck"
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
    />
  </div>
);
