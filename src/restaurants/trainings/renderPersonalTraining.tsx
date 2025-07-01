import { useState } from "react";
import { Button } from "../../components/ui/button";
import { FilterByTitle } from "../components/trainings/filter-by-tiltle";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getListParticipantProgress } from "../hooks/use-get-training";

interface trainigParticipantProps {
  organizationId: string
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  progress?: {
    moduleNumber: number;
    progressPercentage: number;
    completedModules: number;
    totalModules: number;
    status: string
  };
}

export const RenderPersonalTraining: React.FC<trainigParticipantProps> = ({
  organizationId
}) => {

  const { data, isLoading, error } = getListParticipantProgress(organizationId)
  const participantProgress = data?.data ?? []

  const ITEMS_PER_PAGE = 6;
  const [currentPage, setCurrentPage] = useState(1);

  const TOTAL_RESULTS = participantProgress.length;
  const totalPages = Math.ceil(TOTAL_RESULTS / ITEMS_PER_PAGE);

  const paginatedData = participantProgress.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <>
      <div className="flex flex-row justify-between items-center gap-5 mb-4 px-4 py-2">
        <h4 className="text-lg font-semibold dark:text-white">Personal de capacitación</h4>

        <div className="flex flex-row items-center justify-center gap-2">
          <FilterByTitle />
          <Button variant="outline" className="px-2 py-1.5 text-xs dark:bg-indigo-600 dark:text-gray-300">
            Buscar
          </Button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow-sm rounded-xl p-6">
        <div className="mb-6">
          <h2 className="text-sm font-semibold dark:text-gray-100 ">Lista de personal</h2>
          <p className="text-xs text-gray-500 dark:text-gray-200 ">Gestiona el personal que necesita capacitación</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-gray-400 dark:text-gray-200 border-b">
              <tr>
                <th className="py-2">Nombre</th>
                <th>Puesto</th>
                <th>Modulo</th>
                <th>Progreso</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-gray-500 dark:text-white">Cargando resultados...</td>
                </tr>
              )}
              {error && (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-red-500 dark:text-red-400">Error al cargar los resultados</td>
                </tr>
              )}
              {!isLoading && !error && paginatedData.map((user: User) => {
                const currentModule = user.progress?.moduleNumber ?? 0;
                const totalModules = 10;
                const progress = Math.round((currentModule / totalModules) * 100);
                const statusLabel = user.progress?.status ?? "Sin estado";
                const initials = user.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

                const statusColor = {
                  "Completado": "bg-green-100 text-green-800",
                  "Pendiente": "bg-gray-100 text-gray-800",
                  "En progreso": "bg-yellow-100 text-yellow-800",
                }[statusLabel] ?? "bg-gray-100 text-gray-800";

                return (
                  <tr key={user.id} className="border-b last:border-none">
                    <td className="flex items-center gap-3 py-4">
                      <div className="w-9 h-9 bg-gray-200 text-gray-600 font-semibold flex items-center justify-center rounded-full">
                        {initials}
                      </div>
                      <div>
                        <p className="font-medium text-black dark:text-gray-300">{user.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
                      </div>
                    </td>
                    <td className="text-gray-700 dark:text-gray-300">{user.role}</td>
                    <td className="dark:text-gray-300">{currentModule} de {totalModules}</td>
                    <td className="w-40">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 h-2 rounded-full">
                          <div
                            className="bg-black dark:bg-indigo-600 h-2 rounded-full"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-gray-700 dark:text-gray-300 mr-4">{progress}%</span>
                      </div>
                    </td>
                    <td>
                      <span className={`px-3 py-1 text-xs rounded-full font-medium ${statusColor}`}>
                        {statusLabel}
                      </span>
                    </td>
                    <td>
                      <Button variant="outline" className="px-2 py-1.5 text-xs dark:bg-indigo-600 dark:text-gray-300">
                        Ver detalles
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-2 py-4 text-sm text-gray-700 dark:text-gray-300 border-t mt-2">
          <div>
            {ITEMS_PER_PAGE * (currentPage - 1) + 1} -{" "}
            {Math.min(ITEMS_PER_PAGE * currentPage, TOTAL_RESULTS)} de {TOTAL_RESULTS} resultados
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-2 py-1 text-gray-600 hover:text-black disabled:text-gray-300"
            >
              <ChevronLeft size={14} />
            </button>

            {Array.from({ length: Math.min(totalPages, 3) }).map((_, idx) => {
              const page = idx + 1;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-full text-sm font-medium dark:text-gray-400 ${currentPage === page
                    ? "bg-indigo-600 text-white dark:text-white"
                    : "text-gray-600 hover:text-black"
                    }`}
                >
                  {page}
                </button>
              );
            })}

            {totalPages > 3 && (
              <>
                <span className="px-1 text-gray-400">...</span>
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  className={`w-8 h-8 rounded-full text-sm font-medium ${currentPage === totalPages
                    ? "bg-indigo-600 text-white"
                    : "text-gray-600 hover:text-black"
                    }`}
                >
                  {totalPages}
                </button>
              </>
            )}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-2 py-1 text-gray-600 hover:text-black disabled:text-gray-300"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
