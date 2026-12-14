import { useTranslation } from "react-i18next";
import ScrollSpy from "react-scrollspy-navigation";

import type { NavItem } from "@/types/content";
import { scrollToSection } from "@/utils/scrollToSection";

export type SideNavProps = {
	navItems: NavItem[];
};

const SideNav = ({ navItems }: SideNavProps) => {
	const { t } = useTranslation();

	return (
		<ScrollSpy activeClass="text-accent-strong" onClickEach={scrollToSection}>
			<nav
				aria-label={t("a11y.section_navigation")}
				className="fixed top-30 left-5 hidden w-78 bg-secondary p-4 3xl:block 4xl:left-88"
			>
				<ul className="flex flex-col items-end gap-y-4">
					{navItems.map((item) => (
						<li key={item.href}>
							<a
								href={item.href}
								className="uppercase hover:text-accent-strong hover:underline hover:underline-offset-4"
							>
								{t(item.label)}
							</a>
						</li>
					))}
				</ul>
			</nav>
		</ScrollSpy>
	);
};

export default SideNav;
