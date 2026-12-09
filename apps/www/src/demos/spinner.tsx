import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export const Demo = () => (
  <div className="flex flex-col items-center gap-8">
    <div className="text-primary-ink flex items-center gap-8">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
    </div>
    <Button disabled>
      {/* The button text already says what is happening, so screen readers skip the spinner. */}
      <Spinner size="sm" aria-hidden="true" />
      Saving
    </Button>
  </div>
);
