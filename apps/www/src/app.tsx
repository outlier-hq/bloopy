import {
  Button,
  Checkbox,
  FeedbackProvider,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  IconButton,
  Input,
  Radio,
  RadioGroup,
  Slider,
  Switch,
} from "@bloopy/ui";

const variants = [
  "primary",
  "secondary",
  "soft",
  "success",
  "warning",
  "info",
  "destructive",
  "ghost",
] as const;

const Heart = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11Z" />
  </svg>
);

/** The playground. It shows Bloopy components while they are built. */
export const App = () => (
  <FeedbackProvider sound>
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-8 px-4 py-10">
      <h1 className="font-display text-5xl font-semibold">Bloopy</h1>
      <div className="flex flex-wrap gap-4">
        {variants.map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
        <Button disabled>disabled</Button>
        <IconButton aria-label="Like" variant="secondary">
          <Heart />
        </IconButton>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input placeholder="Bloop" />
          <FieldDescription>What should we call you?</FieldDescription>
        </Field>
        <Field invalid>
          <FieldLabel>Email</FieldLabel>
          <Input defaultValue="bloop@" />
          <FieldError match>That email is missing a domain.</FieldError>
        </Field>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <label className="flex items-center gap-3 font-bold">
          <Checkbox defaultChecked /> Daily reminder
        </label>
        <label className="flex items-center gap-3 font-bold">
          <Checkbox /> Weekly recap
        </label>
        <label className="flex items-center gap-3 font-bold">
          <Checkbox indeterminate /> Some
        </label>
        <label className="flex items-center gap-3 font-bold">
          <Switch defaultChecked /> Sound
        </label>
        <label className="flex items-center gap-3 font-bold">
          <Switch /> Haptics
        </label>
      </div>
      <RadioGroup defaultValue="casual" aria-label="Daily goal">
        <label className="flex items-center gap-3 font-bold">
          <Radio value="casual" /> Casual, 5 min a day
        </label>
        <label className="flex items-center gap-3 font-bold">
          <Radio value="regular" /> Regular, 10 min a day
        </label>
        <label className="flex items-center gap-3 font-bold">
          <Radio value="serious" /> Serious, 20 min a day
        </label>
      </RadioGroup>
      <Slider defaultValue={40} thumbLabel="Volume" />
      <Slider defaultValue={[20, 70]} thumbLabel="Range" />
    </main>
  </FeedbackProvider>
);
