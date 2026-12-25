/**
 * Runs once for each test file. The files share a page (`isolate: false` in vite.config.ts), so
 * this puts back what a file adds to it: stand-ins for browser APIs that jsdom does not have, such
 * as `scrollTo` and `navigator.vibrate`, leftover elements, and the URL hash.
 * Without it, a test could pass only because another file ran first.
 */
import { afterAll } from "vite-plus/test";

/* A few test files run without a page. */
const shared =
  typeof document === "undefined"
    ? []
    : [Element.prototype, HTMLElement.prototype, navigator];

const ownKeys = shared.map((target) => new Set(Reflect.ownKeys(target)));

afterAll(() => {
  if (typeof document === "undefined") {
    return;
  }

  for (const [index, target] of shared.entries()) {
    for (const key of Reflect.ownKeys(target)) {
      if (!ownKeys[index]?.has(key)) {
        Reflect.deleteProperty(target, key);
      }
    }
  }

  document.body.replaceChildren();
  window.history.replaceState(null, "", window.location.pathname);
});
