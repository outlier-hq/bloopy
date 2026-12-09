import { useState } from "react";

import { Avatar } from "@/components/ui/avatar";
import { Button, IconButton } from "@/components/ui/button";
import { Indicator } from "@/components/ui/indicator";

const BellIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5v3.6L3.8 16a1 1 0 0 0 .9 1.5h14.6a1 1 0 0 0 .9-1.5l-1.7-3.4V9A6.5 6.5 0 0 0 12 2.5ZM9.2 19a2.9 2.9 0 0 0 5.6 0Z" />
  </svg>
);

export const Demo = () => {
  const [unread, setUnread] = useState(3);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-wrap items-center justify-center gap-8">
        <Indicator count={unread} label={null}>
          <IconButton
            variant="secondary"
            aria-label={`Inbox, ${unread} unread`}
          >
            <BellIcon />
          </IconButton>
        </Indicator>
        <Indicator count={120} round label="More than 99 messages">
          <Avatar name="Study group" size="lg" />
        </Indicator>
        <Indicator tone="success" placement="bottom-end" round label="Online">
          <Avatar name="Ade Putri" size="lg" />
        </Indicator>
        <Indicator tone="primary" label="New lessons">
          <span className="font-display text-xl font-semibold">Lessons</span>
        </Indicator>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button
          variant="secondary"
          onClick={() => {
            setUnread(unread + 1);
          }}
        >
          New message
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setUnread(0);
          }}
        >
          Mark all read
        </Button>
      </div>
    </div>
  );
};
