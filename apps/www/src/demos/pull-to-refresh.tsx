import { useState } from "react";

import { Avatar } from "@/components/ui/avatar";
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemStart,
  ListItemTitle,
} from "@/components/ui/list";
import { PullToRefresh } from "@/components/ui/pull-to-refresh";

const updates = [
  { name: "Maya Chen", text: "kept a 30 day streak" },
  { name: "Leo Okafor", text: "finished unit 2" },
  { name: "Sara Haddad", text: "reached the Gold league" },
  { name: "Tom Becker", text: "earned 120 XP today" },
  { name: "Ines Moreau", text: "started a new course" },
  { name: "Kenji Sato", text: "got a perfect lesson" },
];

const fresh = [
  { name: "Ada Park", text: "joined your league" },
  { name: "Omar Aziz", text: "beat your weekly score" },
  { name: "Lina Rossi", text: "sent you a high five" },
];

/* Stands in for a network request. */
const wait = async (milliseconds: number) =>
  // oxlint-disable-next-line promise/avoid-new -- A timer has no promise API in the browser.
  await new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });

export const Demo = () => {
  const [feed, setFeed] = useState(updates);

  return (
    <PullToRefresh
      aria-label="Friends"
      className="border-border bg-background h-96 w-full max-w-sm rounded-[calc(var(--radius-lg)+0.75rem)] border-2"
      onRefresh={async () => {
        await wait(1200);
        setFeed((current) => {
          const next = fresh[(current.length - updates.length) % fresh.length];

          return next === undefined ? current : [next, ...current];
        });
      }}
    >
      <div className="flex flex-col gap-3 p-3">
        <p className="text-muted-foreground text-center text-sm font-semibold">
          Pull down to see what your friends did
        </p>
        <List>
          {feed.map((update, index) => (
            <ListItem key={`${update.name}-${index}`}>
              <ListItemStart>
                <Avatar name={update.name} />
              </ListItemStart>
              <ListItemContent>
                <ListItemTitle>{update.name}</ListItemTitle>
                <ListItemDescription>{update.text}</ListItemDescription>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </div>
    </PullToRefresh>
  );
};
