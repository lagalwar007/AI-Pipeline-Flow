export const getBrowserLang = () => {
    const lang = navigator.language || navigator.userLanguage;

    if (lang.startsWith("es")) return "es";
    return "en";
};
