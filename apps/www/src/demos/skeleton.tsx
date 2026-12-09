import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const Demo = () => (
  <div className="w-full max-w-sm">
    <output className="sr-only">Loading your lesson</output>
    <Card aria-busy="true" className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <Skeleton className="size-14 shrink-0 rounded-full" />
        <div className="flex flex-1 flex-col gap-2.5">
          <Skeleton className="h-5 w-3/4 rounded-full" />
          <Skeleton className="h-4 w-1/2 rounded-full" />
        </div>
      </div>
      <Skeleton className="h-28 rounded-xl" />
      <Skeleton className="h-12 rounded-lg" />
    </Card>
  </div>
);
