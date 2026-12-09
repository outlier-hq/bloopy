import { DirectionProvider as BaseDirectionProvider } from "@base-ui/react/direction-provider";
import type { TextDirection } from "@base-ui/react/direction-provider";
import type { ReactNode } from "react";

export type Direction = TextDirection;

export interface DirectionProviderProps {
  /** The reading direction: `"ltr"` for English, `"rtl"` for Arabic, Hebrew, Persian, or Urdu. */
  direction?: Direction;
  children?: ReactNode;
}

/**
 * Tells Bloopy components which way text reads, so arrow keys, sliders, and popups go the right
 * way. It does not change the page itself: also set the same `dir` on the `html` element, which
 * mirrors the layout and reaches popups that render outside your app.
 */
export const DirectionProvider = ({
  direction = "ltr",
  children,
}: DirectionProviderProps) => (
  <BaseDirectionProvider direction={direction}>
    {children}
  </BaseDirectionProvider>
);

/** The reading direction from the nearest DirectionProvider. It is `"ltr"` without one. */
export { useDirection } from "@base-ui/react/direction-provider";
