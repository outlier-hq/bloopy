import { Checkbox } from "@/components/ui/checkbox";

export const Demo = () => (
  <div className="flex flex-col gap-4">
    <label className="flex items-center gap-3 font-semibold">
      <Checkbox defaultChecked /> Daily reminder
    </label>
    <label className="flex items-center gap-3 font-semibold">
      <Checkbox /> Weekly recap email
    </label>
    <label className="text-muted-foreground flex items-center gap-3 font-semibold">
      <Checkbox disabled /> Friend requests (coming soon)
    </label>
  </div>
);
