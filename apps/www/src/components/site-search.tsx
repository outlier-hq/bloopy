import { Suspense, lazy, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

import { Button, IconButton } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/field";

import { navigate } from "../lib/router.tsx";
import { SearchIcon } from "./icons.tsx";
import { SearchInput, searchInputProps } from "./search-input.tsx";

/* The site renders only in the browser, so it can read the platform once. */
const shortcut = /Mac|iPhone|iPad/u.test(navigator.userAgent) ? "⌘K" : "Ctrl K";

/** Whether a key press happened while the person types, so "/" must not open search. */
const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ["INPUT", "SELECT", "TEXTAREA"].includes(target.tagName));

const loadResults = async () => await import("./search-results.tsx");

/* A tab that was open during a deploy asks for a file that is gone. A reload gets the new one. */
const SearchUnavailable = () => (
  <p role="alert" className="font-bold">
    Search did not load. Reload the page and try again.
  </p>
);

/*
 * The results hold the text of every docs page, so they load in their own chunk, and only when
 * someone reaches for search. Most visits never open it.
 */
const SearchResults = lazy(async () => {
  try {
    const { SearchResults: Results } = await loadResults();

    return { default: Results };
  } catch {
    return { default: SearchUnavailable };
  }
});

const preloadResults = async () => {
  try {
    await loadResults();
  } catch {
    // Opening search tries again, and says so when it fails.
  }
};

/* Starts the download when the pointer or the focus reaches a search button, before the press. */
const preload = {
  onFocus: () => {
    void preloadResults();
  },
  onPointerEnter: () => {
    void preloadResults();
  },
};

/** The input and its results. Until the results load, a plain input keeps what people type. */
const SearchBox = ({
  inputRef,
  onPick,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  onPick: (to: string) => void;
}) => {
  const [query, setQuery] = useState("");

  return (
    <Suspense
      fallback={
        <SearchInput>
          <Input
            ref={inputRef}
            {...searchInputProps}
            value={query}
            onValueChange={setQuery}
          />
        </SearchInput>
      }
    >
      <SearchResults
        inputRef={inputRef}
        query={query}
        onQueryChange={setQuery}
        onPick={onPick}
      />
    </Suspense>
  );
};

const Kbd = ({ children }: { children: string }) => (
  <kbd className="border-border bg-card text-muted-foreground rounded-md border-2 border-b-4 px-1.5 font-mono text-xs font-bold">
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
        {...preload}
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
        {...preload}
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
          <SearchBox
            inputRef={input}
            onPick={(to) => {
              setOpen(false);
              navigate(to);
            }}
          />
          <p className="text-muted-foreground hidden items-center gap-2 text-xs font-bold sm:flex">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd> to move <Kbd>Enter</Kbd> to open <Kbd>Esc</Kbd> to
            close
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
};
