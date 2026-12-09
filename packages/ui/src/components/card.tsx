import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";

/** A raised surface that groups related content. It stands on a soft edge but does not press. */
export const Card = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    className={cn(
      // The corner radius is the radius of the controls inside plus the padding, so the corners nest.
      "chunky-static border-border bg-card text-card-foreground flex flex-col gap-4 rounded-[calc(var(--radius-lg)+1.25rem)] border-2 p-5",
      className
    )}
    {...props}
  />
);

export const CardHeader = ({ className, ...props }: ComponentProps<"div">) => (
  <div className={cn("flex flex-col gap-1", className)} {...props} />
);

export const CardTitle = ({
  className,
  children,
  ...props
}: ComponentProps<"h3">) => (
  <h3
    className={cn(
      "font-display text-xl leading-tight font-semibold text-balance",
      className
    )}
    {...props}
  >
    {children}
  </h3>
);

export const CardDescription = ({
  className,
  ...props
}: ComponentProps<"p">) => (
  <p
    className={cn(
      "text-muted-foreground text-sm font-semibold text-pretty",
      className
    )}
    {...props}
  />
);

export const CardContent = ({ className, ...props }: ComponentProps<"div">) => (
  <div className={cn("flex flex-col gap-3", className)} {...props} />
);

export const CardFooter = ({ className, ...props }: ComponentProps<"div">) => (
  <div className={cn("flex items-center gap-3", className)} {...props} />
);
