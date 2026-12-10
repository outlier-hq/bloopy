import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  WheelPicker,
  WheelPickerGroup,
  WheelPickerItem,
} from "@/components/ui/wheel-picker";

const hours = Array.from({ length: 24 }, (_, index) =>
  String(index).padStart(2, "0")
);

const minutes = Array.from({ length: 12 }, (_, index) =>
  String(index * 5).padStart(2, "0")
);

export const Demo = () => {
  const [time, setTime] = useState({ hour: "08", minute: "30" });
  const [draft, setDraft] = useState(time);

  return (
    <Sheet
      onOpenChange={(open) => {
        if (open) {
          setDraft(time);
        }
      }}
    >
      <SheetTrigger asChild>
        <Button variant="secondary">
          Remind me at {time.hour}:{time.minute}
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetTitle>Daily reminder</SheetTitle>
        <SheetDescription>
          Pick the time of day for your practice reminder.
        </SheetDescription>
        {/* A time reads hours first, from left to right, in every language. */}
        <WheelPickerGroup
          dir="ltr"
          aria-label="Reminder time"
          className="mx-auto w-full max-w-60"
        >
          <WheelPicker
            aria-label="Hours"
            value={draft.hour}
            onValueChange={(hour) => {
              setDraft((current) => ({ ...current, hour }));
            }}
          >
            {hours.map((hour) => (
              <WheelPickerItem key={hour} value={hour}>
                {hour}
              </WheelPickerItem>
            ))}
          </WheelPicker>
          <span
            aria-hidden="true"
            className="font-display text-primary-ink relative text-xl font-semibold"
          >
            :
          </span>
          <WheelPicker
            aria-label="Minutes"
            value={draft.minute}
            onValueChange={(minute) => {
              setDraft((current) => ({ ...current, minute }));
            }}
          >
            {minutes.map((minute) => (
              <WheelPickerItem key={minute} value={minute}>
                {minute}
              </WheelPickerItem>
            ))}
          </WheelPicker>
        </WheelPickerGroup>
        <SheetClose
          asChild
          onClick={() => {
            setTime(draft);
          }}
        >
          <Button block>Save</Button>
        </SheetClose>
      </SheetContent>
    </Sheet>
  );
};
