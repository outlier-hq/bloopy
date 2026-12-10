import { forwardRef, isValidElement } from "react";
import type { ReactNode, Ref } from "react";

/** The element a part's ref points to, read from the `ref` in its props. */
type RefTarget<Props> = Props extends { ref?: infer PropRef }
  ? NonNullable<PropRef> extends Ref<infer Target>
    ? Target
    : never
  : never;

/* `Omit` on each member of a union, so props that are a union keep their shape. */
type DistributiveOmit<Type, Key extends PropertyKey> = Type extends unknown
  ? Omit<Type, Key>
  : never;

interface AsChildProps {
  /**
   * Renders the single child element instead of the part's own element. The part's props,
   * classes, event handlers, and ref merge onto the child, as in `<Card asChild><a href="/lesson">…</a></Card>`.
   */
  asChild?: boolean;
}

/**
 * The public props of a part made with `definePart`. A part that could swap its element takes
 * `asChild` in place of Base UI's `render`, and the ref arrives through `forwardRef`.
 */
export type PartProps<Props> = "render" extends keyof Props
  ? DistributiveOmit<Props, "render" | "ref"> & AsChildProps
  : DistributiveOmit<Props, "ref">;

/**
 * The props of a generic part, such as `Slider` or `RadioGroup`. They keep the part's own props,
 * so TypeScript can still infer the generic from them, and they swap `render` for `asChild`.
 */
export type GenericPartProps<Props> = Props &
  AsChildProps & {
    /** Use `asChild`. */
    render?: never;
  };

/**
 * Makes a Bloopy part: a `forwardRef` component with a `displayName`. Inside, the part still uses
 * Base UI's `render` to swap its element. `asChild` turns the child element into that `render`, and
 * the child's own children become the part's children, so props, classes, and refs merge as in
 * Radix.
 *
 * The annotation below tells bundlers that a call has no side effects, so a part that an app does
 * not use drops out of its bundle.
 */
/* @__NO_SIDE_EFFECTS__ */
export const definePart = <Props extends object>(
  displayName: string,
  render: (props: Props) => ReactNode
) => {
  // `ReactNode` includes a promise for server components. A part renders at once, so it is not async.
  // oxlint-disable-next-line typescript/promise-function-async -- See the note above.
  const Part = forwardRef<RefTarget<Props>, PartProps<Props>>((props, ref) => {
    // SAFETY: `PartProps` is `Props` without `render` and `ref`, plus `asChild`. Only those three
    // keys change below, and `children` is any `ReactNode` in every part.
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See the SAFETY note above.
    const { asChild, ...rest } = props as AsChildProps & {
      children?: ReactNode;
    };

    // Without a ref, pass none at all, so a `ref: null` does not replace a ref the part sets itself.
    const refProps = ref === null ? {} : { ref };
    const child = asChild === true ? rest.children : undefined;

    const inner = isValidElement<{ children?: ReactNode }>(child)
      ? { ...rest, ...refProps, children: child.props.children, render: child }
      : { ...rest, ...refProps };

    // SAFETY: `inner` is the props the part was given, with `render` and `ref` put back, which is
    // `Props` again.
    // oxlint-disable-next-line anti-slop/no-chained-type-assertions, typescript/no-unsafe-type-assertion -- See the SAFETY note above.
    return render(inner as unknown as Props);
  });

  Part.displayName = displayName;

  return Part;
};

/**
 * `definePart` for a generic component, such as `Slider` or `RadioGroup`. A generic does not
 * survive `forwardRef`, so the part keeps the signature of its own function. Type its props with
 * `GenericPartProps`, so they take `asChild` and not `render`.
 */
/* @__NO_SIDE_EFFECTS__ */
export const defineGenericPart = <
  Signature extends (props: GenericPartProps<never>) => ReactNode,
>(
  displayName: string,
  render: Signature
): Signature =>
  // SAFETY: The part calls `render` with the props it was given, as `definePart` does, so it has the
  // same signature. `forwardRef` returns an object that React renders like that function.
  // oxlint-disable-next-line anti-slop/no-chained-type-assertions, typescript/no-unsafe-type-assertion -- See the SAFETY note above.
  definePart(displayName, render) as unknown as Signature;

/**
 * Hands a part's props to another part that it wraps, such as `Rating` to `RadioGroup`. The
 * `render` in them only ever holds the `asChild` element, so the inner part renders it the same way.
 */
export const forwardPartProps = <Props,>(props: Props) =>
  // SAFETY: A part's `render` only holds the element from `asChild`, which the inner part takes too.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See the SAFETY note above.
  props as GenericPartProps<Props>;
