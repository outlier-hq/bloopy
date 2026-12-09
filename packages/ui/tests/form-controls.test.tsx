import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Checkbox,
  FeedbackProvider,
  Field,
  FieldDescription,
  FieldLabel,
  Input,
  NumberStepper,
  Radio,
  RadioGroup,
  Segment,
  SegmentedControl,
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
  Textarea,
} from "../src/index.ts";

const goals = [
  { label: "Casual", value: "casual" },
  { label: "Regular", value: "regular" },
  { label: "Serious", value: "serious" },
];

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

describe("form controls", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("connects a field label and description to its input", () => {
    render(
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input />
        <FieldDescription>What should we call you?</FieldDescription>
      </Field>
    );

    const input = screen.getByRole("textbox", { name: "Name" });

    expect(input.getAttribute("aria-describedby")).toBeTruthy();
  });

  it("toggles a checkbox and plays the toggle cue", async () => {
    const vibrate = mockVibrate();
    const onCheckedChange = vi.fn<(checked: boolean) => void>();
    render(
      <FeedbackProvider haptics>
        <label>
          <Checkbox onCheckedChange={onCheckedChange} /> Remind me
        </label>
      </FeedbackProvider>
    );

    await userEvent.click(screen.getByRole("checkbox", { name: "Remind me" }));

    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    expect(vibrate).toHaveBeenCalledOnce();
  });

  it("does not play a cue when cue is false", async () => {
    const vibrate = mockVibrate();
    render(
      <FeedbackProvider haptics>
        <label>
          <Switch cue={false} /> Sound
        </label>
      </FeedbackProvider>
    );

    await userEvent.click(screen.getByRole("switch", { name: "Sound" }));

    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe(
      "true"
    );
    expect(vibrate).not.toHaveBeenCalled();
  });

  it("selects one radio at a time", async () => {
    const onValueChange = vi.fn<(value: string) => void>();
    render(
      <RadioGroup
        aria-label="Goal"
        defaultValue="casual"
        onValueChange={(value) => {
          onValueChange(value);
        }}
      >
        <label>
          <Radio value="casual" /> Casual
        </label>
        <label>
          <Radio value="serious" /> Serious
        </label>
      </RadioGroup>
    );

    await userEvent.click(screen.getByRole("radio", { name: "Serious" }));

    expect(onValueChange).toHaveBeenCalledWith("serious");
    expect(
      screen.getByRole("radio", { name: "Casual" }).getAttribute("aria-checked")
    ).toBe("false");
  });

  it("renders one thumb per value", () => {
    render(<Slider defaultValue={[20, 70]} thumbLabel="Range" />);

    expect(screen.getAllByRole("slider", { name: "Range" })).toHaveLength(2);
  });

  it("connects a field label and description to a textarea", async () => {
    render(
      <Field>
        <FieldLabel>Bio</FieldLabel>
        <Textarea />
        <FieldDescription>Tell your friends about you.</FieldDescription>
      </Field>
    );

    const textarea = screen.getByRole("textbox", { name: "Bio" });
    await userEvent.type(textarea, "I like owls");

    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea.getAttribute("aria-describedby")).toBeTruthy();
    expect(textarea).toHaveProperty("value", "I like owls");
  });

  it("labels a select trigger from a field label", () => {
    render(
      <Field>
        <FieldLabel>Daily goal</FieldLabel>
        <Select items={goals} defaultValue="regular">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
        </Select>
      </Field>
    );

    const trigger = screen.getByRole("combobox", { name: "Daily goal" });

    expect(trigger.textContent).toContain("Regular");
  });

  it("picks a select option with the keyboard and plays the pop cue", async () => {
    const vibrate = mockVibrate();
    const onValueChange = vi.fn<(value: string | null) => void>();
    render(
      <FeedbackProvider haptics>
        <Select
          items={goals}
          defaultValue="casual"
          onValueChange={(value) => {
            onValueChange(value);
          }}
        >
          <SelectLabel>Daily goal</SelectLabel>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {goals.map((goal) => (
              <SelectItem key={goal.value} value={goal.value}>
                {goal.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FeedbackProvider>
    );

    const trigger = screen.getByRole("combobox", { name: "Daily goal" });
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");

    const serious = await screen.findByRole("option", { name: "Serious" });
    await userEvent.click(serious);

    expect(onValueChange).toHaveBeenCalledWith("serious");
    expect(vibrate).toHaveBeenCalledOnce();
    expect(trigger.textContent).toContain("Serious");
  });

  it("steps a number with the buttons and the keyboard, within min and max", async () => {
    const vibrate = mockVibrate();
    render(
      <FeedbackProvider haptics>
        <NumberStepper
          aria-label="Lessons a day"
          defaultValue={2}
          min={1}
          max={3}
        />
      </FeedbackProvider>
    );

    const input = screen.getByRole("textbox", { name: "Lessons a day" });
    const increase = screen.getByRole("button", { name: "Increase" });
    const decrease = screen.getByRole("button", { name: "Decrease" });

    await userEvent.click(increase);

    expect(input).toHaveProperty("value", "3");
    expect(increase).toHaveProperty("disabled", true);
    // The tick cue vibrates for 4ms.
    expect(vibrate).toHaveBeenCalledWith(4);

    input.focus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}");

    expect(input).toHaveProperty("value", "1");
    expect(decrease).toHaveProperty("disabled", true);
  });

  it("keeps a segment chosen when it is pressed again", async () => {
    const onValueChange = vi.fn<(value: string) => void>();
    render(
      <SegmentedControl
        aria-label="Difficulty"
        defaultValue="easy"
        onValueChange={(value) => {
          onValueChange(value);
        }}
      >
        <Segment value="easy">Easy</Segment>
        <Segment value="hard">Hard</Segment>
      </SegmentedControl>
    );

    const easy = screen.getByRole("button", { name: "Easy" });
    await userEvent.click(easy);

    expect(screen.getByRole("group", { name: "Difficulty" })).toBeTruthy();
    expect(easy.getAttribute("aria-pressed")).toBe("true");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("marks a held segment with data-held and keeps data-pressed for the chosen one", () => {
    render(
      <SegmentedControl aria-label="Difficulty" defaultValue="easy">
        <Segment value="easy">Easy</Segment>
        <Segment value="hard">Hard</Segment>
      </SegmentedControl>
    );
    const easy = screen.getByRole("button", { name: "Easy" });

    fireEvent.pointerDown(easy, { button: 0 });

    expect(Object.hasOwn(easy.dataset, "held")).toBeTruthy();

    fireEvent.pointerUp(easy);

    expect(Object.hasOwn(easy.dataset, "held")).toBeFalsy();
    expect(Object.hasOwn(easy.dataset, "pressed")).toBeTruthy();
  });

  it("chooses a segment with arrow keys and Space, and plays the pop cue", async () => {
    const vibrate = mockVibrate();
    const onValueChange = vi.fn<(value: string) => void>();
    render(
      <FeedbackProvider haptics>
        <SegmentedControl
          aria-label="Difficulty"
          defaultValue="easy"
          onValueChange={(value) => {
            onValueChange(value);
          }}
        >
          <Segment value="easy">Easy</Segment>
          <Segment value="hard">Hard</Segment>
        </SegmentedControl>
      </FeedbackProvider>
    );

    screen.getByRole("button", { name: "Easy" }).focus();
    await userEvent.keyboard("{ArrowRight} ");

    const hard = screen.getByRole("button", { name: "Hard" });

    expect(document.activeElement).toBe(hard);
    expect(onValueChange).toHaveBeenCalledWith("hard");
    expect(hard.getAttribute("aria-pressed")).toBe("true");
    expect(vibrate).toHaveBeenCalledOnce();
  });
});
