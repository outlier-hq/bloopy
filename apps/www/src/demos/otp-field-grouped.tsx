import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  OtpField,
  OtpFieldSeparator,
  OtpFieldSlot,
} from "@/components/ui/otp-field";

export const Demo = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Invite code</FieldLabel>
    <FieldDescription>Letters and numbers, from your friend.</FieldDescription>
    <OtpField length={6} validationType="alphanumeric">
      <OtpFieldSlot />
      <OtpFieldSlot />
      <OtpFieldSlot />
      <OtpFieldSeparator />
      <OtpFieldSlot />
      <OtpFieldSlot />
      <OtpFieldSlot />
    </OtpField>
  </Field>
);
