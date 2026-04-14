import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { enLang } from "./en";
import { esLang } from "./es";
import { getBrowserLang } from "../utils/utils";

i18n.use(initReactI18next).init({
    resources: {
        en: {
            translation: enLang,
        },
        es: {
            translation: esLang,
        },
    },
    lng: getBrowserLang(),
    fallbackLng: "en",
    interpolation: {
        escapeValue: false,
    },
});

export default i18n;
