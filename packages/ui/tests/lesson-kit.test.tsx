import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import {
  Alert,
  AlertAction,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertMascot,
  AlertTitle,
  AnswerFeedback,
  AnswerFeedbackAction,
  AnswerFeedbackDescription,
  AnswerFeedbackTitle,
  Avatar,
  AvatarGroup,
  Button,
  FeedbackProvider,
  Leaderboard,
  LeaderboardItem,
  LeaderboardZone,
  SpeechBubble,
} from "../src/index.ts";
import type { AnswerFeedbackStatus } from "../src/index.ts";

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

const Offline = ({ role }: { role?: "alert" | "status" }) => (
  <Alert tone="warning" role={role}>
    <AlertIcon />
    <AlertContent>
      <AlertTitle>You are offline</AlertTitle>
      <AlertDescription>
        We will save your XP when you are back.
      </AlertDescription>
    </AlertContent>
    <AlertAction>
      <Button size="sm">Retry</Button>
    </AlertAction>
  </Alert>
);

describe("alert", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("has no live role by default, so screen readers read it in place", () => {
    render(<Offline />);

    expect(screen.getByText("You are offline")).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("takes a live role when it appears in response to something", () => {
    render(<Offline role="alert" />);

    expect(
      within(screen.getByRole("alert")).getByRole("button", { name: "Retry" })
    ).toBeTruthy();
  });

  it("hides the icon and a mascot without a label from screen readers", () => {
    render(
      <Alert tone="destructive">
        <AlertMascot />
        <AlertContent>
          <AlertTitle>No hearts left</AlertTitle>
        </AlertContent>
      </Alert>
    );

    expect(screen.queryByRole("img")).toBeNull();
  });

  it("gives the mascot a mood that fits the tone", () => {
    const { container } = render(
      <>
        <Alert tone="success">
          <AlertMascot label="Bloop cheers" />
        </Alert>
        <Alert tone="destructive">
          <AlertMascot label="Bloop is sad" mood="sleepy" />
        </Alert>
      </>
    );

    expect(screen.getByRole("img", { name: "Bloop cheers" })).toBeTruthy();
    expect(container.querySelectorAll("[data-tone]")).toHaveLength(2);
  });
});

describe("avatar group", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  const friends = [
    "Ada Lovelace",
    "Grace Hopper",
    "Alan Turing",
    "Mae Jemison",
  ];

  it("gives the whole group one name", () => {
    render(
      <AvatarGroup label="4 friends are learning this">
        {friends.map((name) => (
          <Avatar key={name} name={name} />
        ))}
      </AvatarGroup>
    );

    const group = screen.getByRole("img", {
      name: "4 friends are learning this",
    });

    expect(group).toBeTruthy();
    expect(screen.getAllByRole("img")).toHaveLength(1);
  });

  it("shows a +N count for the avatars over the max", () => {
    render(
      <AvatarGroup label="4 friends" max={2}>
        {friends.map((name) => (
          <Avatar key={name} name={name} />
        ))}
      </AvatarGroup>
    );

    expect(screen.getByText("+2")).toBeTruthy();
    expect(screen.queryByText("AT")).toBeNull();
  });

  it("counts the people without an avatar from the total", () => {
    render(
      <AvatarGroup label="1,204 people" max={3} total={1204}>
        {friends.map((name) => (
          <Avatar key={name} name={name} />
        ))}
      </AvatarGroup>
    );

    expect(screen.getByText("+1.2K")).toBeTruthy();
  });

  it("gives its size to the avatars inside it", () => {
    render(
      <AvatarGroup label="2 friends" size="sm">
        <Avatar name="Ada Lovelace" />
        <Avatar name="Grace Hopper" size="lg" />
      </AvatarGroup>
    );

    const [first, second] = screen.getByRole("img").children;

    expect(first?.className).toMatch(/\bsize-8\b/u);
    expect(second?.className).toMatch(/\bsize-16\b/u);
  });
});

describe("speech bubble", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("reads its text in place and hides the tail", () => {
    const { container } = render(
      <SpeechBubble side="end">Pick the word for apple.</SpeechBubble>
    );

    expect(screen.getByText("Pick the word for apple.")).toBeTruthy();
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe(
      "true"
    );
  });

  it("puts the tail on a logical side that mirrors right to left", () => {
    const { container } = render(<SpeechBubble>Hi!</SpeechBubble>);
    const tail = container.querySelector("svg");

    expect(tail?.getAttribute("class")).toMatch(/-start-3/u);
    expect(tail?.getAttribute("class")).toMatch(/rtl:-scale-x-100/u);
  });
});

const Checked = ({
  status,
  cue,
  autoFocus,
  onContinue,
}: {
  status: AnswerFeedbackStatus;
  cue?: boolean;
  autoFocus?: boolean;
  onContinue?: () => void;
}) => (
  <AnswerFeedback status={status} cue={cue}>
    <AnswerFeedbackTitle>
      {status === "correct" ? "Nice one!" : "Not quite"}
    </AnswerFeedbackTitle>
    <AnswerFeedbackDescription>The answer is Paris.</AnswerFeedbackDescription>
    <AnswerFeedbackAction autoFocus={autoFocus} onClick={onContinue}>
      Continue
    </AnswerFeedbackAction>
  </AnswerFeedback>
);

describe("answer feedback", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("moves focus to Continue and reads the result with it", () => {
    render(<Checked status="correct" />);

    const button = screen.getByRole("button", {
      description: "Correct Nice one! The answer is Paris.",
      name: "Continue",
    });

    expect(document.activeElement).toBe(button);
  });

  it("says when the answer is wrong", () => {
    render(<Checked status="incorrect" />);

    expect(
      screen.getByRole("button", {
        description: "Incorrect Not quite The answer is Paris.",
      })
    ).toBeTruthy();
  });

  it("takes a translated status label", () => {
    render(
      <AnswerFeedback status="correct" statusLabel="Richtig">
        <AnswerFeedbackTitle>Super!</AnswerFeedbackTitle>
        <AnswerFeedbackAction>Weiter</AnswerFeedbackAction>
      </AnswerFeedback>
    );

    expect(
      screen.getByRole("button", { description: "Richtig Super!" })
    ).toBeTruthy();
  });

  it("leaves focus alone without autoFocus", () => {
    render(<Checked status="correct" autoFocus={false} />);

    expect(document.activeElement).toBe(document.body);
  });

  it("continues with the keyboard", async () => {
    const onContinue = vi.fn<() => void>();
    render(<Checked status="correct" onContinue={onContinue} />);

    await userEvent.keyboard("{Enter}");

    expect(onContinue).toHaveBeenCalledOnce();
  });

  it("plays the success cue for a right answer and the error cue for a wrong one", () => {
    const vibrate = mockVibrate();

    const { rerender } = render(
      <FeedbackProvider haptics>
        <Checked status="correct" />
      </FeedbackProvider>
    );

    expect(vibrate.mock.calls).toStrictEqual([[[12, 40, 18]]]);

    rerender(
      <FeedbackProvider haptics>
        <Checked status="incorrect" />
      </FeedbackProvider>
    );

    expect(vibrate.mock.calls[1]).toStrictEqual([[24, 50, 24]]);
  });

  it("stays silent with cue off", () => {
    const vibrate = mockVibrate();

    render(
      <FeedbackProvider haptics>
        <Checked status="incorrect" cue={false} />
      </FeedbackProvider>
    );

    expect(vibrate).not.toHaveBeenCalled();
  });
});

const League = () => (
  <Leaderboard aria-label="Ruby league">
    <LeaderboardItem rank={1} name="Ada Lovelace" xp={1240} />
    <LeaderboardItem rank={2} name="Grace Hopper" xp={980} />
    <LeaderboardZone tone="promotion">Promotion zone</LeaderboardZone>
    <LeaderboardItem rank={3} name="You" xp={640} current />
    <LeaderboardZone tone="demotion">Demotion zone</LeaderboardZone>
    <LeaderboardItem rank={4} name="Alan Turing" xp={120} />
  </Leaderboard>
);

describe("leaderboard", () => {
  beforeEach(() => {
    // Reduced motion, so the XP lands at once. jsdom has no matchMedia.
    vi.stubGlobal(
      "matchMedia",
      vi.fn<
        (
          query: string
        ) => Pick<
          MediaQueryList,
          "matches" | "addEventListener" | "removeEventListener"
        >
      >(() => ({
        addEventListener: vi.fn<MediaQueryList["addEventListener"]>(),
        matches: true,
        removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
      }))
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("is an ordered list with a name", () => {
    render(<League />);

    const list = screen.getByRole("list", { name: "Ruby league" });

    expect(list.tagName).toBe("OL");
    // Four people and two zones.
    expect(within(list).getAllByRole("listitem")).toHaveLength(6);
  });

  it("marks the current person", () => {
    render(<League />);

    const current = screen
      .getAllByRole("listitem")
      .filter((row) => row.getAttribute("aria-current") === "true");

    expect(current).toHaveLength(1);
    expect(current[0]?.textContent).toContain("You");
  });

  it("reads each row once: rank, name, and XP", () => {
    render(<League />);

    const [first] = screen.getAllByRole("listitem");

    expect(within(first ?? document.body).queryByRole("img")).toBeNull();
    expect(first?.textContent).toMatch(/^1.*Ada Lovelace.*1,240.*XP$/u);
  });

  it("reads the zones in place as list items", () => {
    render(<League />);

    expect(
      ["Promotion zone", "Demotion zone"].map(
        (label) => screen.getByText(label).closest("li")?.parentElement?.tagName
      )
    ).toStrictEqual(["OL", "OL"]);
    expect(screen.queryByRole("separator")).toBeNull();
  });
});
