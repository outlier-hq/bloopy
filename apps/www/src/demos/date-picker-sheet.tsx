import { useState } from "react";

import { DatePicker } from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

const today = new Date();

export const Demo = () => {
  const [exam, setExam] = useState<Date | null>(null);

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel asChild nativeLabel={false}>
        <div>Exam day</div>
      </FieldLabel>
      <DatePicker
        sheet
        title="When is your exam?"
        value={exam}
        onValueChange={setExam}
        formatOptions={{ day: "numeric", month: "long", weekday: "long" }}
        calendarProps={{ disabled: { before: today } }}
      />
    </Field>
  );
};
