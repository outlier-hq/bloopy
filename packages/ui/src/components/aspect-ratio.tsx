import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";

export type AspectRatioProps = ComponentProps<"div"> & {
  /** The width divided by the height, such as `16 / 9` for video or `1` for a square. */
  ratio?: number;
};

/**
 * A box that keeps its shape as its width changes, for pictures, video, and lesson thumbnails.
 * The element inside fills the box, and a picture or a video is cropped to fit.
 */
export const AspectRatio = ({
  ratio = 1,
  className,
  style,
  ...props
}: AspectRatioProps) => (
  <div
    data-slot="aspect-ratio"
    className={cn(
      "relative w-full overflow-hidden *:size-full *:object-cover",
      className
    )}
    style={{ aspectRatio: ratio, ...style }}
    {...props}
  />
);
