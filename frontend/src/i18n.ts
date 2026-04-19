import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";

// Define supported languages
const supportedLanguages = ["en", "fr", "de", "sv", "da", "no", "fi", "tr"];

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    supportedLngs: supportedLanguages,
    nonExplicitSupportedLngs: true, // Allows en-US to be treated as en
    load: "languageOnly", // Only requests /locales/en/... not en-US

    backend: {
      loadPath: "/locales/{{lng}}/translation.json",
    },

    // debug: true, // Set to false in production

    interpolation: {
      escapeValue: false, // React handles XSS automatically
    },

    // Use '.' so nested keys work: t('form.next'), t('sds.ptw.title'), etc.
    keySeparator: ".",
    nsSeparator: ":",
  });

export default i18n;
