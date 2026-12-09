import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@/components/ui/preview-card";

export const Demo = () => (
  <p className="max-w-sm text-center text-base font-semibold text-pretty">
    You passed{" "}
    <PreviewCard>
      <PreviewCardTrigger href="#ada">Ada Lovelace</PreviewCardTrigger>
      <PreviewCardContent>
        <div className="flex items-center gap-3">
          <Avatar name="Ada Lovelace" size="lg" />
          <div className="flex flex-col">
            <span className="text-base font-extrabold">Ada Lovelace</span>
            <span className="text-muted-foreground text-sm font-semibold">
              Learning French and Latin
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="solid" tone="streak">
            40 days
          </Badge>
          <Badge variant="solid" tone="xp">
            2,310 XP
          </Badge>
        </div>
      </PreviewCardContent>
    </PreviewCard>{" "}
    in the Gold league this week.
  </p>
);
