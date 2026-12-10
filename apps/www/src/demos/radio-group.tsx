import { Radio, RadioGroup } from "@/components/ui/radio-group";

export const Demo = () => (
  <div className="flex flex-col gap-3">
    <p id="goal-label" className="font-semibold">
      Daily goal
    </p>
    <RadioGroup defaultValue="regular" aria-labelledby="goal-label">
      <label className="flex items-center gap-3 font-semibold">
        <Radio value="casual" /> Casual, 5 minutes
      </label>
      <label className="flex items-center gap-3 font-semibold">
        <Radio value="regular" /> Regular, 10 minutes
      </label>
      <label className="flex items-center gap-3 font-semibold">
        <Radio value="serious" /> Serious, 20 minutes
      </label>
    </RadioGroup>
  </div>
);
