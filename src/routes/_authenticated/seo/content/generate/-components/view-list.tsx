import { Button } from "../../../../../../components/ui/button";
import { formatDate } from "../../schedule/-components/schedule-contents-table";
import { useTranslation } from "react-i18next";
import { Content, ViewContent } from "./view-grid";
import { ChartNoAxesColumnIncreasing, Trash } from "lucide-react";

export function ContentList({
  contents,
  isLoading,
}: {
  contents: Content[];
  isLoading: boolean;
}) {
  const { t } = useTranslation();

  return isLoading ? (
    <div></div>
  ) : (
    <div className="w-full bg-transparent dark:bg-transparent rounded-lg overflow-hidden">
      <div className="grid grid-cols-12 py-3 px-4 text-xs text-center text-gray-600 dark:text-white font-bold">
        <div className="flex items-center col-span-7">
          {t("seo:content.list.headers.content")}
        </div>
        <div className="flex items-center col-span-2">
          {t("seo:content.list.headers.category")}
        </div>
        <div className="flex items-center col-span-1">
          {t("seo:content.list.headers.status")}
        </div>
        <div className="flex items-center col-span-1">
          {t("seo:content.list.headers.date")}
        </div>
        <div className="flex items-center col-span-1">
          {t("seo:content.list.headers.actions")}
        </div>
      </div>

      {contents?.map((content) => (
        <div
          key={content.id || content.title}
          className="grid grid-cols-12 py-4 px-4 border-b bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          <div className="flex flex-col items-start justify-center col-span-7 gap-1 pr-4">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-100 line-clamp-1">
              {content.title}
            </h3>
          </div>

          <div className="col-span-2 flex jstify-start items-center">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-100 line-clamp-1">
              {content.category || "Uncategorized"}
            </span>
          </div>

          <div className="col-span-1 flex jstify-start items-center">
            <span className="block text-xs text-indigo-600 dark:text-indigo-100 font-medium px-2 py-1 rounded-2xl bg-indigo-50 dark:bg-indigo-700 capitalize">
              {content.status}
            </span>
          </div>

          <div className="col-span-1 flex jstify-start items-center">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-100 line-clamp-1">
              {formatDate(content.createdAt)}
            </span>
          </div>

          <div className="col-span-1 flex items-center justify-center space-x-1">
            <ViewContent content={content.content} />
            <Button
              className="py-1.5 px-2 bg-white hover:bg-gray-50 dark:bg-transparent dark:hover:bg-gray-700 rounded-full transition-all border-none"
              icon={
                <Trash
                  size={14}
                  className="text-gray-500 dark:text-gray-400 group-hover:text-red-400 "
                />
              }
            />
            <Button
              className="py-1.5 px-2 bg-white hover:bg-gray-50 dark:bg-transparent dark:hover:bg-gray-700 rounded-full transition-all border-none"
              icon={
                <ChartNoAxesColumnIncreasing
                  size={14}
                  className="text-gray-500 dark:text-gray-400 group-hover:text-blue-400"
                />
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}
