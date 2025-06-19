import { Button } from "../../../../../../components/ui/button";
import { formatDate } from "../../schedule/-components/schedule-contents-table";
import { BarChart, Trash } from "lucide-react";
import { Content, ViewContent } from "./view-grid";

export function ContentList({ contents }: { contents: Content[] }) {
  console.log(contents);

  return (
    <div className="w-full bg-white rounded-lg overflow-hidden">
      <div className="grid grid-cols-12 py-3 px-4 bg-gray-50 text-xs font-medium text-gray-600">
        <div className="col-span-7">Contenido</div>
        <div className="col-span-2">Categoría</div>
        <div className="col-span-1 text-center">Estado</div>
        <div className="col-span-1 text-center">Fecha</div>
        <div className="col-span-1 text-center">Acciones</div>
      </div>

      {contents?.map((content) => (
        <div className="grid grid-cols-12 py-4 px-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
          <div className="flex flex-col items-start justify-center col-span-7 gap-1 pr-4">
            <h3 className="text-base font-medium text-gray-700 mb-1 line-clamp-2">
              {content.title}
            </h3>
          </div>

          <div className="col-span-2 flex jstify-start items-center">
            <span className="block text-xs text-indigo-600 font-medium px-2 py-0.5 rounded-2xl bg-indigo-50">
              {content.category}
            </span>
          </div>

          <div className="col-span-1 flex items-center justify-center">
            <span className="block text-xs text-indigo-600 font-medium px-2 py-0.5 rounded-2xl bg-indigo-50">
              {content.category}
            </span>
          </div>

          <div className="col-span-1 flex items-center justify-center text-xs text-gray-500">
            {formatDate(content.createdAt)}
          </div>

          <div className="col-span-1 flex items-center justify-center space-x-1">
            <ViewContent content={content.content} />
            <Button className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-100 rounded">
              <Trash
                size={14}
                className="text-gray-400 group-hover:text-red-400"
              />
            </Button>
            <Button className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-100 rounded">
              <BarChart
                size={14}
                className="text-gray-400 group-hover:text-blue-400"
              />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
