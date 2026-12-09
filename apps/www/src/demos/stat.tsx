import { NumberTicker } from "@/components/ui/number-ticker";
import {
  Stat,
  StatChange,
  StatGroup,
  StatLabel,
  StatValue,
} from "@/components/ui/stat";
import { Flame } from "@/components/ui/streak";

import { BoltIcon, StarIcon, TrophyIcon } from "../components/icons.tsx";

export const Demo = () => (
  <StatGroup className="w-full max-w-md">
    <Stat icon={<Flame />} tone="streak">
      <StatLabel>Day streak</StatLabel>
      <StatValue>
        <NumberTicker value={42} />
      </StatValue>
    </Stat>
    <Stat icon={<BoltIcon />} tone="xp">
      <StatLabel>Total XP</StatLabel>
      <StatValue>
        <NumberTicker value={12_480} />
      </StatValue>
      <StatChange trend="up">+12% this week</StatChange>
    </Stat>
    <Stat icon={<TrophyIcon />} tone="info">
      <StatLabel>League</StatLabel>
      <StatValue>Ruby</StatValue>
    </Stat>
    <Stat icon={<StarIcon />}>
      <StatLabel>Mistakes</StatLabel>
      <StatValue>
        <NumberTicker value={6} />
      </StatValue>
      <StatChange trend="down" tone="success">
        -4 this week
      </StatChange>
    </Stat>
  </StatGroup>
);
