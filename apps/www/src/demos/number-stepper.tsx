import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { NumberStepper } from "@/components/ui/number-stepper";

export const Demo = () => (
  <div className="flex w-full max-w-sm flex-col gap-6">
    <Field>
      <FieldLabel>Lessons a day</FieldLabel>
      <NumberStepper defaultValue={3} min={1} max={10} />
      <FieldDescription>
        From 1 to 10. Hold a button to go faster.
      </FieldDescription>
    </Field>
    <Field disabled>
      <FieldLabel>Streak freezes</FieldLabel>
      <NumberStepper defaultValue={0} />
      <FieldDescription>Unlocks at level 5.</FieldDescription>
    </Field>
  </div>
);
