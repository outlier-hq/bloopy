import { Rating } from "@/components/ui/rating";

export const Demo = () => (
  <div className="flex flex-col items-center gap-2">
    <Rating readOnly value={4.3} />
    <p className="text-muted-foreground font-semibold">
      4.3 from 1,284 learners
    </p>
    <Rating readOnly value={3.5} size="sm" className="mt-4" />
  </div>
);
