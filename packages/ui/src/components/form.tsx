import { Form as BaseForm } from "@base-ui/react/form";

import { cn } from "../lib/cn.ts";

type FormValues = BaseForm.Values;

export type FormProps<Values extends FormValues = FormValues> = Omit<
  BaseForm.Props<Values>,
  "className"
> & {
  className?: string;
};

/**
 * A native form that checks its fields before it submits. Each `Field` checks its own control,
 * as the browser does, with `required`, `type="email"`, and `minLength`. Pass the server's
 * errors as `errors`, keyed by each `Field`'s `name`, and each field shows its own error.
 */
export const Form = <Values extends FormValues = FormValues>({
  className,
  ...props
}: FormProps<Values>) => (
  <BaseForm<Values>
    className={cn("flex w-full flex-col gap-5", className)}
    {...props}
  />
);
