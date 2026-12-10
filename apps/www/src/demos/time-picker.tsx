import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { TimePicker } from "@/components/ui/time-picker";

export const Demo = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel asChild nativeLabel={false}>
      <div>Daily reminder</div>
    </FieldLabel>
    <TimePicker title="Daily reminder" defaultValue="08:30" minuteStep={5} />
    <FieldDescription>
      We nudge you at this time to keep your streak.
    </FieldDescription>
  </Field>
);
