import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

export const Demo = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Daily reminder</FieldLabel>
    <NativeSelect defaultValue="">
      <NativeSelectOption value="" disabled>
        Pick a time
      </NativeSelectOption>
      <NativeSelectOption value="morning">Morning, 8:00</NativeSelectOption>
      <NativeSelectOption value="noon">Lunch, 12:30</NativeSelectOption>
      <NativeSelectOption value="evening">Evening, 19:00</NativeSelectOption>
      <NativeSelectOption value="night">Before bed, 22:00</NativeSelectOption>
    </NativeSelect>
    <FieldDescription>
      On a phone, this opens the phone&rsquo;s own picker.
    </FieldDescription>
  </Field>
);
