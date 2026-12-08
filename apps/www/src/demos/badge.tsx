import { Badge } from "@/components/ui/badge";

export const Demo = () => (
  <div className="flex flex-col items-center gap-4">
    <div className="flex flex-wrap justify-center gap-2">
      <Badge>New</Badge>
      <Badge tone="success">Correct</Badge>
      <Badge tone="warning">2 left</Badge>
      <Badge tone="info">Beta</Badge>
      <Badge tone="destructive">Missed</Badge>
      <Badge tone="neutral">Draft</Badge>
    </div>
    <div className="flex flex-wrap justify-center gap-2">
      <Badge variant="solid">Level 4</Badge>
      <Badge variant="solid" tone="xp">
        +20 XP
      </Badge>
      <Badge variant="solid" tone="streak">
        7 days
      </Badge>
      <Badge variant="solid" tone="destructive">
        3
      </Badge>
    </div>
  </div>
);
