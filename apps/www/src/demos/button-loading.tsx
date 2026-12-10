import { useState } from "react";

import { Button } from "@/components/ui/button";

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
      <Button disabled={saving} onClick={save}>
        {saving ? "Saving…" : "Save progress"}
      </Button>
      <Button disabled variant="secondary">
        Syncing…
      </Button>
    </div>
  );
};
