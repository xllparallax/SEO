import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import Backend from "i18next-http-backend";

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  // @ts-expect-error All
  .init({
    fallbackLng: "es",
    debug: false,

    interpolation: {
      escapeValue: false,
    },

    backend: {
      loadPath: "/locales/{{lng}}/{{ns}}.json",
    },

    detection: {
      order: ["localStorage", "navigator", "htmlTag", "path", "subdomain"],
      caches: ["localStorage"],
      lookupLocalStorage: "i18nextLng",
      convertDetectedLanguage: (lng: string) => lng,
      checkWhitelist: true,
    },

    supportedLngs: ["es", "en"],
    nonExplicitSupportedLngs: true,

    defaultNS: "common",
    ns: ["common", "auth", "seo", "restaurant"],
  });

export default i18n;
