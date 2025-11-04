import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";

// Import translation files
import en from "./locales/en.json";

const locales = Localization.getLocales();

const deviceLanguage = locales[0]?.languageTag || "en";

i18n.use(initReactI18next).init({
  compatibilityJSON: "v4",
  lng: deviceLanguage, // Set initial language
  fallbackLng: "en",
  resources: {
    en: { translation: en },
  },
  interpolation: {
    escapeValue: false, // not needed for react-native
  },
});

export default i18n;
