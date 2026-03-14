import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        welcome: "Welcome to UrjaDhara",
        dashboard: "Dashboard",
        login: "Admin Login"
      }
    },
    hi: {
      translation: {
        welcome: "उर्जा धारा में आपका स्वागत है",
        dashboard: "डैशबोर्ड",
        login: "प्रशासन लॉगिन"
      }
    }
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;