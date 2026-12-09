import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Button,
  CheckboxGroup,
  CheckboxGroupItem,
  CheckboxGroupLabel,
  Field,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  Form,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  PasswordInput,
  SearchInput,
} from "../src/index.ts";

const ControlledSearch = () => {
  const [query, setQuery] = useState("owl");

  return (
    <>
      <SearchInput aria-label="Search" value={query} onValueChange={setQuery} />
      <output>{query === "" ? "empty" : query}</output>
    </>
  );
};

interface Reminders {
  reminders: string[];
}

describe("input group", () => {
  afterEach(cleanup);

  it("takes its name from a field label and focuses the input from an addon", async () => {
    render(
      <Field>
        <FieldLabel>Username</FieldLabel>
        <InputGroup>
          <InputGroupAddon>@</InputGroupAddon>
          <InputGroupInput />
          <InputGroupAddon>
            <InputGroupButton>Check</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    );

    const input = screen.getByRole("textbox", { name: "Username" });
    await userEvent.click(screen.getByText("@"));

    expect(document.activeElement).toBe(input);
    expect(screen.getByRole("button", { name: "Check" })).toBeTruthy();
  });

  it("shows and hides a password and keeps focus and the caret", async () => {
    render(
      <Field>
        <FieldLabel>Password</FieldLabel>
        <PasswordInput defaultValue="secret" />
      </Field>
    );

    const input = screen.getByLabelText<HTMLInputElement>("Password", {
      selector: "input",
    });

    const toggle = screen.getByRole("button", { name: "Show password" });

    expect(input.type).toBe("password");

    input.focus();
    input.setSelectionRange(2, 2);
    await userEvent.click(toggle);

    expect({
      caret: input.selectionStart,
      focused: document.activeElement === input,
      name: toggle.getAttribute("aria-label"),
      status: screen.getByRole("status").textContent,
      text: toggle.textContent,
      type: input.type,
    }).toStrictEqual({
      caret: 2,
      focused: true,
      name: "Hide password",
      status: "Your password is visible",
      text: "Hide",
      type: "text",
    });

    await userEvent.click(toggle);

    expect([input.type, screen.getByRole("status").textContent]).toStrictEqual([
      "password",
      "Your password is hidden",
    ]);
  });

  it("toggles the password from the keyboard", async () => {
    render(<PasswordInput aria-label="Password" />);

    await userEvent.tab();
    await userEvent.tab();

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Show password" })
    );

    await userEvent.keyboard(" ");

    expect(
      screen.getByLabelText<HTMLInputElement>("Password", { selector: "input" })
        .type
    ).toBe("text");
  });

  it("clears a search with the clear button and returns focus to the input", async () => {
    const onValueChange = vi.fn<(value: string) => void>();
    render(<SearchInput aria-label="Search" onValueChange={onValueChange} />);

    const input = screen.getByRole<HTMLInputElement>("searchbox", {
      name: "Search",
    });

    expect(screen.queryByRole("button", { name: "Clear search" })).toBeNull();

    await userEvent.type(input, "cat");
    await userEvent.click(screen.getByRole("button", { name: "Clear search" }));

    expect(input.value).toBe("");
    expect(onValueChange).toHaveBeenLastCalledWith("", expect.anything());
    expect(document.activeElement).toBe(input);
    expect(screen.queryByRole("button", { name: "Clear search" })).toBeNull();
  });

  it("clears a search with Escape, and lets Escape through when it is empty", async () => {
    const onKeyDown = vi.fn<(event: KeyboardEvent) => void>();
    render(
      // oxlint-disable-next-line jsx-a11y/no-static-element-interactions -- listens for the Escape that bubbles out
      <div
        onKeyDown={(event) => {
          onKeyDown(event.nativeEvent);
        }}
      >
        <SearchInput aria-label="Search" />
      </div>
    );

    const input = screen.getByRole<HTMLInputElement>("searchbox", {
      name: "Search",
    });

    await userEvent.type(input, "dog{Escape}");

    expect(input.value).toBe("");
    expect(onKeyDown).not.toHaveBeenCalledWith(
      expect.objectContaining({ key: "Escape" })
    );

    await userEvent.keyboard("{Escape}");

    expect(onKeyDown).toHaveBeenCalledWith(
      expect.objectContaining({ key: "Escape" })
    );
  });

  it("clears a controlled search", async () => {
    render(<ControlledSearch />);

    await userEvent.click(screen.getByRole("button", { name: "Clear search" }));

    expect(screen.getByText("empty")).toBeTruthy();
  });
});

describe("form and fieldset", () => {
  afterEach(cleanup);

  it("names a fieldset by its legend", () => {
    render(
      <Fieldset>
        <FieldsetLegend>Your account</FieldsetLegend>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input />
        </Field>
      </Fieldset>
    );

    expect(screen.getByRole("group", { name: "Your account" })).toBeTruthy();
  });

  it("blocks a submit with a missing field, then submits the values", async () => {
    const onFormSubmit = vi.fn<(values: Record<string, string>) => void>();
    render(
      <Form onFormSubmit={onFormSubmit}>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input type="email" required />
          <FieldError match="valueMissing">Enter your email.</FieldError>
        </Field>
        <Button type="submit">Sign up</Button>
      </Form>
    );

    await userEvent.click(screen.getByRole("button", { name: "Sign up" }));

    expect(onFormSubmit).not.toHaveBeenCalled();
    expect(screen.getByText("Enter your email.")).toBeTruthy();

    await userEvent.type(
      screen.getByRole("textbox", { name: "Email" }),
      "bloop@example.com"
    );
    await userEvent.click(screen.getByRole("button", { name: "Sign up" }));

    expect(onFormSubmit).toHaveBeenCalledWith(
      { email: "bloop@example.com" },
      expect.anything()
    );
  });

  it("shows a server error on the field with the same name", () => {
    render(
      <Form errors={{ username: "That name is taken." }}>
        <Field name="username">
          <FieldLabel>Username</FieldLabel>
          <Input defaultValue="bloop" />
          <FieldError />
        </Field>
      </Form>
    );

    expect(screen.getByText("That name is taken.")).toBeTruthy();
    expect(
      screen
        .getByRole("textbox", { name: "Username" })
        .getAttribute("aria-invalid")
    ).toBe("true");
  });
});

describe("checkbox group", () => {
  afterEach(cleanup);

  const reminders = ["email", "push", "sms"];

  const Reminders = ({
    onSubmit,
  }: {
    onSubmit?: (values: Reminders) => void;
  }) => (
    <Form<Reminders> onFormSubmit={(values) => onSubmit?.(values)}>
      <Field name="reminders">
        <CheckboxGroup defaultValue={["push"]} allValues={reminders}>
          <CheckboxGroupLabel>Reminders</CheckboxGroupLabel>
          <CheckboxGroupItem parent>All reminders</CheckboxGroupItem>
          <CheckboxGroupItem value="email">Email</CheckboxGroupItem>
          <CheckboxGroupItem value="push">Push</CheckboxGroupItem>
          <CheckboxGroupItem value="sms">Text message</CheckboxGroupItem>
        </CheckboxGroup>
      </Field>
      <Button type="submit">Save</Button>
    </Form>
  );

  it("names the group and shows a mixed parent", () => {
    render(<Reminders />);

    expect(screen.getByRole("group", { name: "Reminders" })).toBeTruthy();
    expect(
      screen
        .getByRole("checkbox", { name: "All reminders" })
        .getAttribute("aria-checked")
    ).toBe("mixed");
  });

  it("ticks every box from the parent and submits the list", async () => {
    const onSubmit = vi.fn<(values: Reminders) => void>();
    render(<Reminders onSubmit={onSubmit} />);

    await userEvent.click(
      screen.getByRole("checkbox", { name: "All reminders" })
    );

    for (const name of ["Email", "Push", "Text message", "All reminders"]) {
      expect(
        screen.getByRole("checkbox", { name }).getAttribute("aria-checked")
      ).toBe("true");
    }

    await userEvent.click(screen.getByRole("checkbox", { name: "Email" }));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(onSubmit).toHaveBeenCalledWith({ reminders: ["push", "sms"] });
  });
});
