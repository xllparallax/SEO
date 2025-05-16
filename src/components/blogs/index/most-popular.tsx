import { Crown } from "lucide-react";

export function MostPopularBlogs() {
  return (
    <div className="flex flex-col h-full w-full bg-white rounded-lg p-4">
      <div className="flex w-full items-center justify-between mb-3">
        <p className="text-xs text-gray-500 font-semibold">Blog más popular</p>
        <div className="rounded-lg p-2 bg-yellow-100">
          <Crown size={18} className="text-yellow-600" />
        </div>
      </div>
      <div className="w-full h-full flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <span className="block text-xs text-indigo-600 font-medium px-2 py-0.5 rounded-2xl bg-indigo-50">
            Categoría
          </span>
          <span className="text-xs font-medium text-gray-500">5 de abril</span>
        </div>
        <div className="flex flex-col w-full gap-2">
          <p className="text-base/tight font-medium text-gray-800 line-clamp-2">
            10 Tendencias de Diseño Web que Dominarán el Mercado Este Año.
          </p>
          <span className="text-xs text-gray-500 line-clamp-2">
            Una guía paso a paso sobre cómo implementar estrategias efectivas de
            email marketing específicamente diseñadas para aumentar las
            conversiones en tiendas online.
          </span>
        </div>
        <div className="h-14 w-full grid grid-cols-3 gap-4 rounded-lg">
          <div className="flex flex-col p-2 items-center justify-center w-full bg-gray-50">
            <p className="text-xs font-medium text-gray-500">Impresiones</p>
            <span className="text-lg font-bold text-gray-700">2.3k</span>
          </div>
          <div className="flex flex-col p-2 items-center justify-center w-full bg-gray-50">
            <p className="text-xs font-medium text-gray-500">Impresiones</p>
            <span className="text-lg font-bold text-gray-700">2.3k</span>
          </div>
          <div className="flex flex-col p-2 items-center justify-center w-full bg-gray-50">
            <p className="text-xs font-medium text-gray-500">Impresiones</p>
            <span className="text-lg font-bold text-gray-700">2.3k</span>
          </div>
        </div>
      </div>
    </div>
  );
}
