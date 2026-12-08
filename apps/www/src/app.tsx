import { Button, FeedbackProvider, IconButton } from "@bloopy/ui";

const variants = [
  "primary",
  "secondary",
  "soft",
  "success",
  "warning",
  "info",
  "destructive",
  "ghost",
] as const;

const Heart = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11Z" />
  </svg>
);

/** The playground. It shows Bloopy components while they are built. */
export const App = () => (
  <FeedbackProvider sound>
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-8 px-4 py-10">
      <h1 className="font-display text-5xl font-semibold">Bloopy</h1>
      <p className="text-lg">UI that feels good to press.</p>
      <div className="flex flex-wrap gap-4">
        {variants.map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
        <Button disabled>disabled</Button>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg">Large</Button>
        <IconButton aria-label="Like" size="sm">
          <Heart />
        </IconButton>
        <IconButton aria-label="Like" variant="secondary">
          <Heart />
        </IconButton>
        <IconButton aria-label="Like" variant="success" size="lg">
          <Heart />
        </IconButton>
      </div>
      <Button block size="lg">
        Continue
      </Button>
    </main>
  </FeedbackProvider>
);
