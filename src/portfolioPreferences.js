import { useLayoutEffect, useState } from "react";

export function usePortfolioPreferences() {
  const [language, setLanguage] = useState(
    document.documentElement.lang === "ar" ? "ar" : "en",
  );
  const [theme, setTheme] = useState(
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-language", language);
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Preferences still apply when browser storage is unavailable.
    }
  }, [language, theme]);

  return { language, setLanguage, theme, setTheme };
}
