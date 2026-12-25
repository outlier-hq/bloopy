import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useRef, useState } from "react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import {
  Button,
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CoachMarks,
  useCarousel,
} from "../src/index.ts";
import type { CoachMarkStep } from "../src/index.ts";

/* jsdom does not scroll. The spy records which element was asked to come into view. */
const scrolled = vi.fn<(element: Element) => void>();

const spyOnScroll = () => {
  scrolled.mockClear();
  Element.prototype.scrollIntoView = function scrollIntoView() {
    scrolled(this);
  };
};

const Status = () => {
  const { index, count } = useCarousel();

  return (
    <p data-testid="status">
      {index + 1}/{count}
    </p>
  );
};

const Welcome = ({
  onIndexChange,
}: {
  onIndexChange?: (index: number) => void;
}) => (
  <Carousel aria-label="Welcome" onIndexChange={onIndexChange}>
    <CarouselContent>
      <CarouselItem>Learn</CarouselItem>
      <CarouselItem>Practice</CarouselItem>
      <CarouselItem aria-label="The last one">Win</CarouselItem>
    </CarouselContent>
    <CarouselPrevious />
    <CarouselDots />
    <CarouselNext />
    <Status />
  </Carousel>
);

/* Renders the carousel and waits for the frame in which it measures its slides. */
const renderWelcome = async (onIndexChange?: (index: number) => void) => {
  render(<Welcome onIndexChange={onIndexChange} />);
  await waitFor(() => {
    expect(screen.getByTestId("status").textContent).toBe("1/3");
  });
};

describe("carousel", () => {
  beforeEach(spyOnScroll);

  afterEach(cleanup);

  it("renders the previous and next buttons as other elements", () => {
    render(
      <Carousel aria-label="Tour">
        <CarouselPrevious nativeButton={false} render={<div id="back" />} />
        <CarouselNext nativeButton={false} render={<div id="on" />} />
      </Carousel>
    );

    expect(document.querySelector("div#back")).toBeTruthy();
    expect(document.querySelector("div#on")).toBeTruthy();
  });

  it("names the carousel and each slide", async () => {
    await renderWelcome();

    expect(
      screen
        .getByRole("region", { name: "Welcome" })
        .getAttribute("aria-roledescription")
    ).toBe("carousel");
    expect(
      screen
        .getAllByRole("group")
        .map((slide) => slide.getAttribute("aria-label"))
    ).toStrictEqual(["1 of 3", "2 of 3", "The last one"]);
    expect(screen.getByText("Learn").getAttribute("aria-roledescription")).toBe(
      "slide"
    );
  });

  it("has a dot per slide and marks the current one", async () => {
    await renderWelcome();

    const dots = screen.getAllByRole("button", { name: /^Go to slide/u });

    expect(dots).toHaveLength(3);
    expect(dots[0]?.getAttribute("aria-current")).toBe("true");
    expect(dots[1]?.getAttribute("aria-current")).toBeNull();
  });

  it("disables Previous on the first slide and scrolls on with Next", async () => {
    await renderWelcome();

    expect(
      screen
        .getByRole("button", { name: "Previous slide" })
        .hasAttribute("disabled")
    ).toBeTruthy();

    await userEvent.click(screen.getByRole("button", { name: "Next slide" }));

    expect(scrolled).toHaveBeenCalledWith(screen.getByText("Practice"));
  });

  it("scrolls to the slide of a dot", async () => {
    await renderWelcome();

    await userEvent.click(
      screen.getByRole("button", { name: "Go to slide 3" })
    );

    expect(scrolled).toHaveBeenCalledWith(screen.getByText("Win"));
  });

  it("follows the scroll and reports the new slide", async () => {
    const onIndexChange = vi.fn<(index: number) => void>();

    await renderWelcome(onIndexChange);

    // Place the slides as if the row had scrolled one slide along.
    const viewport = screen.getByText("Learn").parentElement;

    for (const [index, slide] of [...(viewport?.children ?? [])].entries()) {
      slide.getBoundingClientRect = () =>
        new DOMRect((index - 1) * 300, 0, 300, 200);
    }

    viewport?.dispatchEvent(new Event("scroll"));

    await waitFor(() => {
      expect(screen.getByTestId("status").textContent).toBe("2/3");
    });

    expect(onIndexChange).toHaveBeenCalledWith(1);
    expect(
      screen
        .getByRole("button", { name: "Go to slide 2" })
        .getAttribute("aria-current")
    ).toBe("true");
  });
});

const Tour = ({
  onComplete,
  onOpenChange,
}: {
  onComplete?: () => void;
  onOpenChange?: (open: boolean) => void;
}) => {
  const [open, setOpen] = useState(false);
  const streak = useRef<HTMLButtonElement>(null);

  const steps: CoachMarkStep[] = [
    {
      description: "Keep it alive every day.",
      target: streak,
      title: "Your streak",
    },
    { target: () => document.querySelector("#hearts"), title: "Your hearts" },
    { target: () => document.querySelector("#start"), title: "Start here" },
  ];

  return (
    <>
      <Button ref={streak}>Streak</Button>
      <Button id="hearts">Hearts</Button>
      <Button
        id="start"
        onClick={() => {
          setOpen(true);
        }}
      >
        Start tour
      </Button>
      <CoachMarks
        steps={steps}
        open={open}
        onComplete={onComplete}
        onOpenChange={(next) => {
          setOpen(next);
          onOpenChange?.(next);
        }}
      />
    </>
  );
};

const startTour = async () => {
  await userEvent.click(screen.getByRole("button", { name: "Start tour" }));

  return await screen.findByRole("dialog", { name: "Your streak" });
};

const pressNext = async (title: string) => {
  await userEvent.click(screen.getByRole("button", { name: "Next" }));

  return await screen.findByRole("dialog", { name: title });
};

describe("coach marks", () => {
  beforeEach(spyOnScroll);

  afterEach(cleanup);

  it("opens on the first step, brings its target into view, and focuses Next", async () => {
    render(<Tour />);

    const step = await startTour();

    expect(step.textContent).toContain("Keep it alive every day.");
    // The open tour hides the page from screen readers with aria-hidden, which also empties
    // the button's accessible name, so find it by its text.
    expect(scrolled).toHaveBeenCalledWith(
      screen.getByText("Streak").closest("button")
    );
    expect(
      screen
        .getByText("Step 1 of 3")
        .closest("li")
        ?.getAttribute("aria-current")
    ).toBe("step");

    await waitFor(() => {
      expect(document.activeElement).toBe(
        screen.getByRole("button", { name: "Next" })
      );
    });

    expect(screen.queryByRole("button", { name: "Back" })).toBeNull();
  });

  it("moves forward and back", async () => {
    render(<Tour />);
    await startTour();
    await pressNext("Your hearts");

    await userEvent.click(screen.getByRole("button", { name: "Back" }));

    await expect(
      screen.findByRole("dialog", { name: "Your streak" })
    ).resolves.toBeTruthy();
  });

  it("finishes with Done on the last step", async () => {
    const onComplete = vi.fn<() => void>();
    const onOpenChange = vi.fn<(open: boolean) => void>();

    render(<Tour onComplete={onComplete} onOpenChange={onOpenChange} />);
    await startTour();
    await pressNext("Your hearts");
    await pressNext("Start here");

    await userEvent.click(screen.getByRole("button", { name: "Done" }));

    expect(onComplete).toHaveBeenCalledOnce();
    expect(onOpenChange).toHaveBeenLastCalledWith(false);

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  it("returns focus to where it was when the tour ends", async () => {
    render(<Tour />);
    await startTour();

    await userEvent.click(screen.getByRole("button", { name: "Skip" }));

    await waitFor(() => {
      expect(document.activeElement).toBe(
        screen.getByRole("button", { name: "Start tour" })
      );
    });
  });

  it("ends without completing on Skip, and starts over when opened again", async () => {
    const onComplete = vi.fn<() => void>();

    render(<Tour onComplete={onComplete} />);
    await startTour();
    await pressNext("Your hearts");

    await userEvent.click(screen.getByRole("button", { name: "Skip" }));
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });

    await expect(startTour()).resolves.toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();
  });

  it("ends on Escape", async () => {
    const onOpenChange = vi.fn<(open: boolean) => void>();

    render(<Tour onOpenChange={onOpenChange} />);
    await startTour();

    await userEvent.keyboard("{Escape}");

    expect(onOpenChange).toHaveBeenLastCalledWith(false);

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });
});
