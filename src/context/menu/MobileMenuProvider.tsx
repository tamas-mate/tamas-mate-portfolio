import { useState } from "react";

import { MobileMenuContext } from "./mobile-menu-context";

import type { ChildrenProvider } from "@/types";

// Focus and scroll locking now belong to the native <dialog> in MobileMenu and to CSS,
// so the provider only owns the open/closed state.
const MobileMenuProvider = ({ children }: ChildrenProvider) => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const value = {
		isMenuOpen,
		openMenu: () => setIsMenuOpen(true),
		closeMenu: () => setIsMenuOpen(false),
	};

	return <MobileMenuContext value={value}>{children}</MobileMenuContext>;
};

export default MobileMenuProvider;
