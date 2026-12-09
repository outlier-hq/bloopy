import { useState } from "react";

import { Avatar } from "@/components/ui/avatar";
import { InfiniteScroll } from "@/components/ui/infinite-scroll";
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemStart,
  ListItemTitle,
} from "@/components/ui/list";
import { PullToRefresh } from "@/components/ui/pull-to-refresh";

const names = [
  "Maya Chen",
  "Leo Okafor",
  "Sara Haddad",
  "Tom Becker",
  "Ines Moreau",
  "Kenji Sato",
  "Ada Park",
  "Omar Aziz",
  "Lina Rossi",
  "Noah Smith",
];

const actions = [
  "kept a 30 day streak",
  "finished unit 2",
  "reached the Gold league",
  "earned 120 XP today",
  "got a perfect lesson",
];

const update = (index: number) => ({
  id: index,
  name: names[index % names.length] ?? "",
  text: actions[index % actions.length] ?? "",
});

/* Enough rows to fill the box and the margin below it, so nothing loads until people scroll. */
const pageSize = 12;
const total = 36;

/* Stands in for a network request. */
const wait = async (milliseconds: number) =>
  // oxlint-disable-next-line promise/avoid-new -- A timer has no promise API in the browser.
  await new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });

/* A feed: pull down for new updates at the top, scroll down for older ones at the end. */
export const Demo = () => {
  const [feed, setFeed] = useState(() =>
    Array.from({ length: pageSize }, (_, index) => update(index))
  );

  const [loading, setLoading] = useState(false);
  const [first, setFirst] = useState(0);

  const loadMore = async () => {
    setLoading(true);
    await wait(1200);
    setFeed((current) => [
      ...current,
      ...Array.from({ length: pageSize }, (_, index) =>
        update(current.length + index)
      ),
    ]);
    setLoading(false);
  };

  return (
    <PullToRefresh
      aria-label="Friends"
      className="border-border bg-background h-96 w-full max-w-sm rounded-[calc(var(--radius-lg)+0.75rem)] border-2"
      onRefresh={async () => {
        await wait(1200);
        // New updates get ids below zero, so they never clash with older ones.
        setFirst((current) => current - 1);
        setFeed((current) => [
          { ...update(first - 1 + total), id: first - 1 },
          ...current,
        ]);
      }}
    >
      <InfiniteScroll
        hasMore={feed.length < total}
        loading={loading}
        onLoadMore={() => {
          void loadMore();
        }}
        endMessage="You are all caught up."
        className="p-3"
      >
        <List aria-label="Updates from friends">
          {feed.map((item) => (
            <ListItem key={item.id}>
              <ListItemStart>
                <Avatar name={item.name} />
              </ListItemStart>
              <ListItemContent>
                <ListItemTitle>{item.name}</ListItemTitle>
                <ListItemDescription>{item.text}</ListItemDescription>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </InfiniteScroll>
    </PullToRefresh>
  );
};
