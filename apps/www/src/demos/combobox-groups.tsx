import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

interface Course {
  value: string;
  items: string[];
}

const courses: Course[] = [
  {
    items: ["French", "German", "Italian", "Portuguese", "Spanish"],
    value: "Europe",
  },
  {
    items: ["Hindi", "Indonesian", "Japanese", "Korean", "Mandarin"],
    value: "Asia",
  },
  { items: ["Swahili", "Yoruba", "Zulu"], value: "Africa" },
];

export const Demo = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Next course</FieldLabel>
    <Combobox items={courses}>
      <ComboboxInput placeholder="Search for a language" />
      <ComboboxContent>
        <ComboboxEmpty>We don&apos;t teach that one yet.</ComboboxEmpty>
        <ComboboxList>
          {(group: Course, index: number) => (
            <ComboboxGroup key={group.value} items={group.items}>
              {index > 0 && <ComboboxSeparator />}
              <ComboboxGroupLabel>{group.value}</ComboboxGroupLabel>
              <ComboboxCollection>
                {(language: string) => (
                  <ComboboxItem key={language} value={language}>
                    {language}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  </Field>
);
