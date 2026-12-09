import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { PasswordInput } from "@/components/ui/input-group";

export const Demo = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Password</FieldLabel>
    <PasswordInput
      autoComplete="new-password"
      minLength={8}
      required
      defaultValue="bloop1234"
    />
    <FieldDescription>At least 8 characters.</FieldDescription>
    <FieldError match="tooShort">Use at least 8 characters.</FieldError>
  </Field>
);
