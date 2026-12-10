import { Switch } from "@/components/ui/switch";

export const Demo = () => (
  <div className="flex w-full max-w-xs flex-col gap-4">
    <label className="flex items-center justify-between gap-3 font-semibold">
      Sound effects <Switch defaultChecked />
    </label>
    <label className="flex items-center justify-between gap-3 font-semibold">
      Haptics <Switch />
    </label>
    <label className="text-muted-foreground flex items-center justify-between gap-3 font-semibold">
      Dark mode <Switch disabled />
    </label>
  </div>
);
