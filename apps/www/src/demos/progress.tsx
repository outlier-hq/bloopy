import { Progress } from "@/components/ui/progress";

export const Demo = () => (
  <div className="flex w-full max-w-sm flex-col gap-5">
    <Progress value={30} label="Lesson" showValue />
    <Progress value={65} tone="success" label="Unit 2" showValue />
    <Progress value={80} tone="xp" aria-label="Daily XP" />
    <Progress value={45} tone="streak" aria-label="Weekly streak" />
  </div>
);
