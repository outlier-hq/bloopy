import { Button, IconButton } from "@/components/ui/button";

const Heart = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 21s-8.5-5.3-8.5-11.3A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8.5 3.1C20.5 15.7 12 21 12 21Z" />
  </svg>
);

export const Demo = () => (
  <div className="flex flex-wrap items-center justify-center gap-4">
    <Button size="sm">Small</Button>
    <Button>Medium</Button>
    <Button size="lg">Large</Button>
    <IconButton aria-label="Like" size="sm" variant="secondary">
      <Heart />
    </IconButton>
    <IconButton aria-label="Like" variant="destructive">
      <Heart />
    </IconButton>
    <IconButton aria-label="Like" size="lg" variant="warning">
      <Heart />
    </IconButton>
  </div>
);
