import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldCount,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
  Textarea,
} from "@/components/ui/field";
import { Form } from "@/components/ui/form";

const bioLimit = 80;

export const Demo = () => {
  const [bio, setBio] = useState("");

  return (
    <Form className="w-full max-w-sm">
      <Field name="username">
        <FieldLabel>Username</FieldLabel>
        <Input
          maxLength={15}
          defaultValue="bloop_the_owl"
          autoComplete="username"
        />
        <FieldCount />
      </Field>
      {/* No maxLength, so people can paste a long bio and then trim it. */}
      <Field
        name="bio"
        validate={() =>
          bio.length > bioLimit
            ? `Trim your bio to ${bioLimit} characters.`
            : null
        }
      >
        <FieldLabel>Bio</FieldLabel>
        <Textarea
          placeholder="What are you learning?"
          value={bio}
          onChange={(event) => {
            setBio(event.currentTarget.value);
          }}
        />
        <FieldDescription>Friends see this on your profile.</FieldDescription>
        <FieldCount max={bioLimit} />
        <FieldError />
      </Field>
      <Button type="submit" block>
        Save profile
      </Button>
    </Form>
  );
};
