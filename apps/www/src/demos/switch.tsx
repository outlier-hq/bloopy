import { Switch } from "@/components/ui/switch";

export const Demo = () => (
  <div className="flex w-full max-w-xs flex-col gap-4">
    <label className="flex items-center justify-between gap-3 font-bold">
      Sound effects <Switch defaultChecked />
    </label>
    <label className="flex items-center justify-between gap-3 font-bold">
      Haptics <Switch />
    </label>
    <label className="text-muted-foreground flex items-center justify-between gap-3 font-bold">
      Dark mode <Switch disabled />
    </label>
  </div>
);
