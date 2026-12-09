import { Card } from "@/components/ui/card";
import {
  Stat,
  StatChange,
  StatGroup,
  StatLabel,
  StatValue,
} from "@/components/ui/stat";

export const Demo = () => (
  <Card className="w-full max-w-md">
    <StatGroup className="gap-5">
      <Stat variant="plain">
        <StatLabel>Learners</StatLabel>
        <StatValue>8,204</StatValue>
        <StatChange trend="up">+320</StatChange>
      </Stat>
      <Stat variant="plain">
        <StatLabel>Lessons done</StatLabel>
        <StatValue>51.3k</StatValue>
        <StatChange trend="up">+8%</StatChange>
      </Stat>
      <Stat variant="plain">
        <StatLabel>Quit early</StatLabel>
        <StatValue>4.1%</StatValue>
        <StatChange trend="down" tone="success">
          -0.6%
        </StatChange>
      </Stat>
    </StatGroup>
  </Card>
);
