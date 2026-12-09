import { useState } from "react";

import { InfiniteScroll } from "@/components/ui/infinite-scroll";
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemTitle,
} from "@/components/ui/list";
import { ScrollArea } from "@/components/ui/scroll-area";

const words = [
  ["bonjour", "hello"],
  ["merci", "thank you"],
  ["au revoir", "goodbye"],
  ["pomme", "apple"],
  ["pain", "bread"],
  ["fromage", "cheese"],
  ["eau", "water"],
  ["chat", "cat"],
  ["chien", "dog"],
  ["maison", "house"],
  ["livre", "book"],
  ["ami", "friend"],
  ["école", "school"],
  ["soleil", "sun"],
  ["lune", "moon"],
  ["fleur", "flower"],
  ["arbre", "tree"],
  ["voiture", "car"],
  ["train", "train"],
  ["plage", "beach"],
  ["mer", "sea"],
  ["neige", "snow"],
  ["pluie", "rain"],
  ["vent", "wind"],
  ["ciel", "sky"],
  ["route", "road"],
  ["ville", "city"],
  ["jardin", "garden"],
  ["porte", "door"],
  ["fenêtre", "window"],
] as const;

/* Enough rows to fill the box and the margin below it, so nothing loads until people scroll. */
const firstPage = 15;
const pageSize = 8;

/* Stands in for a network request. */
const wait = async (milliseconds: number) =>
  // oxlint-disable-next-line promise/avoid-new -- A timer has no promise API in the browser.
  await new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });

export const Demo = () => {
  const [count, setCount] = useState(firstPage);
  const [loading, setLoading] = useState(false);

  const loadMore = async () => {
    setLoading(true);
    await wait(1200);
    setCount((current) => current + pageSize);
    setLoading(false);
  };

  return (
    <ScrollArea className="border-border bg-background h-96 w-full max-w-sm rounded-[calc(var(--radius-lg)+0.75rem)] border-2">
      <InfiniteScroll
        hasMore={count < words.length}
        loading={loading}
        onLoadMore={() => {
          void loadMore();
        }}
        endMessage="That is every word you know. Nice!"
        className="p-3"
      >
        <List aria-label="Words you know">
          {words.slice(0, count).map(([word, meaning], index) => (
            <ListItem key={word}>
              <ListItemContent>
                <ListItemTitle>{word}</ListItemTitle>
                <ListItemDescription>{meaning}</ListItemDescription>
              </ListItemContent>
              <ListItemEnd>#{index + 1}</ListItemEnd>
            </ListItem>
          ))}
        </List>
      </InfiniteScroll>
    </ScrollArea>
  );
};
