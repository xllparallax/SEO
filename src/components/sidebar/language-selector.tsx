import { useState } from "react";
import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";

export function LanguageSelector({ collapsed }: { collapsed?: boolean }) {
  const [themeMenuOpen, setThemeMenuOpen] = useState<boolean>(false);

  const { i18n } = useTranslation();

  const getLanguageText = () => {
    switch (i18n.language) {
      case "es":
        return "Español";
      case "en":
        return "English";
      default:
        return "Español";
    }
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setThemeMenuOpen(!themeMenuOpen)}
        className={`w-full flex items-center ${collapsed ? "py-2 ml-1" : "p-2"} cursor-pointer rounded-lg transition-all duration-200 text-neutral-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800`}
      >
        <div className="text-neutral-700 dark:text-gray-300">
          <Languages size={17} />
        </div>
        <span
          className={`text-xs font-semibold ml-3 transition-all duration-300 line-clamp-1 ${
            collapsed ? "opacity-0 w-0" : "opacity-100"
          }`}
        >
          {!collapsed && getLanguageText()}
        </span>
      </button>
      {themeMenuOpen && (
        <div className="absolute flex flex-col md:flex-row bottom-12 left-0 w-auto bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md z-40">
          <button
            onClick={() => changeLanguage("es")}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              i18n.language === "es"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Español
          </button>

          <button
            onClick={() => changeLanguage("en")}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              i18n.language === "en"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            English
          </button>
        </div>
      )}
    </div>
  );
}
