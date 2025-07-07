import { RefreshCwOff } from "lucide-react";
import { useTranslation } from "react-i18next";

const EmptyIntegrations = () => {
  const { t } = useTranslation();
  return (
    <div className="text-center grid place-items-center my-12" >
      <div className="rounded-full bg-red-500/20 dark:bg-red-500/30 p-3 mb-2">
        <RefreshCwOff className="w-6 h-6 text-destructive dark:text-destructive/90" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
        {t("seo:sync.emptyState.title")}
      </h3>
      <span className="text-sm text-gray-600 dark:text-gray-400">
        {t("seo:sync.emptyState.description")}
      </span>
    </div>
  );
};

export default EmptyIntegrations;
