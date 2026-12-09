import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Button,
  EmptyState,
  EmptyStateActions,
  EmptyStateArt,
  EmptyStateDescription,
  EmptyStateTitle,
  FeedbackProvider,
} from "../src/index.ts";

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

const Faq = ({ cue }: { cue?: false }) => (
  <Accordion>
    <AccordionItem value="xp">
      <AccordionTrigger cue={cue}>What is XP?</AccordionTrigger>
      <AccordionPanel>Points you earn for each lesson.</AccordionPanel>
    </AccordionItem>
    <AccordionItem value="streak">
      <AccordionTrigger cue={cue}>How do streaks work?</AccordionTrigger>
      <AccordionPanel>Finish a lesson every day.</AccordionPanel>
    </AccordionItem>
  </Accordion>
);

describe("accordion", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("puts each header in a heading", () => {
    render(<Faq />);

    expect(screen.getByRole("heading", { name: "What is XP?" })).toBeTruthy();
  });

  it("opens a panel when its header is pressed", async () => {
    render(<Faq />);
    const trigger = screen.getByRole("button", { name: "What is XP?" });

    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Points you earn for each lesson.")).toBeNull();

    await userEvent.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Points you earn for each lesson.")).toBeTruthy();
  });

  it("opens with the keyboard", async () => {
    render(<Faq />);

    await userEvent.tab();
    await userEvent.tab();

    const trigger = screen.getByRole("button", {
      name: "How do streaks work?",
    });

    expect(document.activeElement).toBe(trigger);

    await userEvent.keyboard("{Enter}");

    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    await userEvent.keyboard(" ");

    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("presses with a cue when feedback is on", () => {
    const vibrate = mockVibrate();
    render(
      <FeedbackProvider haptics>
        <Faq />
      </FeedbackProvider>
    );
    const trigger = screen.getByRole("button", { name: "What is XP?" });

    fireEvent.pointerDown(trigger, { button: 0 });

    expect(Object.hasOwn(trigger.dataset, "pressed")).toBeTruthy();
    expect(vibrate).toHaveBeenCalledOnce();
  });

  it("presses without a cue when the cue is off", () => {
    const vibrate = mockVibrate();
    render(
      <FeedbackProvider haptics>
        <Faq cue={false} />
      </FeedbackProvider>
    );

    fireEvent.pointerDown(screen.getByRole("button", { name: "What is XP?" }), {
      button: 0,
    });

    expect(vibrate).not.toHaveBeenCalled();
  });
});

describe("empty state", () => {
  afterEach(() => {
    cleanup();
  });

  it("shows a title, a description, and a next step", () => {
    render(
      <EmptyState>
        <EmptyStateArt />
        <EmptyStateTitle>No friends yet</EmptyStateTitle>
        <EmptyStateDescription>
          Learning is more fun together.
        </EmptyStateDescription>
        <EmptyStateActions>
          <Button>Find friends</Button>
        </EmptyStateActions>
      </EmptyState>
    );

    expect(
      screen.getByRole("heading", { name: "No friends yet" })
    ).toBeTruthy();
    expect(screen.getByText("Learning is more fun together.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Find friends" })).toBeTruthy();
  });

  it("hides the default mascot from screen readers", () => {
    const { container } = render(<EmptyStateArt />);

    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe(
      "true"
    );
  });

  it("replaces the mascot with your own art", () => {
    const { container } = render(
      <EmptyStateArt>
        <img src="/inbox.svg" alt="An empty inbox" />
      </EmptyStateArt>
    );

    expect(screen.getByRole("img", { name: "An empty inbox" })).toBeTruthy();
    expect(container.querySelector("svg")).toBeNull();
  });
});
