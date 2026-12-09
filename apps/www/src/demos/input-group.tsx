import { IconButton } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

const CopyIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="8" y="8" width="12" height="12" rx="3" />
    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
  </svg>
);

export const Demo = () => (
  <div className="flex w-full max-w-sm flex-col gap-5">
    <Field>
      <FieldLabel>Username</FieldLabel>
      <InputGroup>
        <InputGroupAddon>@</InputGroupAddon>
        <InputGroupInput placeholder="bloop" autoComplete="username" />
      </InputGroup>
      <FieldDescription>Friends find you by this name.</FieldDescription>
    </Field>
    <Field>
      <FieldLabel>Daily goal</FieldLabel>
      <InputGroup>
        <InputGroupInput type="number" inputMode="numeric" defaultValue={20} />
        <InputGroupAddon>minutes</InputGroupAddon>
      </InputGroup>
    </Field>
    <Field>
      <FieldLabel>Invite link</FieldLabel>
      <InputGroup>
        <InputGroupInput readOnly defaultValue="bloopy.app/join/x7k2" />
        <InputGroupAddon>
          <IconButton
            size="sm"
            variant="soft"
            aria-label="Copy invite link"
            onClick={() => {
              void navigator.clipboard.writeText("bloopy.app/join/x7k2");
            }}
          >
            <CopyIcon />
          </IconButton>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  </div>
);
