import { CSPProvider } from "@base-ui/react/csp-provider";
import type { ReactElement, ReactNode } from "react";

import { FeedbackProvider } from "../lib/feedback.tsx";
import { LocaleProvider } from "../lib/locale.tsx";
import type { DeepPartial, Messages } from "../lib/locale.tsx";
import { DirectionProvider } from "./direction.tsx";
import type { Direction } from "./direction.tsx";

export interface BloopyProviderProps {
  /**
   * The reading direction: `"ltr"`, or `"rtl"` for Arabic, Hebrew, Persian, or Urdu. Also set the
   * same `dir` on the `html` element. Leave it out to keep the direction of the provider around
   * this one, or `"ltr"`.
   */
  direction?: Direction;
  /**
   * The language as a BCP 47 tag, such as `"id"` or `"pt-BR"`, for number and date formats. Also
   * set the same `lang` on the `html` element.
   */
  locale?: string;
  /** The words: a language pack, such as `idMessages`, or only the keys you want to change. */
  messages?: DeepPartial<Messages>;
  /** Plays synthesized sounds. Off by default. Let people turn it on in your settings. */
  sound?: boolean;
  /** Vibrates on devices that support it. Off by default. */
  haptics?: boolean;
  /** Sound volume from 0 to 1. */
  volume?: number;
  /**
   * The nonce of your Content Security Policy. Base UI puts it on the inline `style` and `script`
   * tags that some parts render, such as `ScrollArea` and `Select`, so a strict policy allows them.
   * Sonner, which shows toasts, adds its own stylesheet without a nonce. Allow it by its hash.
   */
  nonce?: string;
  children?: ReactNode;
}

/**
 * One provider for the whole app: the reading direction, the language, sound and haptics, and the
 * CSP nonce. Put it once around your app. It wraps `DirectionProvider`, `LocaleProvider`,
 * `FeedbackProvider`, and Base UI's `CSPProvider`, which you can still use on their own. It only
 * adds the providers whose props you pass, so an inner `BloopyProvider` changes only what it sets.
 */
export const BloopyProvider = ({
  direction,
  locale,
  messages,
  sound,
  haptics,
  volume,
  nonce,
  children,
}: BloopyProviderProps): ReactElement => {
  let content = children;

  if (sound !== undefined || haptics !== undefined || volume !== undefined) {
    content = (
      <FeedbackProvider sound={sound} haptics={haptics} volume={volume}>
        {content}
      </FeedbackProvider>
    );
  }

  // Without `locale` or `messages`, this keeps the language of the provider around it.
  let element = (
    <LocaleProvider locale={locale} messages={messages}>
      {content}
    </LocaleProvider>
  );

  if (direction !== undefined) {
    element = (
      <DirectionProvider direction={direction}>{element}</DirectionProvider>
    );
  }

  if (nonce !== undefined) {
    element = <CSPProvider nonce={nonce}>{element}</CSPProvider>;
  }

  return element;
};

/**
 * Base UI's provider for a Content Security Policy. Pass your policy's `nonce`, and Base UI puts
 * it on the inline `style` and `script` tags that `ScrollArea` and `Select` render. Without it, a
 * strict policy blocks them. `BloopyProvider` takes `nonce` and adds it for you.
 */
export { CSPProvider } from "@base-ui/react/csp-provider";

export type { CSPProviderProps } from "@base-ui/react/csp-provider";
