import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Form } from "@/components/ui/form";
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select";

const timeZones = [
  {
    region: "Africa",
    zones: ["Africa/Cairo", "Africa/Lagos", "Africa/Nairobi"],
  },
  {
    region: "Americas",
    zones: ["America/Bogota", "America/Mexico_City", "America/Toronto"],
  },
  {
    region: "Asia",
    zones: ["Asia/Jakarta", "Asia/Seoul", "Asia/Tokyo"],
  },
  {
    region: "Europe",
    zones: ["Europe/Berlin", "Europe/Lisbon", "Europe/London"],
  },
];

const cityOf = (zone: string) =>
  (zone.split("/").at(-1) ?? zone).replaceAll("_", " ");

export const Demo = () => {
  const [saved, setSaved] = useState("");

  return (
    <Form
      className="max-w-sm"
      onFormSubmit={(values) => {
        setSaved(cityOf(String(values.timeZone)));
      }}
    >
      <Field name="timeZone">
        <FieldLabel>Time zone</FieldLabel>
        <NativeSelect required defaultValue="">
          <NativeSelectOption value="" disabled>
            Pick your time zone
          </NativeSelectOption>
          {timeZones.map(({ region, zones }) => (
            <NativeSelectOptGroup key={region} label={region}>
              {zones.map((zone) => (
                <NativeSelectOption key={zone} value={zone}>
                  {cityOf(zone)}
                </NativeSelectOption>
              ))}
            </NativeSelectOptGroup>
          ))}
        </NativeSelect>
        <FieldError match="valueMissing">
          Pick a time zone, so your streak resets at your midnight.
        </FieldError>
      </Field>
      <Button type="submit" block>
        Save
      </Button>
      <output className="text-success-ink text-sm font-semibold empty:hidden">
        {saved === ""
          ? null
          : `Saved. Your day now ends at midnight in ${saved}.`}
      </output>
    </Form>
  );
};
