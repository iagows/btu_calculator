import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import translationEN from "./locales/en.json";
import translationPT from "./locales/pt.json";

i18n
	// detect user language
	// learn more: https://github.com/i18next/i18next-browser-languageDetector
	.use(LanguageDetector)
	// pass the i18n instance to react-i18next.
	.use(initReactI18next)
	// init i18next
	// for all options read: https://www.i18next.com/overview/configuration-options
	.init({
		fallbackLng: "pt",
		debug: true,
		load: "languageOnly",
		supportedLngs: ["en", "pt"],
		nonExplicitSupportedLngs: true,
		resources: {
			en: { translation: translationEN },
			pt: { translation: translationPT },
		},
	});

export default i18n;
