import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

const topics = [
  "Animals",
  "Art",
  "Cooking",
  "Dinosaurs",
  "Football",
  "Gardening",
  "History",
  "Music",
  "Outer space",
  "Robots",
  "Science",
  "Travel",
];

export const Demo = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Topics you like</FieldLabel>
    <Combobox items={topics} multiple defaultValue={["Dinosaurs", "Music"]}>
      <ComboboxChips>
        <ComboboxValue>
          {(value: string[]) =>
            value.map((topic) => (
              <ComboboxChip key={topic}>{topic}</ComboboxChip>
            ))
          }
        </ComboboxValue>
        <ComboboxChipsInput placeholder="Add a topic" />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxEmpty>No topic matches that yet.</ComboboxEmpty>
        <ComboboxList>
          {(topic: string) => (
            <ComboboxItem key={topic} value={topic}>
              {topic}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  </Field>
);
