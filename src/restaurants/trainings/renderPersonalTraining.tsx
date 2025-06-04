import { useState } from "react";
import { Button } from "../../components/ui/button";
import { FilterByTitle } from "../components/trainings/filter-by-tiltle";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { sampleData } from "./mockData";

const getProgress = (completed: number, total: number) =>
  Math.round((completed / total) * 100);

const getStatus = (progress: number) => {
  if (progress === 100) return { label: "Completado", color: "bg-green-100 text-green-800" };
  if (progress === 0) return { label: "Pendiente", color: "bg-gray-100 text-gray-800" };
  return { label: "En progreso", color: "bg-yellow-100 text-yellow-800" };
};

export const RenderPersonalTraining = () => {
  const ITEMS_PER_PAGE = 6;
  const [currentPage, setCurrentPage] = useState(1);

  const TOTAL_RESULTS = sampleData.length;
  const totalPages = Math.ceil(TOTAL_RESULTS / ITEMS_PER_PAGE);

  const paginatedData = sampleData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <>
      <div className="flex flex-row justify-between items-center gap-5 mb-4 px-4 py-2">
        <h4 className="text-lg font-semibold">Personal de capacitación</h4>

        <div className="flex flex-row items-center justify-center gap-2">
          <FilterByTitle />
          <Button variant="outline" className="px-2 py-1.5 text-xs">
            Buscar
          </Button>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-xl p-6">
        <div className="mb-6">
          <h2 className="text-sm font-semibold">Lista de personal</h2>
          <p className="text-xs text-gray-500">Gestiona el personal que necesita capacitación</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-gray-400 border-b">
              <tr>
                <th className="py-2">Nombre</th>
                <th>Puesto</th>
                <th>Capacitaciones</th>
                <th>Progreso</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((user, idx) => {
                const progress = getProgress(user.completed, user.total);
                const status = getStatus(progress);
                const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

                return (
                  <tr key={idx} className="border-b last:border-none">
                    <td className="flex items-center gap-3 py-4">
                      <div className="w-9 h-9 bg-gray-200 text-gray-600 font-semibold flex items-center justify-center rounded-full">
                        {initials}
                      </div>
                      <div>
                        <p className="font-medium text-black">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </td>
                    <td className="text-gray-700">{user.position}</td>
                    <td>{user.completed} de {user.total}</td>
                    <td className="w-40">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 h-2 rounded-full">
                          <div
                            className="bg-black h-2 rounded-full"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-gray-700">{progress}%</span>
                      </div>
                    </td>
                    <td>
                      <span className={`px-3 py-1 text-xs rounded-full font-medium ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                    <td>
                      <Button variant="outline" className="px-2 py-1.5 text-xs">Ver detalles</Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-2 py-4 text-sm text-gray-700 border-t mt-2">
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
                  className={`w-8 h-8 rounded-full text-sm font-medium ${
                    currentPage === page
                      ? "bg-indigo-600 text-white"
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
                  className={`w-8 h-8 rounded-full text-sm font-medium ${
                    currentPage === totalPages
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
