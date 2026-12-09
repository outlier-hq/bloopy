import { CopyButton } from "@/components/ui/copy-button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

const link = "https://bloopy.app/join/ada";

export const Demo = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Your invite link</FieldLabel>
    <InputGroup>
      <InputGroupInput readOnly value={link} dir="ltr" />
      <InputGroupAddon>
        <CopyButton
          value={link}
          size="icon-sm"
          variant="soft"
          label="Copy link"
          className="size-9"
        />
      </InputGroupAddon>
    </InputGroup>
    <FieldDescription>
      Anyone with the link can join your class.
    </FieldDescription>
  </Field>
);
