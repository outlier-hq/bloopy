import { Button } from "@/components/ui/button";

export const Demo = () => (
  <div className="flex flex-wrap justify-center gap-4">
    <Button>Continue</Button>
    <Button variant="secondary">Skip</Button>
    <Button variant="soft">Hint</Button>
    <Button variant="success">Check</Button>
    <Button variant="warning">Boost</Button>
    <Button variant="info">Practice</Button>
    <Button variant="destructive">Quit</Button>
    <Button variant="ghost">Later</Button>
    <Button disabled>Locked</Button>
  </div>
);
