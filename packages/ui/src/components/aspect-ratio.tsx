"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

export type AspectRatioProps = useRender.ComponentProps<"div"> & {
  /** The width divided by the height, such as `16 / 9` for video or `1` for a square. */
  ratio?: number;
};

/**
 * A box that keeps its shape as its width changes, for pictures, video, and lesson thumbnails.
 * The element inside fills the box, and a picture or a video is cropped to fit.
 */
export const AspectRatio = definePart(
  "AspectRatio",
  ({ ratio = 1, className, render, ...props }: AspectRatioProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "relative w-full overflow-hidden *:size-full *:object-cover",
            className
          ),
          style: { aspectRatio: ratio },
        },
        props
      ),
      render,
      // Sets `data-slot`.
      state: { slot: "aspect-ratio" },
    })
);
