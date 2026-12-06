import { useTranslation } from "react-i18next";

/** Reads a translation whose value is an array of strings, checking it instead of casting it. */
export const useTranslatedList = (key: string): string[] => {
	const { t } = useTranslation();
	const value: unknown = t(key, { returnObjects: true });

	return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
};
