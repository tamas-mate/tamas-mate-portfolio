import { createContext, useContext } from "react";

export type Theme = "light" | "dark" | "system";

type ThemeContextType = {
	theme: Theme;
	setTheme: (theme: Theme) => void;
	isDark: boolean;
};

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
	const themeCtx = useContext(ThemeContext);

	if (!themeCtx) {
		throw new Error("useTheme must be used within a ThemeProvider");
	}

	return themeCtx;
};
