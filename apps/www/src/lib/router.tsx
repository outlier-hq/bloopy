import { useSyncExternalStore } from "react";
import type { ComponentProps, MouseEvent } from "react";

/* A tiny router for a static site. Paths are written without the base path, such as "/docs". */

const base = import.meta.env.BASE_URL.replace(/\/$/u, "");

const subscribe = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);

  return () => {
    window.removeEventListener("popstate", onChange);
  };
};

const currentPath = () => {
  const path = window.location.pathname.slice(base.length).replace(/\/$/u, "");

  return path === "" ? "/" : path;
};

/** The current path, without the base path and the trailing slash. */
export const usePath = () => useSyncExternalStore(subscribe, currentPath);

/** The full URL path of a site path, with the base path. */
const href = (to: string) => (to.startsWith("#") ? to : `${base}${to}`);

/** Goes to a page of this site without a reload. */
export const navigate = (to: string) => {
  window.history.pushState(null, "", href(to));
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0 });
};

export type LinkProps = Omit<ComponentProps<"a">, "href"> & { to: string };

/** A link to a page of this site. It changes the page without a reload. */
export const Link = ({ to, onClick, children, ...props }: LinkProps) => (
  <a
    href={href(to)}
    onClick={(event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);

      const modified =
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

      if (
        event.defaultPrevented ||
        modified ||
        event.button !== 0 ||
        to.startsWith("#")
      ) {
        return;
      }

      event.preventDefault();
      navigate(to);
    }}
    {...props}
  >
    {children}
  </a>
);
