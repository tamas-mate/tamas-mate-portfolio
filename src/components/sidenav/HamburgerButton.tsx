import type { ComponentProps } from "react";

import { cl } from "@/utils/utils";

type HamburgerButtonProps = Omit<ComponentProps<"button">, "type" | "children"> & {
	/** Draws the X (close) shape instead of three lines. */
	isOpen: boolean;
};

const HamburgerButton = ({ isOpen, className, ...buttonProps }: HamburgerButtonProps) => {
	const lineClassName = cl("dark:bg-accent", isOpen ? "bg-accent" : "bg-blue-300");

	return (
		<button type="button" className={cl("3xl:hidden hamburger block", isOpen && "open", className)} {...buttonProps}>
			<span className={cl("hamburger-top", lineClassName)} />
			<span className={cl("hamburger-middle", lineClassName)} />
			<span className={cl("hamburger-bottom", lineClassName)} />
		</button>
	);
};

export default HamburgerButton;
