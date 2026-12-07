import clsx, { type ClassValue } from "clsx";
import { Bounce, type ToastContainerProps } from "react-toastify";
import { twMerge } from "tailwind-merge";

import macweb1 from "@/assets/images/macweb1.png";
import macweb2 from "@/assets/images/macweb2.png";
import volt1 from "@/assets/images/volt1.png";
import volt2 from "@/assets/images/volt2.png";
import volt3 from "@/assets/images/volt3.png";
import volt4 from "@/assets/images/volt4.png";

// `satisfies` checks the shape but keeps the literal keys, so ImageKey is "macweb1.png" | ... | "volt4.png".
export const imageMap = {
	"macweb1.png": macweb1,
	"macweb2.png": macweb2,
	"volt1.png": volt1,
	"volt2.png": volt2,
	"volt3.png": volt3,
	"volt4.png": volt4,
} satisfies Record<string, string>;

export type ImageKey = keyof typeof imageMap;

export const isImageKey = (name: string): name is ImageKey => Object.hasOwn(imageMap, name);

/** Turns stored image names into bundled URLs. Unknown names are skipped and reported, never rendered broken. */
export const resolveImages = (names: string[]) => {
	const unknown = names.filter((name) => !isImageKey(name));

	if (unknown.length > 0) console.warn("Skipping unknown project images:", unknown);

	return names.filter(isImageKey).map((name) => imageMap[name]);
};

export function cl(...classes: ClassValue[]) {
	return twMerge(clsx(...classes));
}

export const toastContainerConfig: ToastContainerProps = {
	["aria-label"]: "Form Notification",
	position: "bottom-center",
	autoClose: 5000,
	hideProgressBar: false,
	newestOnTop: false,
	closeOnClick: true,
	rtl: false,
	pauseOnFocusLoss: true,
	draggable: true,
	pauseOnHover: true,
	transition: Bounce,
};

export const getFormattedDate = () => {
	const now = new Date();
	return now
		.toLocaleString("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
			hour12: false,
		})
		.replace(",", "");
};

export const INPUTLIMITS = {
	name: { max: 50 },
	email: { min: 3, max: 100 },
	subject: { max: 100 },
	message: { min: 10, max: 1000 },
};

export const collapseTrim = (value: unknown) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : value);

/** For the message: trims the ends only, so line breaks and paragraphs survive. */
export const trimEnds = (value: unknown) => (typeof value === "string" ? value.trim() : value);
