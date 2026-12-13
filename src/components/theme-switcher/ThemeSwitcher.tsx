import { useTranslation } from "react-i18next";

import { useTheme } from "@/context/theme/theme-context";
import type { Theme } from "@/types";
import SVGComponent from "../ui/SVGComponent";

import icons from "../../assets/icons/data.json";

const THEME_ICON = {
	light: "sun",
	dark: "moon",
	system: "monitor",
} as const;

const NEXT_THEME: Record<Theme, Theme> = { system: "light", light: "dark", dark: "system" };

const ThemeSwitcher = () => {
	const { t } = useTranslation();
	const { theme, setTheme } = useTheme();

	return (
		<button
			type="button"
			aria-label={t(`a11y.theme_cycle.${theme}`)}
			onClick={() => setTheme(NEXT_THEME[theme])}
			className="absolute top-0 right-0 rounded-lg p-2.5 text-sm focus-ring-on-image hover:cursor-pointer hover:bg-theme-switcher-bg/50"
		>
			<SVGComponent className="h-5 w-5 fill-accent" {...icons[THEME_ICON[theme]]} />
		</button>
	);
};

export default ThemeSwitcher;
