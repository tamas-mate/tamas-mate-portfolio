import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cl(...classes: ClassValue[]) {
	return twMerge(clsx(...classes));
}
