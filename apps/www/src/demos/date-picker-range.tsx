import { useState } from "react";

import { DatePicker } from "@/components/ui/date-picker";
import type { DatePickerRange } from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

const today = new Date();

const daysAgo = (days: number) =>
  new Date(today.getFullYear(), today.getMonth(), today.getDate() - days);

const presets = [
  { label: "Last 7 days", value: { from: daysAgo(6), to: daysAgo(0) } },
  { label: "Last 30 days", value: { from: daysAgo(29), to: daysAgo(0) } },
  {
    label: "This month",
    value: {
      from: new Date(today.getFullYear(), today.getMonth(), 1),
      to: new Date(today.getFullYear(), today.getMonth() + 1, 0),
    },
  },
];

export const Demo = () => {
  const [range, setRange] = useState<DatePickerRange | null>(presets[0].value);

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel asChild nativeLabel={false}>
        <div>Show practice from</div>
      </FieldLabel>
      <DatePicker
        mode="range"
        title="Show practice from"
        value={range}
        onValueChange={setRange}
        presets={presets}
        calendarProps={{ disabled: { after: today }, endMonth: today }}
      />
    </Field>
  );
};
