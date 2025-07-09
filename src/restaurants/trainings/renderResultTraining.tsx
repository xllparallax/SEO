import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Modal } from '../../components/ui/modal';
import { Eye, Users, Award, TrendingUp, Clock, CheckCircle, XCircle, ChevronLeft, ChevronRight, User, Mail, Phone, FileText } from 'lucide-react';
import { useTrainingResults } from '../hooks/use-get-training';

interface Participant {
  participant: {
    id: string;
    typeDocument: string;
    numberDocument: string;
    name: string;
    numberPhone: string;
    email: string;
    role: string;
  };
  totalModules: number;
  completedModules: number;
  averageScore: number;
  overallStatus: 'APROBADO' | 'EN_PROGRESO' | 'REPROBADO';
  evaluations: Evaluation[];
}

interface Evaluation {
  id: string;
  moduleKey: string;
  moduleNumber: number;
  answers: Answer[];
  correctAnswers: number;
  totalQuestions: number;
  scorePercentage: number;
  isPassed: boolean;
  timeSpent: number | null;
  attempts: number;
  completedAt: string;
}

interface Answer {
  isCorrect: boolean;
  explanation: string;
  questionText: string;
  correctAnswer: string | boolean;
  questionIndex: number;
  participantAnswer: string | boolean;
}

interface Training {
  id: string;
  titleTraining: string;
  typeTraining: string;
  descriptionTraining: string;
  status: string;
  createdAt: string;
}

interface RenderResultsTrainingProps {
  organizationId: string;
  trainingsData?: Training[];
}

export function RenderResultsTraining({ organizationId, trainingsData }: RenderResultsTrainingProps) {
  const [selectedTrainingId, setSelectedTrainingId] = useState<string>('');
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);

  // Paginación
  const ITEMS_PER_PAGE = 10;
  const [currentPage, setCurrentPage] = useState(1);

  const { data: resultsData, isLoading, error } = useTrainingResults(organizationId, selectedTrainingId)

  // Detectar vista móvil
  useEffect(() => {
    const checkMobileView = () => {
      setIsMobileView(window.innerWidth < 768)
    }

    checkMobileView()
    window.addEventListener('resize', checkMobileView)
    return () => window.removeEventListener('resize', checkMobileView)
  }, [])

  // Resetear página cuando cambie la capacitación
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedTrainingId])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APROBADO':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'REPROBADO':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'EN_PROGRESO':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const getStatusParse = (status: string) => {
    switch (status) {
      case 'APROBADO':
        return 'Aprobado';
      case 'REPROBADO':
        return 'Reprobado';
      case 'EN_PROGRESO':
        return 'En progreso';
      default:
        return 'Sin estado';
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'APROBADO':
        return <CheckCircle className="w-4 h-4" />;
      case 'REPROBADO':
        return <XCircle className="w-4 h-4" />;
      case 'EN_PROGRESO':
        return <Clock className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const openParticipantModal = (participant: Participant) => {
    setSelectedParticipant(participant);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedParticipant(null);
    setIsModalOpen(false);
  };

  // Datos paginados
  const participants = resultsData?.participants || []
  const totalResults = participants.length
  const totalPages = Math.ceil(totalResults / ITEMS_PER_PAGE)
  const paginatedData = participants.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    return (
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 lg:px-6 py-4 text-sm text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center sm:text-left">
          {ITEMS_PER_PAGE * (currentPage - 1) + 1} -{" "}
          {Math.min(ITEMS_PER_PAGE * currentPage, totalResults)} de {totalResults} resultados
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 disabled:text-gray-300 dark:disabled:text-gray-600 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} />
          </button>

          {/* Páginas visibles */}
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

  const renderMobileCard = (participantData: Participant) => (
    <div key={participantData.participant.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-800 dark:to-indigo-900 text-indigo-700 dark:text-indigo-300 font-semibold flex items-center justify-center rounded-full flex-shrink-0">
          {participantData.participant.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 dark:text-white text-sm leading-tight break-words">
            {participantData.participant.name}
          </h3>
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mt-1">
            <Mail size={12} />
            <span className="truncate">{participantData.participant.email}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mt-1">
            <User size={12} />
            <span>{participantData.participant.role}</span>
          </div>
        </div>
        <div className={`px-2 py-1 text-xs rounded-full font-medium ${getStatusColor(participantData.overallStatus)} flex items-center gap-1 flex-shrink-0`}>
          {getStatusIcon(participantData.overallStatus)}
          <span>{getStatusParse(participantData.overallStatus)}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Progreso</div>
          <div className="text-xs font-semibold text-gray-900 dark:text-white mb-2">
            {participantData.completedModules}/{participantData.totalModules} módulos
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${(participantData.completedModules / participantData.totalModules) * 100}%`
              }}
            />
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Award size={14} className="text-yellow-500" />
            <span className="text-xs text-gray-600 dark:text-gray-400">Promedio</span>
          </div>
          <span className="text-lg font-semibold text-gray-900 dark:text-white">
            {participantData.averageScore}%
          </span>
        </div>
      </div>

      {/* Action Button */}
      <Button
        variant="outline"
        className="w-full px-2 py-1.5 text-sm dark:bg-indigo-600 dark:text-white dark:border-indigo-600 hover:dark:bg-indigo-700 flex items-center gap-2 justify-center"
        onClick={() => openParticipantModal(participantData)}
        icon={<Eye size={16} />}
      >
        Ver detalles completos
      </Button>
    </div>
  );

  const renderTableView = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Participante
            </th>
            <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Rol
            </th>
            <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Progreso
            </th>
            <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Promedio
            </th>
            <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Estado
            </th>
            <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {paginatedData.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-4 lg:px-6 py-12 text-center">
                <div className="flex flex-col items-center gap-4">
                  <Users className="w-12 h-12 text-gray-400" />
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No hay participantes
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      {selectedTrainingId ? 'No hay resultados para esta capacitación' : 'Selecciona una capacitación para ver los resultados'}
                    </p>
                  </div>
                </div>
              </td>
            </tr>
          ) : (
            paginatedData.map((participantData: Participant) => (
              <tr key={participantData.participant.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-800 dark:to-indigo-900 text-indigo-700 dark:text-indigo-300 font-semibold flex items-center justify-center rounded-full flex-shrink-0">
                      {participantData.participant.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {participantData.participant.name}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {participantData.participant.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {participantData.participant.role}
                </td>
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900 dark:text-white mb-1">
                    {participantData.completedModules}/{participantData.totalModules} módulos
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${(participantData.completedModules / participantData.totalModules) * 100}%`
                      }}
                    />
                  </div>
                </td>
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Award className="w-4 h-4 text-yellow-500 mr-1" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {participantData.averageScore}%
                    </span>
                  </div>
                </td>
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(participantData.overallStatus)}`}>
                    {getStatusIcon(participantData.overallStatus)}
                    <span className="ml-1">{getStatusParse(participantData.overallStatus)}</span>
                  </span>
                </td>
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-right">
                  <Button
                    variant="outline"
                    onClick={() => openParticipantModal(participantData)}
                    className="flex items-center px-3 py-1.5 text-xs dark:bg-indigo-600 dark:text-white dark:border-indigo-600 hover:dark:bg-indigo-700"
                    icon={<Eye className="w-4 h-4 mr-1" />}
                  >
                    Ver detalles
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Selector de capacitación */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-4 dark:text-white">Seleccionar Capacitación</h3>
        <select
          value={selectedTrainingId}
          onChange={(e) => setSelectedTrainingId(e.target.value)}
          className="w-full md:w-1/2 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="">Seleccione una capacitación...</option>
          {trainingsData?.map((training) => (
            <option key={training.id} value={training.id}>
              {training.titleTraining} - {training.typeTraining}
            </option>
          ))}
        </select>
      </div>

      {/* Información de la capacitación y resumen */}
      {resultsData && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: <Users className="w-8 h-8 text-blue-500" />,
              label: 'Total Participantes',
              value: resultsData.summary.totalParticipants,
            },
            {
              icon: <CheckCircle className="w-8 h-8 text-green-500" />,
              label: 'Aprobados',
              value: resultsData.summary.participantsApproved,
            },
            {
              icon: <Clock className="w-8 h-8 text-yellow-500" />,
              label: 'En Progreso',
              value: resultsData.summary.participantsInProgress,
            },
            {
              icon: <TrendingUp className="w-8 h-8 text-purple-500" />,
              label: 'Promedio General',
              value: `${resultsData.summary.overallAverageScore}%`,
            },
          ].map(({ icon, label, value }, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-800 rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                {icon}
                <div className="mt-2 sm:mt-0 sm:ml-4">
                  <p className="text-xs font-medium text-gray-600 dark:text-gray-400">{label}</p>
                  <p className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Información de la capacitación */}
      {resultsData && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-2 dark:text-white">{resultsData.trainingInfo.trainingTitle}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Total de módulos: {resultsData.trainingInfo.totalModules}
          </p>
        </div>
      )}

      {/* Estados de carga */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
            Cargando resultados...
          </div>
        </div>
      )}

      {error && (
        <div className="text-center py-8 text-red-500 dark:text-red-400">
          Error al cargar los resultados
        </div>
      )}

      {/* Tabla/Cards de participantes */}
      {resultsData && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="px-4 lg:px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-lg font-semibold dark:text-white">Resultados por Participante</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {totalResults} participantes encontrados
                </p>
              </div>
            </div>
          </div>

          {/* Contenido responsive */}
          <div className="p-4 lg:p-0">
            {isMobileView ? (
              <div className="grid grid-cols-1 gap-4">
                {paginatedData.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="flex flex-col items-center gap-4">
                      <Users className="w-12 h-12 text-gray-400" />
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                          No hay participantes
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400">
                          {selectedTrainingId ? 'No hay resultados para esta capacitación' : 'Selecciona una capacitación para ver los resultados'}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  paginatedData.map(renderMobileCard)
                )}
              </div>
            ) : (
              renderTableView()
            )}
          </div>

          {/* Paginación */}
          {renderPagination()}
        </div>
      )}

      {/* Modal de detalles del participante */}
      {selectedParticipant && (
        <Modal
          open={isModalOpen}
          onClose={closeModal}
          className="max-w-[95vw] sm:max-w-4xl max-h-[90vh] overflow-y-auto dark:bg-gray-900 mx-4"
        >
          <div className="p-4 lg:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h3 className="text-xl font-semibold dark:text-white">
                Detalles de {selectedParticipant.participant.name}
              </h3>
            </div>

            {/* Información del participante */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
                    <Mail size={14} />
                    Email
                  </p>
                  <p className="text-sm text-gray-900 dark:text-white break-words">{selectedParticipant.participant.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
                    <User size={14} />
                    Rol
                  </p>
                  <p className="text-sm text-gray-900 dark:text-white">{selectedParticipant.participant.role}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
                    <FileText size={14} />
                    Documento
                  </p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {selectedParticipant.participant.typeDocument}: {selectedParticipant.participant.numberDocument}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
                    <Phone size={14} />
                    Teléfono
                  </p>
                  <p className="text-sm text-gray-900 dark:text-white">{selectedParticipant.participant.numberPhone}</p>
                </div>
              </div>
            </div>

            {/* Evaluaciones del participante */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold dark:text-white">Evaluaciones Completadas</h4>
              {selectedParticipant.evaluations.map((evaluation) => (
                <div key={evaluation.id} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <h5 className="font-medium dark:text-white">
                      Módulo {evaluation.moduleNumber}
                    </h5>
                    <div className="flex items-center gap-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${evaluation.isPassed
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                        }`}>
                        {evaluation.isPassed ? 'Aprobado' : 'Reprobado'}
                      </span>
                      <span className="text-sm font-medium dark:text-white">
                        {evaluation.scorePercentage}%
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 text-sm">
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Respuestas correctas</p>
                        <p className="font-medium dark:text-white">{evaluation.correctAnswers}/{evaluation.totalQuestions}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Intentos</p>
                        <p className="font-medium dark:text-white">{evaluation.attempts}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Tiempo dedicado</p>
                        <p className="font-medium dark:text-white">{evaluation.timeSpent ? `${evaluation.timeSpent} min` : 'N/A'}</p>
                      </div>
                    </div>

                    {/* Respuestas detalladas */}
                    <div className="space-y-3">
                      <h6 className="font-medium text-sm dark:text-white">Respuestas:</h6>
                      {evaluation.answers.map((answer, index) => (
                        <div key={index} className={`p-3 rounded border-l-4 ${answer.isCorrect
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                          : 'border-red-500 bg-red-50 dark:bg-red-900/20'
                          }`}>
                          <p className="font-medium text-sm dark:text-white mb-2 break-words">
                            Pregunta {answer.questionIndex + 1}: {answer.questionText}
                          </p>
                          <div className="text-xs space-y-1">
                            <p className="dark:text-gray-300">
                              <span className="font-medium">Respuesta correcta:</span> {String(answer.correctAnswer)}
                            </p>
                            <p className="dark:text-gray-300">
                              <span className="font-medium">Respuesta del participante:</span> {String(answer.participantAnswer)}
                            </p>
                            <p className="dark:text-gray-300 break-words">
                              <span className="font-medium">Explicación:</span> {answer.explanation}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}