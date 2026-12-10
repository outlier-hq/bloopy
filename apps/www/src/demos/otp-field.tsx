import { useState } from "react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { OtpField } from "@/components/ui/otp-field";

// A real app checks the code on its server.
const rightCode = "123456";

export const Demo = () => {
  const [wrong, setWrong] = useState(false);
  const [done, setDone] = useState(false);

  return (
    <Field invalid={wrong} className="w-full max-w-sm">
      <FieldLabel>Sign-in code</FieldLabel>
      <FieldDescription>
        We sent 6 digits to your email. Try 123456.
      </FieldDescription>
      <OtpField
        length={6}
        onValueChange={() => {
          // Clear the error as people fix the code, so the next wrong code shakes again.
          setWrong(false);
          setDone(false);
        }}
        onValueComplete={(code) => {
          setWrong(code !== rightCode);
          setDone(code === rightCode);
        }}
      />
      <FieldError match={wrong}>
        That code did not work. Check it and try again.
      </FieldError>
      {done ? (
        <p className="text-success-ink text-sm font-semibold">
          You are in. Welcome back!
        </p>
      ) : null}
    </Field>
  );
};
