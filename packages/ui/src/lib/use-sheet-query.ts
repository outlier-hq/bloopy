"use client";

import { useSyncExternalStore } from "react";

/* A phone: a narrow screen, or a touch screen turned on its side. */
const sheetQuery =
  "(max-width: 639px), (pointer: coarse) and (max-height: 500px)";

const subscribeToSheetQuery = (onChange: () => void) => {
  const query = window.matchMedia(sheetQuery);
  query.addEventListener("change", onChange);

  return () => {
    query.removeEventListener("change", onChange);
  };
};

const getSheetQuery = () => window.matchMedia(sheetQuery).matches;

/* The server cannot know the screen, so it renders the desktop look. */
const getServerSheetQuery = () => false;

const subscribeToNothing = () => () => {
  // A component with a fixed look does not watch the screen.
};

/**
 * Whether the screen is a phone: narrower than 640px, or a touch screen shorter than 500px.
 * Components that show a bottom sheet on phones, such as `Menu`, use it to pick their look.
 * It watches the screen only when `watch` is true, and returns `false` on the server.
 */
export const useSheetQuery = (watch = true) =>
  useSyncExternalStore(
    watch ? subscribeToSheetQuery : subscribeToNothing,
    watch ? getSheetQuery : getServerSheetQuery,
    getServerSheetQuery
  );
