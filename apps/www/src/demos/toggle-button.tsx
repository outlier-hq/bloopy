import { ToggleButton } from "@/components/ui/toggle-button";

// Outline icons: an on ToggleButton fills them in.
const Heart = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 20s-8-5-8-10.6A4.5 4.5 0 0 1 12 6.8a4.5 4.5 0 0 1 8 2.6C20 15 12 20 12 20Z" />
  </svg>
);

const Bell = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z" />
    <path d="M10 21h4" />
  </svg>
);

export const Demo = () => (
  <div className="flex flex-wrap items-center justify-center gap-4">
    <ToggleButton aria-label="Favorite" size="icon" defaultPressed>
      <Heart />
    </ToggleButton>
    <ToggleButton aria-label="Favorite" size="icon-lg" tone="destructive">
      <Heart />
    </ToggleButton>
    <ToggleButton tone="info">
      <Bell />
      Remind me
    </ToggleButton>
  </div>
);
