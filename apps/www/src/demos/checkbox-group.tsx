import { useState } from "react";

import {
  CheckboxGroup,
  CheckboxGroupItem,
  CheckboxGroupLabel,
} from "@/components/ui/checkbox-group";

const reminders = [
  { label: "Lesson reminders", value: "lessons" },
  { label: "Streak alerts", value: "streak" },
  { label: "Friend activity", value: "friends" },
];

export const Demo = () => {
  const [value, setValue] = useState(["lessons"]);

  return (
    <CheckboxGroup
      value={value}
      onValueChange={setValue}
      allValues={reminders.map((reminder) => reminder.value)}
    >
      <CheckboxGroupLabel>Notifications</CheckboxGroupLabel>
      <CheckboxGroupItem parent>All notifications</CheckboxGroupItem>
      {reminders.map((reminder) => (
        <CheckboxGroupItem key={reminder.value} value={reminder.value}>
          {reminder.label}
        </CheckboxGroupItem>
      ))}
    </CheckboxGroup>
  );
};
