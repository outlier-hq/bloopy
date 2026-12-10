import { Avatar } from "@/components/ui/avatar";
import { AvatarGroup } from "@/components/ui/avatar-group";
import { Card } from "@/components/ui/card";

const friends = [
  "Ada Lovelace",
  "Grace Hopper",
  "Alan Turing",
  "Mae Jemison",
  "Carl Sagan",
];

export const Demo = () => (
  <div className="flex w-full max-w-sm flex-col items-center gap-6">
    <Card className="w-full flex-row items-center gap-3 p-4">
      <AvatarGroup label="5 friends are learning Spanish" max={3}>
        {friends.map((name) => (
          <Avatar key={name} name={name} />
        ))}
      </AvatarGroup>
      <p className="text-sm font-semibold text-pretty">
        5 friends are learning Spanish
      </p>
    </Card>
    <AvatarGroup
      label="1,204 people joined this week"
      size="lg"
      max={3}
      total={1204}
      className="[--avatar-ring:var(--background)]"
    >
      {friends.slice(0, 3).map((name) => (
        <Avatar key={name} name={name} />
      ))}
    </AvatarGroup>
  </div>
);
