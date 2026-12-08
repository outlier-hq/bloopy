import { clsx } from "clsx";
import type { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Joins class names and resolves Tailwind conflicts, so the last class wins. */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
