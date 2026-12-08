import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Checkbox,
  FeedbackProvider,
  Field,
  FieldDescription,
  FieldLabel,
  Input,
  Radio,
  RadioGroup,
  Slider,
  Switch,
} from "../src/index.ts";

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
});
