import { DatePicker } from "@/components/ui/date-picker";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";

export const Demo = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel asChild nativeLabel={false}>
      <div>Start date</div>
    </FieldLabel>
    <DatePicker title="Start date" placeholder="Pick a start date" />
    <FieldDescription>Your first lesson unlocks on this day.</FieldDescription>
  </Field>
);
