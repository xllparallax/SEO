import { useTranslation } from "react-i18next";
import { PreviewComponent } from "./-components/preview-component";

export function PreviewStep() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-2xl font-bold dark:text-white mb-2">
          {t("seo:generate.collections.steps.preview.title")}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {t("seo:generate.collections.steps.preview.description")}
        </p>
      </div>
      <PreviewComponent />
    </div>
  );
}
