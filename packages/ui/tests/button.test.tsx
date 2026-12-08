import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import { Button } from "../src/index.ts";

describe(Button, () => {
  afterEach(cleanup);

  it("calls onClick when pressed", async () => {
    const onClick = vi.fn<() => void>();
    render(<Button onClick={onClick}>Bloop</Button>);

    await userEvent.click(screen.getByRole("button", { name: "Bloop" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("keeps custom classes", () => {
    render(<Button className="w-full">Bloop</Button>);

    expect(screen.getByRole("button").className).toContain("w-full");
  });
});
