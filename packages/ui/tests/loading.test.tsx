import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vite-plus/test";

import { Skeleton, Spinner } from "../src/index.ts";

describe("loading states", () => {
  afterEach(() => {
    cleanup();
  });

  it("gives a spinner the status role and a label", () => {
    render(<Spinner />);

    const status = screen.getByRole("status");

    expect(status.textContent).toBe("Loading");
  });

  it("takes a custom spinner label", () => {
    render(<Spinner label="Saving your streak" />);

    expect(screen.getByRole("status").textContent).toBe("Saving your streak");
  });

  it("hides skeletons from screen readers and stops them with reduced motion", () => {
    render(<Skeleton data-testid="line" className="h-4 w-32" />);

    const line = screen.getByTestId("line");

    expect(line.getAttribute("aria-hidden")).toBe("true");
    expect(line.className).toContain("motion-reduce:animate-none");
  });
});
