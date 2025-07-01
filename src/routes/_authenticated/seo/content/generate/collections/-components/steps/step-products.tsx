import { DynamicFilter } from "./-components/dynamic-filter";
import { useTranslation } from "react-i18next";
import { ManualSelection } from "./-components/manual-selection";
import { useGenerationStep } from "../../-hooks/use-generation-step";
import { DEFAULT_PRODUCTS_DATA } from "../../-context/steps-contants";
import { RefreshCcw, ShoppingBag } from "lucide-react";

export function ProductsStep() {
  const { t } = useTranslation();

  const { formData, updateFormData } = useGenerationStep(
    "products",
    DEFAULT_PRODUCTS_DATA
  );

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h2 className="text-2xl font-bold dark:text-white mb-2">
          {t("seo:generate.collections.steps.products.title")}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {t("seo:generate.collections.steps.products.description")}
        </p>
      </div>
      <div className="flex items-center justify-center gap-4 w-full min-h-98 h-auto rounded-lg">
        {formData?.productFilters === "none" ? (
          <div className="flex flex-col items-center justify-center w-1/2 h-1/2 gap-6">
            <div
              onClick={() => updateFormData({ productFilters: "dynamic" })}
              className="h-auto w-92 p-4 border bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700 rounded-2xl cursor-pointer hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded-full">
                  <RefreshCcw
                    size={17}
                    className="text-gray-600 dark:text-gray-400"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-4">
                  <div className="flex flex-col gap-3">
                    <h4 className="text-sm font-bold text-gray-600 dark:text-gray-300">
                      {t(
                        "seo:generate.collections.steps.products.buttons.dynamic.title"
                      )}
                    </h4>
                    <p className="text-xs/5 text-gray-600 dark:text-gray-400">
                      {t(
                        "seo:generate.collections.steps.products.buttons.dynamic.description"
                      )}
                    </p>
                  </div>
                  <div className="w-full flex items-center justify-start gap-2">
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                      {t(
                        "seo:generate.collections.steps.products.buttons.dynamic.tags.automatic"
                      )}
                    </span>
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs rounded-full">
                      {t(
                        "seo:generate.collections.steps.products.buttons.dynamic.tags.recommended"
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              onClick={() => updateFormData({ productFilters: "manually" })}
              className="h-auto w-92 p-4 border bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700 rounded-2xl cursor-pointer hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded-full">
                  <ShoppingBag
                    size={17}
                    className="text-gray-600 dark:text-gray-400"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-4">
                  <div className="flex flex-col gap-3">
                    <h4 className="text-sm font-bold text-gray-600 dark:text-gray-300">
                      {t(
                        "seo:generate.collections.steps.products.buttons.manual.title"
                      )}
                    </h4>
                    <p className="text-xs/5 text-gray-600 dark:text-gray-400">
                      {t(
                        "seo:generate.collections.steps.products.buttons.manual.description"
                      )}
                    </p>
                  </div>
                  <div className="w-full flex items-center justify-start gap-2">
                    <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full">
                      {t(
                        "seo:generate.collections.steps.products.buttons.manual.tags.manual"
                      )}
                    </span>
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full">
                      {t(
                        "seo:generate.collections.steps.products.buttons.manual.tags.totalControl"
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : formData?.productFilters === "dynamic" ? (
          <DynamicFilter formData={formData} updateFormData={updateFormData} />
        ) : (
          <ManualSelection
            formData={formData}
            updateFormData={updateFormData}
          />
        )}
      </div>
    </div>
  );
}
