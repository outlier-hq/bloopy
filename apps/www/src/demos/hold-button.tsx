import { useState } from "react";

import { Button } from "@/components/ui/button";
import { HoldButton } from "@/components/ui/hold-button";

export const Demo = () => {
  const [deleted, setDeleted] = useState(false);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <HoldButton
        block
        variant="destructive"
        done={deleted}
        onConfirm={() => {
          setDeleted(true);
        }}
      >
        {deleted ? "Course deleted" : "Hold to delete course"}
      </HoldButton>
      <p className="text-muted-foreground text-center text-sm font-semibold text-pretty">
        {deleted
          ? "Your progress in Spanish is gone."
          : "Your 42 lessons of progress in Spanish will be gone."}
      </p>
      {deleted && (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setDeleted(false);
          }}
        >
          Try it again
        </Button>
      )}
    </div>
  );
};
