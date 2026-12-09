import { useState } from "react";

import { Button, IconButton } from "@/components/ui/button";

const Refresh = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 11a8 8 0 1 0-2.3 5.7" />
    <path d="M20 4v7h-7" />
  </svg>
);

export const Demo = () => {
  const [saving, setSaving] = useState(false);

  const save = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
    }, 1500);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Button loading={saving} onClick={save}>
        Save progress
      </Button>
      <Button loading variant="secondary">
        Syncing
      </Button>
      <IconButton aria-label="Refresh" loading variant="soft">
        <Refresh />
      </IconButton>
    </div>
  );
};
