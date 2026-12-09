import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";

const countries = [
  "Argentina",
  "Australia",
  "Brazil",
  "Canada",
  "Chile",
  "Egypt",
  "France",
  "Germany",
  "Ghana",
  "India",
  "Indonesia",
  "Italy",
  "Japan",
  "Kenya",
  "Mexico",
  "Morocco",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "Norway",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "South Korea",
  "Spain",
  "Sweden",
  "Thailand",
  "Turkey",
  "United Kingdom",
  "United States",
  "Vietnam",
];

export const Demo = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Where do you live?</FieldLabel>
    <Combobox items={countries}>
      <ComboboxInput placeholder="Search for a country" />
      <ComboboxContent>
        <ComboboxEmpty>
          No country matches that. Try another spelling.
        </ComboboxEmpty>
        <ComboboxList>
          {(country: string) => (
            <ComboboxItem key={country} value={country}>
              {country}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
    <FieldDescription>We use it to pick your leaderboard.</FieldDescription>
  </Field>
);
