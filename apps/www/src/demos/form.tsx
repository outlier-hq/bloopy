import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
} from "@/components/ui/field";
import { Form } from "@/components/ui/form";
import { PasswordInput } from "@/components/ui/input-group";

type Errors = Record<string, string>;

// A stand-in for your server. It rejects one username, as a real sign-up would.
const signUp = async (username: string): Promise<Errors> => {
  // oxlint-disable-next-line promise/avoid-new -- A timer has no promise API in the browser.
  await new Promise((resolve) => {
    setTimeout(resolve, 600);
  });

  return username === "bloop"
    ? { username: "That username is taken. Try another one." }
    : {};
};

export const Demo = () => {
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (username: string) => {
    setSaving(true);
    setDone(false);
    const result = await signUp(username);
    setErrors(result);
    setDone(Object.keys(result).length === 0);
    setSaving(false);
  };

  return (
    <Form
      className="max-w-sm"
      errors={errors}
      onFormSubmit={(values) => {
        void submit(String(values.username));
      }}
    >
      <Field name="username">
        <FieldLabel>Username</FieldLabel>
        <Input required autoComplete="username" defaultValue="bloop" />
        <FieldDescription>
          Friends find you by this name. &ldquo;bloop&rdquo; is taken.
        </FieldDescription>
        <FieldError match="valueMissing">Pick a username.</FieldError>
        <FieldError />
      </Field>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
        />
        <FieldError match="valueMissing">
          Enter your email to save your streak.
        </FieldError>
        <FieldError match="typeMismatch">
          That email is missing an @.
        </FieldError>
      </Field>
      <Field name="password">
        <FieldLabel>Password</FieldLabel>
        <PasswordInput required minLength={8} autoComplete="new-password" />
        <FieldError match="valueMissing">Choose a password.</FieldError>
        <FieldError match="tooShort">Use at least 8 characters.</FieldError>
      </Field>
      <Button type="submit" block disabled={saving}>
        {saving ? "Creating your account…" : "Create account"}
      </Button>
      <output className="text-success-ink text-sm font-bold empty:hidden">
        {done ? "Welcome aboard! Your account is ready." : null}
      </output>
    </Form>
  );
};
