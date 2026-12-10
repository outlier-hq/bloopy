import { Separator as BaseSeparator } from "@base-ui/react/separator";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

/**
 * The classes of a separator: a thick, round line in the border color. It reads its orientation
 * from `data-orientation`, which Base UI sets. Use them for a separator from another Base UI part,
 * such as `Toolbar.Separator`.
 */
export const separatorStyles =
  "bg-border shrink-0 rounded-full data-[orientation=horizontal]:h-0.5 data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:self-stretch";

export type SeparatorProps = Omit<
  ComponentProps<typeof BaseSeparator>,
  "className"
> & {
  className?: string;
};

/**
 * A round line between groups of content. It is horizontal by default. A vertical separator
 * stretches to the height of a flex row; elsewhere, give it a height, such as `h-6`.
 */
export const Separator = definePart(
  "Separator",
  ({ className, orientation = "horizontal", ...props }: SeparatorProps) => (
    <BaseSeparator
      orientation={orientation}
      className={cn(separatorStyles, className)}
      {...props}
    />
  )
);
