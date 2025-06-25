import { useGeneration } from "../-context/generation-provaider";
import { useTranslation } from "react-i18next";
import { FileText, Plus, Trash } from "lucide-react";

export function GenerationSidebar() {
  const { t } = useTranslation();
  const {
    generations,
    currentGeneration,
    createGeneration,
    selectGeneration,
    deleteGeneration,
  } = useGeneration();

  const handleCreateGeneration = () => {
    createGeneration();
  };

  const handleDeleteGeneration = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(t("seo:generate.sidebar.confirmDelete"))) {
      deleteGeneration(id);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("es", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-200">
          Chats
        </h3>
        <button
          onClick={handleCreateGeneration}
          className="inline-flex items-center p-2 bg-blue-50 dark:bg-blue-900/60 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/90 transition-colors"
          title={t("seo:generate.sidebar.createNew")}
        >
          <Plus size={16} className="text-blue-600" />
        </button>
      </div>

      {generations.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 text-center py-8">
          <FileText size={30} className="text-gray-400 dark:text-gray-400" />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {generations.map((generation) => (
            <div
              key={generation.id}
              onClick={() => selectGeneration(generation.id)}
              className={`group relative p-3 rounded-lg border cursor-pointer transition-all ${
                currentGeneration?.id === generation.id
                  ? "bg-indigo-50 dark:bg-indigo-900/30 border-2 border-indigo-50 dark:border-indigo-900/30"
                  : "bg-gray-50 dark:bg-gray-900 border border-white dark:border-gray-900 hover:border-gray-300 dark:hover:border-gray-600"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-gray-200 line-clamp-1 truncate">
                    {generation.name}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDate(generation.updatedAt)}
                  </p>
                  {/* <div className="flex items-center mt-2">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
                        ${
                          generation.currentStep === "information"
                            ? "bg-gray-100 text-gray-800"
                            : generation.currentStep === "products"
                              ? "bg-blue-100 text-blue-800"
                              : generation.currentStep === "banner"
                                ? "bg-purple-100 text-purple-800"
                                : "bg-green-100 text-green-800"
                        }`}
                    >
                      {t(`seo:generate.steps.${generation.currentStep}.title`)}
                    </span>
                  </div> */}
                </div>

                <button
                  onClick={(e) => handleDeleteGeneration(generation.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all"
                >
                  <Trash className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
