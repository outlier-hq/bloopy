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
      <OtpFieldSlot index={0} />
      <OtpFieldSlot index={1} />
      <OtpFieldSlot index={2} />
      <OtpFieldSeparator />
      <OtpFieldSlot index={3} />
      <OtpFieldSlot index={4} />
      <OtpFieldSlot index={5} />
    </OtpField>
  </Field>
);
