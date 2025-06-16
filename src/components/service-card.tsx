import { ChevronRight, MessageCircle, Search, ShoppingBag } from "lucide-react";

export function ServicesCards() {
  return (
    <div className="flex flex-wrap items-center gap-7 w-full">
      <div className="flex flex-col items-center h-auto w-72 border border-gray-200 dark:border-gray-700 rounded-2xl bg-white overflow-hidden">
        <div className="flex items-center justify-center h-42 w-full bg-gradient-to-br from-blue-200 to-blue-400">
          <Search size={40} className="text-white dark:text-gray-900" />
        </div>
        <div className="flex flex-col gap-2 w-full p-5 dark:bg-gray-800">
          <h2 className="text-sm font-semibold text-neutral-700 dark:text-gray-200">
            Seo Inteligente
          </h2>
          <p className="text-xs text-neutral-600 dark:text-gray-200">
            Optimiza tu contenido y mejora el posicionamiento de tu tienda.
          </p>
          <div className="flex items-center justify-end">
            <ChevronRight className="text-blue-400" />
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center h-auto w-72 border border-gray-200 dark:border-gray-700 rounded-2xl bg-white overflow-hidden">
        <div className="flex items-center justify-center h-42 w-full bg-gradient-to-br from-purple-200 to-purple-400">
          <MessageCircle size={40} className="text-white dark:text-gray-900" />
        </div>
        <div className="flex flex-col gap-2 w-full p-5 dark:bg-gray-800">
          <h2 className="text-sm font-semibold text-neutral-700 dark:text-gray-200">
            Agentes Virtuales
          </h2>
          <p className="text-xs text-neutral-600 dark:text-gray-200">
            Asistentes virtuales para atención al cliente y gestión de reservas.
          </p>
          <div className="flex items-center justify-end">
            <ChevronRight className="text-purple-400" />
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center h-auto w-72 border border-gray-200 dark:border-gray-700 rounded-2xl bg-white overflow-hidden">
        <div className="flex items-center justify-center h-42 w-full bg-gradient-to-br from-green-200 to-green-400">
          <ShoppingBag size={40} className="text-white dark:text-gray-900" />
        </div>
        <div className="flex flex-col gap-2 w-full p-5 dark:bg-gray-800">
          <h2 className="text-sm font-semibold text-neutral-700 dark:text-gray-200">
            Retail Inteligente
          </h2>
          <p className="text-xs text-neutral-600 dark:text-gray-200">
            Analiza los precios de tus productos en diferentes marketplaces.
          </p>
          <div className="flex items-center justify-end">
            <ChevronRight size={24} className="text-green-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
