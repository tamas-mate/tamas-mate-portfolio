import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import translationEN from "@/locales/src/i18n/en.json";
import translationHU from "@/locales/src/i18n/hu.json";
import translationRO from "@/locales/src/i18n/ro.json";

import { writeStorage } from "@/utils/storage";

export const SUPPORTED_LANGUAGES = ["en", "hu", "ro"] as const;

type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

const STORAGE_KEY = "i18nextLng";

const isSupportedLanguage = (value: string): value is SupportedLanguage =>
	SUPPORTED_LANGUAGES.some((language) => language === value);

// index.html has already chosen the language (saved choice, browser preference, English) and set it on <html>.
const startupLanguage = document.documentElement.lang;

const syncWithLanguage = (language: string) => {
	document.documentElement.lang = language;
	document.title = i18n.t("page_title");
	writeStorage(STORAGE_KEY, language);
};

void i18n
	.use(initReactI18next)
	.init({
		debug: import.meta.env.MODE === "development",
		lng: isSupportedLanguage(startupLanguage) ? startupLanguage : "en",
		supportedLngs: SUPPORTED_LANGUAGES,
		fallbackLng: "en",
		interpolation: {
			escapeValue: false,
		},
		resources: {
			en: {
				translation: translationEN,
			},
			hu: {
				translation: translationHU,
			},
			ro: {
				translation: translationRO,
			},
		},
	})
	.then(() => {
		syncWithLanguage(i18n.language);
		i18n.on("languageChanged", syncWithLanguage);
	});

export default i18n;
