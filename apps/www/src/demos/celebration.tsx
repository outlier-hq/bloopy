import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Celebration } from "@/components/ui/celebration";

export const Demo = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="warning"
        onClick={() => {
          setOpen(true);
        }}
      >
        Level up
      </Button>
      <Celebration
        open={open}
        onOpenChange={setOpen}
        title="Level 5!"
        description="You have practiced 7 days in a row. Keep it up."
      >
        <div className="flex justify-center gap-3 font-extrabold">
          <span className="bg-xp-soft text-xp-ink rounded-full px-4 py-2">
            +120 XP
          </span>
          <span className="bg-streak-soft text-streak-ink rounded-full px-4 py-2">
            7 days
          </span>
        </div>
      </Celebration>
    </>
  );
};
