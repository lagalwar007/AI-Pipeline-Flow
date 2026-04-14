import { useTranslation } from "react-i18next";
export const LanguageSwitcher = () => {
    const { i18n, t } = useTranslation();
    const changeLang = (lang) => {
        i18n.changeLanguage(lang);
        // localStorage.setItem("lang", lang);
    };
    return (
        <div className="mt-5 pt-4 border-t border-slate-700">
            <p className="text-xs text-gray-400 mb-2">{t("language")}</p>

            <div className="flex gap-2">
                <select
                    value={i18n.language}
                    onChange={(e) => changeLang(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-600 rounded-lg px-2 py-1 text-sm"
                >
                    <option value="en">🇺🇸 English</option>
                    <option value="es">🇪🇸 Español</option>
                </select>
            </div>
        </div>
    );
};
