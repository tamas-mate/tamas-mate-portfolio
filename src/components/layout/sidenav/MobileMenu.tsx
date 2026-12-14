import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import ScrollSpy from "react-scrollspy-navigation";

import HamburgerButton from "./HamburgerButton";

import { useMobileMenu } from "@/context/menu/mobile-menu-context";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { scrollToSection } from "@/utils/scrollToSection";

import type { SideNavProps } from "./SideNav";

// Tailwind's 3xl breakpoint (110rem). From there on, SideNav replaces this menu.
const DESKTOP_QUERY = "(min-width: 110rem)";

const MobileMenu = ({ navItems }: SideNavProps) => {
	const dialogRef = useRef<HTMLDialogElement | null>(null);
	const { t } = useTranslation();
	const { isMenuOpen, closeMenu } = useMobileMenu();
	const isDesktop = useMediaQuery(DESKTOP_QUERY);
	const showDialog = isMenuOpen && !isDesktop;

	// React state decides whether the menu is open; this Effect syncs the native dialog with it.
	// showModal(): page behind becomes inert, focus moves in, Escape closes.
	// close(): focus goes back to the element that was focused before showModal() (the header button).
	useEffect(() => {
		const dialog = dialogRef.current;

		if (!dialog) return;

		if (showDialog && !dialog.open) dialog.showModal();
		if (!showDialog && dialog.open) dialog.close();
	}, [showDialog]);

	// Runs before ScrollSpy calls scrollToSection, so the dialog's focus restoration
	// happens first and the move to the target section wins.
	const handleLinkClick = () => dialogRef.current?.close();

	return (
		<dialog
			ref={dialogRef}
			id="mobile-menu"
			aria-label={t("a11y.menu")}
			onClose={closeMenu}
			onClick={(event) => {
				// A click on the ::backdrop is reported on the <dialog> itself.
				if (event.target === event.currentTarget) closeMenu();
			}}
			className="m-0 h-dvh max-h-none w-full max-w-none border-none bg-secondary p-0 text-text-primary backdrop:bg-[#f3f5f7]/30 backdrop:backdrop-blur-sm md:w-1/3 dark:backdrop:bg-[#121212]/50"
		>
			<nav aria-label={t("a11y.section_navigation")} className="relative flex h-full pt-5.5 pl-8">
				<ScrollSpy activeClass="text-accent-strong" onClickEach={scrollToSection}>
					<ul className="flex flex-col items-start gap-y-4">
						{navItems.map((item) => (
							<li key={item.href} className="pl-0.5">
								<a
									href={item.href}
									className="uppercase hover:text-accent-strong hover:underline hover:underline-offset-4"
									onClick={handleLinkClick}
								>
									{t(item.label)}
								</a>
							</li>
						))}
					</ul>
				</ScrollSpy>
				<HamburgerButton
					isOpen
					aria-label={t("a11y.close_navigation")}
					onClick={closeMenu}
					className="absolute top-6 right-8"
				/>
			</nav>
		</dialog>
	);
};

export default MobileMenu;
