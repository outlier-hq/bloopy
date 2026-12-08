import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
} from "@/components/ui/field";

export const Demo = () => (
  <form
    className="flex w-full max-w-sm flex-col gap-5"
    onSubmit={(event) => {
      event.preventDefault();
    }}
  >
    <Field>
      <FieldLabel>Display name</FieldLabel>
      <Input placeholder="Bloop" autoComplete="nickname" />
      <FieldDescription>Friends see this on the leaderboard.</FieldDescription>
    </Field>
    <Field>
      <FieldLabel>Email</FieldLabel>
      <Input
        type="email"
        required
        placeholder="you@example.com"
        autoComplete="email"
      />
      <FieldError match="valueMissing">
        Enter your email to save your streak.
      </FieldError>
      <FieldError match="typeMismatch">That email is missing an @.</FieldError>
    </Field>
    <Button type="submit" block>
      Save
    </Button>
  </form>
);
