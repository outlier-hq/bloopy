import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Textarea,
} from "@/components/ui/field";

export const Demo = () => (
  <form
    className="flex w-full max-w-sm flex-col gap-5"
    onSubmit={(event) => {
      event.preventDefault();
    }}
  >
    <Field>
      <FieldLabel>What made you smile today?</FieldLabel>
      <Textarea placeholder="A dog in a tiny raincoat…" required />
      <FieldDescription>The box grows as you type.</FieldDescription>
      <FieldError match="valueMissing">
        Write a few words to keep your journal streak.
      </FieldError>
    </Field>
    <Button type="submit" block>
      Save entry
    </Button>
  </form>
);
