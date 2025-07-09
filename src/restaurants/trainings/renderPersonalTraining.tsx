import { useState, useEffect } from "react";
import { Button } from "../../components/ui/button";
import { FilterByTitle } from "../components/trainings/filter-by-tiltle";
import { ChevronLeft, ChevronRight, Search, Filter, X, User, Mail, Users, Check, Hourglass, Timer } from "lucide-react";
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
  const [isMobileView, setIsMobileView] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  // Detectar vista móvil
  useEffect(() => {
    const checkMobileView = () => {
      const mobile = window.innerWidth < 768;
      setIsMobileView(mobile);
      // En móvil, cambiar automáticamente a vista de tarjetas
      if (mobile) {
        setViewMode('cards');
      } else {
        setViewMode('table');
      }
    };

    checkMobileView();
    window.addEventListener('resize', checkMobileView);
    return () => window.removeEventListener('resize', checkMobileView);
  }, []);

  const TOTAL_RESULTS = participantProgress.length;
  const totalPages = Math.ceil(TOTAL_RESULTS / ITEMS_PER_PAGE);

  const paginatedData = participantProgress.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const getStatusConfig = (status: string) => {
    const configs = {
      "Completado": {
        bg: "bg-green-100 dark:bg-green-900",
        text: "text-green-800 dark:text-green-200",
        icon: <Check className="w-3 h-3" />
      },
      "Pendiente": {
        bg: "bg-gray-100 dark:bg-gray-700",
        text: "text-gray-800 dark:text-gray-200",
        icon: <Hourglass className="w-3 h-3" />
      },
      "En Curso": {
        bg: "bg-yellow-100 dark:bg-yellow-900",
        text: "text-yellow-800 dark:text-yellow-200",
        icon: <Timer className="w-3 h-3" />
      },
    };
    return configs[status as keyof typeof configs] || configs["Pendiente"];
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const renderMobileCard = (user: User) => {
    const currentModule = user.progress?.moduleNumber ?? 0;
    const totalModules = 10;
    const progress = Math.round((currentModule / totalModules) * 100);
    const statusLabel = user.progress?.status ?? "Sin estado";
    const initials = user.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    const statusConfig = getStatusConfig(statusLabel);

    return (
      <div key={user.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
        {/* Header del usuario */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-800 dark:to-indigo-900 text-indigo-700 dark:text-indigo-300 font-semibold flex items-center justify-center rounded-full">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 dark:text-white truncate">{user.name}</h3>
            <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
              <Mail size={12} />
              <span className="truncate">{user.email}</span>
            </div>
          </div>
          <div className={`px-2 py-1 text-xs rounded-full font-medium ${statusConfig.bg} ${statusConfig.text} flex items-center gap-1`}>
            <span>{statusConfig.icon}</span>
            <span>{statusLabel}</span>
          </div>
        </div>

        {/* Información del puesto */}
        <div className="mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
            <Users size={14} />
            <span className="font-medium">Puesto:</span>
            <span>{user.role}</span>
          </div>
        </div>

        {/* Progreso del módulo */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Progreso del módulo
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {currentModule} de {totalModules} módulos
            </span>
          </div>

          <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full mb-2">
            <div
              className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-500 dark:text-gray-400">Completado</span>
            <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{progress}%</span>
          </div>
        </div>

        {/* Botón de acción */}
        <Button
          variant="outline"
          className="w-full px-3 py-2 text-sm dark:bg-indigo-600 dark:text-white dark:border-indigo-600 hover:dark:bg-indigo-700"
        >
          Ver detalles del progreso
        </Button>
      </div>
    );
  };

  const renderTableView = () => (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
          <tr>
            <th className="py-3 px-2 font-medium">Nombre</th>
            <th className="py-3 px-2 font-medium">Puesto</th>
            <th className="py-3 px-2 font-medium">Módulo</th>
            <th className="py-3 px-2 font-medium">Progreso</th>
            <th className="py-3 px-2 font-medium">Estado</th>
            <th className="py-3 px-2 font-medium">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {isLoading && (
            <tr>
              <td colSpan={6} className="text-center py-8 text-gray-500 dark:text-gray-400">
                <div className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
                  Cargando personal...
                </div>
              </td>
            </tr>
          )}
          {error && (
            <tr>
              <td colSpan={6} className="text-center py-8 text-red-500 dark:text-red-400">
                Error al cargar el personal de capacitación
              </td>
            </tr>
          )}
          {!isLoading && !error && paginatedData.length === 0 && (
            <tr>
              <td colSpan={6} className="text-center py-8 text-gray-500 dark:text-gray-400">
                <div className="flex flex-col items-center gap-2">
                  <User className="w-8 h-8 text-gray-400" />
                  <span>No hay personal de capacitación registrado</span>
                </div>
              </td>
            </tr>
          )}
          {!isLoading && !error && paginatedData.map((user: User) => {
            const currentModule = user.progress?.moduleNumber ?? 0;
            const totalModules = 10;
            const progress = Math.round((currentModule / totalModules) * 100);
            const statusLabel = user.progress?.status ?? "Sin estado";
            const initials = user.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
            const statusConfig = getStatusConfig(statusLabel);

            return (
              <tr key={user.id} className="border-b border-gray-100 dark:border-gray-700 last:border-none hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <td className="py-4 px-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-800 dark:to-indigo-900 text-indigo-700 dark:text-indigo-300 font-semibold flex items-center justify-center rounded-full">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 dark:text-white truncate">{user.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-2 text-gray-700 dark:text-gray-300">{user.role}</td>
                <td className="py-4 px-2 text-gray-700 dark:text-gray-300">{currentModule} de {totalModules}</td>
                <td className="py-4 px-2">
                  <div className="flex items-center gap-3 min-w-[120px]">
                    <div className="flex-1 bg-gray-200 dark:bg-gray-700 h-2 rounded-full">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300 min-w-[35px]">{progress}%</span>
                  </div>
                </td>
                <td className="py-4 px-2">
                  <span className={`px-3 py-1 text-xs rounded-full font-medium ${statusConfig.bg} ${statusConfig.text} inline-flex items-center gap-1`}>
                    <span>{statusConfig.icon}</span>
                    {statusLabel}
                  </span>
                </td>
                <td className="py-4 px-2">
                  <Button
                    variant="outline"
                    className="px-3 py-1.5 text-xs dark:bg-indigo-600 dark:text-white dark:border-indigo-600 hover:dark:bg-indigo-700"
                  >
                    Ver detalles
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const renderCardsView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {isLoading && (
        <div className="col-span-full flex items-center justify-center py-8">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
            Cargando personal...
          </div>
        </div>
      )}
      {error && (
        <div className="col-span-full text-center py-8 text-red-500 dark:text-red-400">
          Error al cargar el personal de capacitación
        </div>
      )}
      {!isLoading && !error && paginatedData.length === 0 && (
        <div className="col-span-full text-center py-12">
          <div className="flex flex-col items-center gap-4">
            <User className="w-12 h-12 text-gray-400" />
            <div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No hay personal registrado
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Agrega personal para comenzar con las capacitaciones
              </p>
            </div>
          </div>
        </div>
      )}
      {!isLoading && !error && paginatedData.map(renderMobileCard)}
    </div>
  );

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    return (
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 py-4 text-sm text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700 mt-4">
        <div className="text-center sm:text-left">
          {ITEMS_PER_PAGE * (currentPage - 1) + 1} -{" "}
          {Math.min(ITEMS_PER_PAGE * currentPage, TOTAL_RESULTS)} de {TOTAL_RESULTS} resultados
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 disabled:text-gray-300 dark:disabled:text-gray-600 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} />
          </button>

          {/* Páginas visibles en móvil (máximo 3) */}
          {Array.from({ length: Math.min(totalPages, isMobileView ? 3 : 5) }).map((_, idx) => {
            let page;
            if (totalPages <= 5 || !isMobileView) {
              page = idx + 1;
            } else {
              // Lógica para móvil
              if (currentPage <= 2) {
                page = idx + 1;
              } else if (currentPage >= totalPages - 1) {
                page = totalPages - 2 + idx;
              } else {
                page = currentPage - 1 + idx;
              }
            }

            if (page > totalPages) return null;

            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${currentPage === page
                  ? "bg-indigo-600 text-white"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
              >
                {page}
              </button>
            );
          })}

          {totalPages > 5 && !isMobileView && currentPage < totalPages - 2 && (
            <>
              <span className="px-1 text-gray-400">...</span>
              <button
                onClick={() => setCurrentPage(totalPages)}
                className={`w-8 h-8 rounded-full text-sm font-medium ${currentPage === totalPages
                  ? "bg-indigo-600 text-white"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                  }`}
              >
                {totalPages}
              </button>
            </>
          )}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 disabled:text-gray-300 dark:disabled:text-gray-600 disabled:cursor-not-allowed"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Header con filtros */}
      <div className="flex flex-col gap-4">
        {/* Título y botón de filtros */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h4 className="text-lg lg:text-xl font-semibold dark:text-white">
              Personal de capacitación
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {TOTAL_RESULTS} personas registradas
            </p>
          </div>

          {/* Controles para móvil */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              onClick={toggleFilters}
              className="flex items-center gap-2 px-2 py-1.5 text-[13px] md:hidden w-full justify-center"
              icon={<Filter size={16} />}
            >
              {showFilters ? 'Ocultar filtros' : 'Mostrar filtros'}
            </Button>
          </div>
        </div>

        {/* Filtros */}
        <div className={`
          ${isMobileView ? (showFilters ? 'block' : 'hidden') : 'block'}
          bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700
        `}>
          <div className="flex flex-col gap-4">
            <div className="flex justify-end w-full">
              <div className="flex flex-col sm:flex-row items-end gap-2 max-w-md w-full sm:justify-end">
                <div className="flex flex-col w-full sm:w-auto">
                  <label className="text-[13px] font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Buscar por nombre
                  </label>
                  <FilterByTitle />
                </div>

                <div className="w-full sm:w-auto">
                  <Button
                    variant="default"
                    className="px-3 py-2 text-[13px] flex items-center gap-2 justify-center whitespace-nowrap w-full sm:w-auto"
                    icon={<Search size={16} />}
                  >
                    Buscar
                  </Button>
                </div>
              </div>
            </div>

            {showFilters && isMobileView && (
              <div className="pt-2">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(false)}
                  className="px-2 py-1.5 text-[13px] w-full flex items-center gap-2 justify-center"
                  icon={<X size={16} />}
                >
                  Cerrar filtros
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="bg-white dark:bg-gray-800 shadow-sm rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
        <div className="p-4 lg:p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h2 className="text-base lg:text-lg font-semibold dark:text-white">Lista de personal</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Gestiona el personal que necesita capacitación
              </p>
            </div>

            {/* Selector de vista para desktop */}
            {!isMobileView && (
              <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('table')}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors ${viewMode === 'table'
                    ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                >
                  Tabla
                </button>
                <button
                  onClick={() => setViewMode('cards')}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors ${viewMode === 'cards'
                    ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                >
                  Tarjetas
                </button>
              </div>
            )}
          </div>

          {/* Contenido según el modo de vista */}
          {viewMode === 'table' ? renderTableView() : renderCardsView()}

          {/* Paginación */}
          {renderPagination()}
        </div>
      </div>
    </div>
  );
};