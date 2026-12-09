import { Rating } from "@/components/ui/rating";

import { HeartIcon } from "../components/icons.tsx";

export const Demo = () => (
  <div className="flex flex-col items-center gap-3">
    <p id="fun-label" className="font-display text-xl font-semibold">
      How fun was it?
    </p>
    <Rating
      aria-labelledby="fun-label"
      defaultValue={4}
      icon={
        <HeartIcon
          stroke="var(--rating-stroke)"
          strokeWidth={2}
          strokeLinejoin="round"
        />
      }
      getItemLabel={(value) => (value === 1 ? "1 heart" : `${value} hearts`)}
      className="[--rating-edge:var(--heart-edge)] [--rating-fill:var(--heart)]"
    />
  </div>
);
