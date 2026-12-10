import { Suspense, lazy, useEffect, useRef, useState } from "react";

import { Button, IconButton } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

import { navigate } from "../lib/router.tsx";
import { SearchIcon } from "./icons.tsx";

/* The site renders only in the browser, so it can read the platform once. */
const shortcut = /Mac|iPhone|iPad/u.test(navigator.userAgent) ? "⌘K" : "Ctrl K";

/** Whether a key press happened while the person types, so "/" must not open search. */
const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ["INPUT", "SELECT", "TEXTAREA"].includes(target.tagName));

const loadResults = async () => await import("./search-results.tsx");

/* The results load in their own chunk, so the first page load stays small. */
const SearchResults = lazy(async () => {
  const { SearchResults: Results } = await loadResults();

  return { default: Results };
});

const Kbd = ({ children }: { children: string }) => (
  <kbd className="border-border bg-card text-muted-foreground rounded-md border-2 border-b-4 px-1.5 font-mono text-xs font-semibold">
    {children}
  </kbd>
);

/**
 * Docs search: a button in the header, Cmd+K or Ctrl+K, and "/". It opens a dialog near the top
 * of the screen, so the on-screen keyboard of a phone does not cover the input.
 */
export const SiteSearch = () => {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Load the results early, so the dialog opens with them.
    void loadResults();

    const onKeyDown = (event: KeyboardEvent) => {
      // A demo on the page can take a key first, as the command palette demo takes Ctrl K.
      if (event.defaultPrevented) {
        return;
      }

      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      } else if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !isTyping(event.target)
      ) {
        event.preventDefault();
        setOpen(true);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <IconButton
        aria-label="Search the docs"
        aria-keyshortcuts="Meta+K Control+K /"
        variant="ghost"
        size="sm"
        className="lg:hidden"
        onClick={() => {
          setOpen(true);
        }}
      >
        <SearchIcon />
      </IconButton>
      <Button
        variant="secondary"
        size="sm"
        aria-keyshortcuts="Meta+K Control+K /"
        className="text-muted-foreground hidden w-48 justify-start lg:inline-flex"
        onClick={() => {
          setOpen(true);
        }}
      >
        <SearchIcon />
        Search
        <span className="ms-auto">
          <Kbd>{shortcut}</Kbd>
        </span>
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          initialFocus={input}
          className="mt-0 max-h-[calc(100dvh-2rem)] max-w-xl gap-3 self-start sm:mt-[10dvh] sm:max-h-[min(40rem,80dvh)]"
        >
          <DialogTitle>Search the docs</DialogTitle>
          <Suspense fallback={<div className="h-12" />}>
            <SearchResults
              inputRef={input}
              onPick={(to) => {
                setOpen(false);
                navigate(to);
              }}
            />
          </Suspense>
          <p className="text-muted-foreground hidden items-center gap-2 text-xs font-semibold sm:flex">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd> to move <Kbd>Enter</Kbd> to open <Kbd>Esc</Kbd> to
            close
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
};
