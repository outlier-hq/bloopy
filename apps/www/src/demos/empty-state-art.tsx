import { Button } from "@/components/ui/button";
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateArt,
  EmptyStateDescription,
  EmptyStateTitle,
} from "@/components/ui/empty-state";

import { TrophyIcon } from "../components/icons.tsx";

export const Demo = () => (
  <div className="grid w-full gap-6 sm:grid-cols-2">
    <EmptyState className="py-6">
      <EmptyStateArt mood="sad" color="sky" />
      <EmptyStateTitle>We could not load your lessons</EmptyStateTitle>
      <EmptyStateDescription>
        Check your connection, then try again.
      </EmptyStateDescription>
      <EmptyStateActions>
        <Button variant="secondary">Try again</Button>
      </EmptyStateActions>
    </EmptyState>
    <EmptyState className="py-6">
      <EmptyStateArt>
        <span className="bg-xp-soft text-xp-ink flex size-24 items-center justify-center rounded-full [&_svg]:size-12">
          <TrophyIcon aria-hidden="true" />
        </span>
      </EmptyStateArt>
      <EmptyStateTitle>No medals yet</EmptyStateTitle>
      <EmptyStateDescription>
        Finish your first lesson to win one.
      </EmptyStateDescription>
    </EmptyState>
  </div>
);
