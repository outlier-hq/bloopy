import { useState } from "react";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  List,
  ListItemButton,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemStart,
  ListItemTitle,
} from "@/components/ui/list";
import {
  SwipeAction,
  SwipeActions,
  SwipeItem,
  SwipeItemContent,
} from "@/components/ui/swipe-actions";

const messages = [
  {
    name: "Maya Chen",
    text: "Race you to the top of the league this week?",
    time: "9:41",
  },
  { name: "Leo Okafor", text: "Thanks for the streak freeze!", time: "8:15" },
  {
    name: "Sara Haddad",
    text: "Unit 4 is so good. The food lesson made me hungry.",
    time: "Mon",
  },
  {
    name: "Tom Becker",
    text: "Can you help me with the past tense?",
    time: "Sun",
  },
];

const ArchiveIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="4" width="18" height="5" rx="1.5" />
    <path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4" />
  </svg>
);

const TrashIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
  </svg>
);

const PinIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 17v5M9 3h6l-1 7 4 3v2H6v-2l4-3z" />
  </svg>
);

export const Demo = () => {
  const [inbox, setInbox] = useState(messages);

  const remove = (name: string) => {
    setInbox((current) => current.filter((message) => message.name !== name));
  };

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <List aria-label="Messages" className="w-full">
        {inbox.map((message) => (
          <SwipeItem key={message.name}>
            <SwipeActions side="start">
              <SwipeAction variant="info">
                <PinIcon />
                Pin
              </SwipeAction>
            </SwipeActions>
            <SwipeItemContent>
              <ListItemButton>
                <ListItemStart>
                  <Avatar name={message.name} />
                </ListItemStart>
                <ListItemContent>
                  <ListItemTitle>{message.name}</ListItemTitle>
                  <ListItemDescription>{message.text}</ListItemDescription>
                </ListItemContent>
                <ListItemEnd className="self-start">{message.time}</ListItemEnd>
              </ListItemButton>
            </SwipeItemContent>
            <SwipeActions side="end">
              <SwipeAction
                variant="success"
                onClick={() => {
                  remove(message.name);
                }}
              >
                <ArchiveIcon />
                Archive
              </SwipeAction>
              <SwipeAction
                variant="destructive"
                onClick={() => {
                  remove(message.name);
                }}
              >
                <TrashIcon />
                Delete
              </SwipeAction>
            </SwipeActions>
          </SwipeItem>
        ))}
      </List>
      {inbox.length < messages.length ? (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setInbox(messages);
          }}
        >
          Bring the messages back
        </Button>
      ) : null}
    </div>
  );
};
