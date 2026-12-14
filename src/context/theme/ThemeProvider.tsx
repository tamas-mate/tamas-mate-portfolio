import { useEffect, useState } from "react";

import { type Theme, ThemeContext } from "./theme-context";

import { useMediaQuery } from "@/hooks/useMediaQuery";
import type { ChildrenProvider } from "@/types";
import { readStorage, writeStorage } from "@/utils/storage";

const STORAGE_KEY = "theme";
const THEMES: readonly Theme[] = ["light", "dark", "system"];

const isTheme = (value: string | null): value is Theme => THEMES.some((theme) => theme === value);

const readStoredTheme = (): Theme => {
	const stored = readStorage(STORAGE_KEY);

	return isTheme(stored) ? stored : "system";
};

const ThemeProvider = ({ children }: ChildrenProvider) => {
	const [theme, setTheme] = useState<Theme>(readStoredTheme);
	const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
	const isDark = theme === "dark" || (theme === "system" && prefersDark);

	useEffect(() => {
		writeStorage(STORAGE_KEY, theme);
	}, [theme]);

	useEffect(() => {
		const root = document.documentElement;
		root.classList.toggle("dark", isDark);
		root.setAttribute("data-theme", isDark ? "dark" : "light");
	}, [isDark]);

	const value = { theme, setTheme, isDark };

	return <ThemeContext value={value}>{children}</ThemeContext>;
};

export default ThemeProvider;
