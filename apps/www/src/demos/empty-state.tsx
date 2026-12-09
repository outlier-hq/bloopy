import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateArt,
  EmptyStateDescription,
  EmptyStateTitle,
} from "@/components/ui/empty-state";

export const Demo = () => (
  <Card className="w-full max-w-md p-0">
    <EmptyState>
      <EmptyStateArt />
      <EmptyStateTitle>No friends yet</EmptyStateTitle>
      <EmptyStateDescription>
        Learning is more fun together. Add a friend to compare streaks.
      </EmptyStateDescription>
      <EmptyStateActions>
        <Button>Find friends</Button>
        <Button variant="ghost">Maybe later</Button>
      </EmptyStateActions>
    </EmptyState>
  </Card>
);
