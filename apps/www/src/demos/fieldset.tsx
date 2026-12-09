import { Field, FieldLabel, Input } from "@/components/ui/field";
import { Fieldset, FieldsetLegend } from "@/components/ui/fieldset";

export const Demo = () => (
  <Fieldset className="w-full max-w-sm">
    <FieldsetLegend>Where should we send your prize?</FieldsetLegend>
    <Field>
      <FieldLabel>Street</FieldLabel>
      <Input autoComplete="street-address" />
    </Field>
    <div className="flex gap-3">
      <Field className="flex-1">
        <FieldLabel>City</FieldLabel>
        <Input autoComplete="address-level2" />
      </Field>
      <Field className="w-28">
        <FieldLabel>Postcode</FieldLabel>
        <Input autoComplete="postal-code" />
      </Field>
    </div>
  </Fieldset>
);
