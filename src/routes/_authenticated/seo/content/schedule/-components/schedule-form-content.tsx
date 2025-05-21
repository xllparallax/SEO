import { Clock, Calendar } from "lucide-react";
import { v4 as uuid } from "uuid";
import { useSchedule } from "../-hooks/use-schedule";
import { useGetSiteCategories } from "../-hooks/use-get-site-categories";
import { Button } from "../../../../../../components/ui/button";

type Lenguage = "es" | "en";

export interface Schedule {
  contentId: string;
  language: Lenguage;
  cronExpression: string;
  isRecurring: boolean;
  keyword: string;
  category: string;
  scheduledFor: string;
  typeContent: string;
  publishedAt: string;
  status: string;
}

export function ScheduleFormContent() {
  const { formData, handleOnChange, scheduleContent, isPending } =
    useSchedule();

  const { categories } = useGetSiteCategories();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        scheduleContent({ ...formData, contentId: uuid() });
      }}
      className="flex flex-col gap-6 h-full bg-white rounded-2xl p-6"
    >
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-50 rounded-lg">
          <Clock size={16} className="text-indigo-500" />
        </div>
        <h2 className="text-xs text-neutral-700">Programar Nuevo Contenido</h2>
      </div>

      <div className="flex flex-col gap-5">
        <div className="space-y-3">
          <label className="text-xs text-neutral-700 flex items-center gap-2">
            Keyword
          </label>
          <input
            name="keyword"
            type="text"
            value={formData.keyword}
            onChange={handleOnChange}
            placeholder="Escribe la keyword de tu contenido"
            className="w-full px-3 py-2 border border-gray-300 text-xs rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        <div className="space-y-3">
          <label className="text-xs text-neutral-700 flex items-center gap-2">
            Contenido
          </label>
          <select
            name="typeContent"
            value={formData.typeContent}
            onChange={handleOnChange}
            className="w-full px-3 py-2 border border-gray-300 text-xs rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="Recipe">Receta</option>
          </select>
        </div>

        <div className="space-y-3">
          <label className="text-xs text-neutral-700 flex items-center gap-2">
            Categoría
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleOnChange}
            className="w-full px-3 py-2 border border-gray-300 text-xs rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {categories?.map((category: any) => (
              <option value={category.id}>{category.name}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs text-neutral-700 flex items-center gap-2">
              <div className="p-2 bg-purple-50 rounded-lg">
                <Calendar size={14} className="text-purple-500" />
              </div>
              Fecha de Generación
            </label>
            <input
              name="scheduledFor"
              type="datetime-local"
              value={formData.scheduledFor}
              onChange={handleOnChange}
              className="w-full text-xs px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>

        <Button
          isLoading={isPending}
          className="w-full py-2 bg-indigo-600 text-white text-xs rounded-lg hover:bg-indigo-700 transition-colors cursor-pointer flex justify-center items-center"
        >
          Programar Contenido
        </Button>
      </div>
    </form>
  );
}
