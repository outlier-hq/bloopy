import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const languages = [
  { label: "Spanish", value: "es" },
  { label: "French", value: "fr" },
  { label: "Japanese", value: "ja" },
  { label: "Korean", value: "ko" },
  { label: "Portuguese", value: "pt" },
  { label: "Indonesian", value: "id" },
  { label: "Esperanto (coming soon)", value: "eo", disabled: true },
];

export const Demo = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel asChild nativeLabel={false}>
      <div>I want to learn</div>
    </FieldLabel>
    <Select items={languages}>
      <SelectTrigger>
        <SelectValue placeholder="Pick a language" />
      </SelectTrigger>
      <SelectContent>
        {languages.map((language) => (
          <SelectItem
            key={language.value}
            value={language.value}
            disabled={language.disabled}
          >
            {language.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
    <FieldDescription>You can add more languages later.</FieldDescription>
  </Field>
);
