import { Button } from "@/components/ui/button";
import { DateField } from "@/components/ui/date-field";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Form } from "@/components/ui/form";

/* Today as `YYYY-MM-DD`, so nobody is born in the future. */
const today = new Date().toLocaleDateString("sv");

export const Demo = () => (
  <Form className="w-full max-w-sm">
    <Field name="birthday">
      <FieldLabel>Date of birth</FieldLabel>
      <FieldDescription>
        We use it to pick lessons for your age.
      </FieldDescription>
      <DateField autoComplete="bday" min="1900-01-01" max={today} required />
      <FieldError match="valueMissing">Enter your date of birth.</FieldError>
      <FieldError match="customError" />
    </Field>
    <Button type="submit" block>
      Continue
    </Button>
  </Form>
);
