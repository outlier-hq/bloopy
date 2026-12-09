import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const times = {
  morning: "7:00 in the morning",
  lunch: "12:30 at lunch",
  evening: "6:00 in the evening",
  night: "9:30 at night",
};

export const Demo = () => (
  <Select items={times} defaultValue="evening">
    <div className="flex w-full max-w-sm flex-col gap-2">
      <SelectLabel>Remind me at</SelectLabel>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
    </div>
    <SelectContent>
      <SelectGroup>
        <SelectGroupLabel>Day</SelectGroupLabel>
        <SelectItem value="morning">{times.morning}</SelectItem>
        <SelectItem value="lunch">{times.lunch}</SelectItem>
      </SelectGroup>
      <SelectSeparator />
      <SelectGroup>
        <SelectGroupLabel>Night</SelectGroupLabel>
        <SelectItem value="evening">{times.evening}</SelectItem>
        <SelectItem value="night">{times.night}</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
);
