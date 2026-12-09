import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/ui/autocomplete";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";

const cities = [
  "Amsterdam",
  "Bandung",
  "Bangkok",
  "Barcelona",
  "Berlin",
  "Bogotá",
  "Buenos Aires",
  "Cairo",
  "Cape Town",
  "Jakarta",
  "Lagos",
  "Lima",
  "Lisbon",
  "London",
  "Melbourne",
  "Mexico City",
  "Nairobi",
  "Osaka",
  "Paris",
  "São Paulo",
  "Seoul",
  "Surabaya",
  "Sydney",
  "Tokyo",
  "Toronto",
];

export const Demo = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Your city</FieldLabel>
    <Autocomplete items={cities}>
      <AutocompleteInput placeholder="Start typing a city" />
      <AutocompleteContent>
        <AutocompleteEmpty>
          No city in our list matches. You can keep what you typed.
        </AutocompleteEmpty>
        <AutocompleteList>
          {(city: string) => (
            <AutocompleteItem key={city} value={city}>
              {city}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
    <FieldDescription>
      Pick a suggestion, or type a city that is not in the list.
    </FieldDescription>
  </Field>
);
