import { useState } from "react";

import { Field, FieldLabel } from "@/components/ui/field";
import { TimePicker } from "@/components/ui/time-picker";

export const Demo = () => {
  const [bedtime, setBedtime] = useState<string | null>(null);

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel asChild nativeLabel={false}>
        <div>Quiet hours start</div>
      </FieldLabel>
      <TimePicker
        sheet
        hour12={false}
        title="Quiet hours start"
        placeholder="Pick a bedtime"
        minuteStep={15}
        value={bedtime}
        onValueChange={setBedtime}
      />
    </Field>
  );
};
