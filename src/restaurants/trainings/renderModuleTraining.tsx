import { Button } from "../../components/ui/button"
import { Training } from "../../types"
import { useMemo, useState, useEffect } from "react"
import { Search, Filter, X, BookOpen, HelpCircle, CheckCircle, FileText, ArrowLeft, Eye, BookCheck, Book, BookOpenCheck } from "lucide-react"

interface TrainingModuleProps {
  training?: Training | null
  trainingData?: any
}

interface TrainingInfo {
  id: string
  typeTraining: string
  titleTraining: string
  moduleCount: number
  totalQuestions: number
  status: 'Sin publicar' | 'Publicado' | 'Finalizado'
  modules: any[]
}

export const RenderModuleTraining: React.FC<TrainingModuleProps> = ({
  training,
  trainingData
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTraining, setSelectedTraining] = useState<TrainingInfo | null>(null)
  const [showQuestions, setShowQuestions] = useState(false)
  const [isMobileView, setIsMobileView] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  // Detectar vista móvil
  useEffect(() => {
    const checkMobileView = () => {
      setIsMobileView(window.innerWidth < 768)
    }

    checkMobileView()
    window.addEventListener('resize', checkMobileView)
    return () => window.removeEventListener('resize', checkMobileView)
  }, [])

  if (!training && !trainingData) return null

  // Procesar las capacitaciones para obtener la información necesaria
  const processedTrainings: TrainingInfo[] = useMemo(() => {
    if (!trainingData || !Array.isArray(trainingData)) {
      return []
    }

    const trainingList: TrainingInfo[] = []

    trainingData.forEach((training: any, index: number) => {
      if (training.id && training.typeTraining && training.titleTraining) {
        let moduleCount = 0
        let totalQuestions = 0

        if (training.modules && Array.isArray(training.modules)) {
          training.modules.forEach((module: any) => {
            if (module.content?.content?.modulos) {
              const modulos = module.content.content.modulos
              const moduleKeys = Object.keys(modulos)
              moduleCount += moduleKeys.length

              moduleKeys.forEach(moduleKey => {
                const moduleData = modulos[moduleKey]
                if (moduleData.evaluacion?.preguntas) {
                  totalQuestions += moduleData.evaluacion.preguntas.length
                }
              })
            }
          })
        }

        const hasValidModules = training.modules &&
          training.modules.length > 0 &&
          !training.modules.some((m: any) => m.notFound === "No Data.")

        const processedTraining: TrainingInfo = {
          id: training.id,
          typeTraining: training.typeTraining,
          titleTraining: training.titleTraining,
          moduleCount: hasValidModules ? moduleCount : 0,
          totalQuestions: hasValidModules ? totalQuestions : 0,
          status: training.status === 'draft' ? 'Sin publicar' : 'Publicado',
          modules: training.modules || []
        }

        trainingList.push(processedTraining)
      }
    })

    return trainingList
  }, [trainingData])

  const filteredTrainings = processedTrainings.filter(training =>
    training.titleTraining.toLowerCase().includes(searchTerm.toLowerCase()) ||
    training.typeTraining.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleViewQuestions = (training: TrainingInfo) => {
    setSelectedTraining(training)
    setShowQuestions(true)
  }

  const handleBackToList = () => {
    setShowQuestions(false)
    setSelectedTraining(null)
  }

  const getStatusConfig = (status: string) => {
    const configs = {
      "Publicado": {
        bg: "bg-green-100 dark:bg-green-900",
        text: "text-green-800 dark:text-green-200",
        icon: <BookCheck className="w-3 h-3" />
      },
      "Sin publicar": {
        bg: "bg-gray-100 dark:bg-gray-700",
        text: "text-gray-800 dark:text-gray-200",
        icon: <Book className="w-3 h-3" />
      },
      "Finalizado": {
        bg: "bg-blue-100 dark:bg-blue-900",
        text: "text-blue-800 dark:text-blue-200",
        icon: <BookOpenCheck />
      },
    }
    return configs[status as keyof typeof configs] || configs["Sin publicar"]
  }

  const renderMobileCard = (training: TrainingInfo) => {
    const statusConfig = getStatusConfig(training.status)

    return (
      <div key={training.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className="flex-1 min-w-0 pr-2">
            <h3 className="font-medium text-gray-900 dark:text-white text-sm leading-tight mb-1 hyphens-auto overflow-wrap-anywhere">
              {training.titleTraining}
            </h3>
            <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
              {training.typeTraining}
            </p>
          </div>
          <div className={`px-2 py-1 text-xs rounded-full font-medium ${statusConfig.bg} ${statusConfig.text} flex items-center gap-1 flex-shrink-0`}>
            <span>{statusConfig.icon}</span>
            <span>{training.status}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <BookOpen size={14} className="text-gray-600 dark:text-gray-300" />
              <span className="text-xs text-gray-600 dark:text-gray-300">Módulos</span>
            </div>
            <span className="text-lg font-semibold text-gray-900 dark:text-white">
              {training.moduleCount}
            </span>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <HelpCircle size={14} className="text-gray-600 dark:text-gray-300" />
              <span className="text-xs text-gray-600 dark:text-gray-300">Preguntas</span>
            </div>
            <span className="text-lg font-semibold text-gray-900 dark:text-white">
              {training.totalQuestions}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <Button
          variant="outline"
          className="w-full px-3 py-2 text-sm items-center justify-center dark:bg-indigo-600 dark:text-white dark:border-indigo-600 hover:dark:bg-indigo-700"
          onClick={() => handleViewQuestions(training)}
          disabled={training.moduleCount === 0}
        >
          <span className="inline-flex items-center justify-center gap-2 w-full text-center">
            {training.moduleCount === 0 ? (
              <>
                <X size={16} className="shrink-0" />
                <span>Sin datos disponibles</span>
              </>
            ) : (
              <>
                <Eye size={16} className="shrink-0" />
                <span>Ver cuestionarios</span>
              </>
            )}
          </span>
        </Button>
      </div>
    )
  }

  const renderTableView = () => (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
          <tr>
            <th className="py-3 px-2 font-medium">Tipo</th>
            <th className="py-3 px-2 font-medium">Capacitación</th>
            <th className="py-3 px-2 font-medium text-center">Módulos</th>
            <th className="py-3 px-2 font-medium text-center">Preguntas</th>
            <th className="py-3 px-2 font-medium">Estado</th>
            <th className="py-3 px-2 font-medium">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filteredTrainings.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center py-12">
                <div className="flex flex-col items-center gap-4">
                  <FileText className="w-12 h-12 text-gray-400" />
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No hay capacitaciones disponibles
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      {searchTerm ? 'No se encontraron resultados para tu búsqueda' : 'Aún no hay capacitaciones creadas'}
                    </p>
                  </div>
                </div>
              </td>
            </tr>
          ) : (
            filteredTrainings.map((training) => {
              const statusConfig = getStatusConfig(training.status)

              return (
                <tr key={training.id} className="border-b border-gray-100 dark:border-gray-700 last:border-none hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <td className="py-4 px-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {training.typeTraining}
                    </span>
                  </td>
                  <td className="py-4 px-2">
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {training.titleTraining}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <BookOpen size={14} className="text-gray-400" />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {training.moduleCount}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <HelpCircle size={14} className="text-gray-400" />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {training.totalQuestions}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <span className={`px-3 py-1 text-xs rounded-full font-medium ${statusConfig.bg} ${statusConfig.text} inline-flex items-center gap-1`}>
                      <span>{statusConfig.icon}</span>
                      {training.status}
                    </span>
                  </td>
                  <td className="py-4 px-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="px-2 py-1.5 text-xs dark:bg-indigo-600 dark:text-white dark:border-indigo-600 hover:dark:bg-indigo-700"
                      onClick={() => handleViewQuestions(training)}
                      disabled={training.moduleCount === 0}
                    >
                      {training.moduleCount === 0 ? 'Sin datos' : 'Ver detalles'}
                    </Button>
                  </td>
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )

  if (showQuestions && selectedTraining) {
    // Extraer todos los módulos y preguntas de la capacitación seleccionada
    const allModulesWithQuestions: any[] = []

    selectedTraining.modules.forEach((module: any) => {
      if (module.content?.content?.modulos) {
        const modulos = module.content.content.modulos
        Object.entries(modulos).forEach(([moduleKey, moduleData]: [string, any]) => {
          if (moduleData.evaluacion?.preguntas) {
            allModulesWithQuestions.push({
              moduleKey,
              moduleTitle: moduleData.titulo,
              questions: moduleData.evaluacion.preguntas
            })
          }
        })
      }
    })

    return (
      <div className="space-y-4">
        {/* Header responsive */}
        <div className="bg-white dark:bg-gray-800 shadow-sm rounded-xl p-4 lg:p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <Button
                  variant="ghost"
                  onClick={handleBackToList}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full lg:hidden"
                >
                  <ArrowLeft size={20} />
                </Button>
                <div className="flex-1 min-w-0">
                  <h2 className="text-base sm:text-lg lg:text-xl font-semibold dark:text-white break-words sm:truncate">
                    {selectedTraining.titleTraining}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 break-words">
                    {selectedTraining.typeTraining}
                  </p>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={handleBackToList}
              className="px-2 py1.5 text-[13px] dark:bg-indigo-600 dark:text-white dark:border-indigo-600 hover:dark:bg-indigo-700 hidden lg:flex items-center gap-2"
              icon={<ArrowLeft size={16} />}
            >
              Volver a la lista
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <BookOpen size={16} className="text-gray-600 dark:text-gray-300" />
                <span className="text-xs text-gray-600 dark:text-gray-300">Módulos</span>
              </div>
              <span className="text-xl font-semibold text-gray-900 dark:text-white">
                {selectedTraining.moduleCount}
              </span>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <HelpCircle size={16} className="text-gray-600 dark:text-gray-300" />
                <span className="text-xs text-gray-600 dark:text-gray-300">Preguntas</span>
              </div>
              <span className="text-xl font-semibold text-gray-900 dark:text-white">
                {selectedTraining.totalQuestions}
              </span>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-center col-span-2 sm:col-span-2">
              <div className="flex items-center justify-center gap-1 mb-1">
                <CheckCircle size={16} className="text-gray-600 dark:text-gray-300" />
                <span className="text-xs text-gray-600 dark:text-gray-300">Estado</span>
              </div>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                {selectedTraining.status}
              </span>
            </div>
          </div>
        </div>

        {/* Módulos y preguntas */}
        <div className="space-y-6">
          {allModulesWithQuestions.map((moduleInfo, moduleIndex) => (
            <div key={moduleIndex} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-4 lg:p-6">
                <h3 className="text-lg lg:text-xl font-semibold">
                  Módulo {moduleIndex + 1}: {moduleInfo.moduleTitle}
                </h3>
                <p className="text-indigo-100 text-sm mt-1">
                  {moduleInfo.questions.length} preguntas disponibles
                </p>
              </div>

              <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
                {moduleInfo.questions.map((question: any, questionIndex: number) => (
                  <div key={questionIndex} className="border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 dark:bg-gray-700 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        Pregunta {questionIndex + 1}
                      </h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${question.tipo === 'opcion_multiple'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        }`}>
                        {question.tipo === 'opcion_multiple' ? 'Opción múltiple' : 'Verdadero/Falso'}
                      </span>
                    </div>

                    <div className="p-4">
                      <p className="text-sm lg:text-base mb-4 font-medium dark:text-white">
                        {question.pregunta}
                      </p>

                      {question.tipo === 'opcion_multiple' && question.opciones ? (
                        <div className="space-y-2 mb-4">
                          {Object.entries(question.opciones).map(([key, value]: [string, any]) => (
                            <div
                              key={key}
                              className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${key === question.respuesta_correcta
                                ? 'bg-green-50 border-2 border-green-200 dark:bg-green-900 dark:border-green-700'
                                : 'bg-gray-50 border border-gray-200 dark:bg-gray-700 dark:border-gray-600'
                                }`}
                            >
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${key === question.respuesta_correcta
                                ? 'bg-green-500 border-green-500'
                                : 'border-gray-300 dark:border-gray-500'
                                }`}>
                                {key === question.respuesta_correcta && (
                                  <CheckCircle size={12} className="text-white" />
                                )}
                              </div>
                              <span className="text-sm dark:text-gray-200 flex-1">
                                <span className="font-medium">{key.toUpperCase()}.</span> {value}
                              </span>
                              {key === question.respuesta_correcta && (
                                <span className="text-xs text-green-600 dark:text-green-400 font-medium whitespace-nowrap">
                                  ✓ Correcta
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-2 mb-4">
                          {[true, false].map((option) => (
                            <div
                              key={option.toString()}
                              className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${question.respuesta_correcta === option
                                ? 'bg-green-50 border-2 border-green-200 dark:bg-green-900 dark:border-green-700'
                                : 'bg-gray-50 border border-gray-200 dark:bg-gray-700 dark:border-gray-600'
                                }`}
                            >
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${question.respuesta_correcta === option
                                ? 'bg-green-500 border-green-500'
                                : 'border-gray-300 dark:border-gray-500'
                                }`}>
                                {question.respuesta_correcta === option && (
                                  <CheckCircle size={12} className="text-white" />
                                )}
                              </div>
                              <span className="text-sm dark:text-gray-200 flex-1">
                                {option ? 'Verdadero' : 'Falso'}
                              </span>
                              {question.respuesta_correcta === option && (
                                <span className="text-xs text-green-600 dark:text-green-400 font-medium whitespace-nowrap">
                                  ✓ Correcta
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {question.explicacion && (
                        <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                          <h5 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">
                            Explicación:
                          </h5>
                          <p className="text-sm text-blue-700 dark:text-blue-300">
                            {question.explicacion}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header con filtros */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h4 className="text-lg lg:text-xl font-semibold dark:text-white">
              Cuestionarios disponibles
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {filteredTrainings.length} capacitaciones encontradas
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-3 py-2 text-sm md:hidden w-full justify-center"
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
          <div className="flex flex-col gap-4 w-full">
            <div className="flex justify-end w-full">
              <div className="flex flex-col sm:flex-row items-end gap-2 max-w-md w-full sm:justify-end">
                <div className="w-full sm:w-auto flex flex-col">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Buscar capacitación
                  </label>
                  <input
                    type="text"
                    placeholder="Buscar por nombre o tipo..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full dark:bg-gray-700 dark:text-white dark:border-gray-600 border border-gray-300 text-sm focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-800 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2"
                  />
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
                  className="px-3 py-2 text-[13px] w-full flex items-center gap-2 justify-center"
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
          <div className="mb-6">
            <h2 className="text-base lg:text-lg font-semibold dark:text-white">
              Lista de Cuestionarios
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Gestiona los cuestionarios de tus capacitaciones
            </p>
          </div>

          {/* Vista de tabla en desktop, tarjetas en móvil */}
          {isMobileView ? (
            <div className="grid grid-cols-1 gap-4">
              {filteredTrainings.length === 0 ? (
                <div className="text-center py-12">
                  <div className="flex flex-col items-center gap-4">
                    <FileText className="w-12 h-12 text-gray-400" />
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                        No hay cuestionarios disponibles
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400">
                        {searchTerm ? 'No se encontraron resultados' : 'Aún no hay capacitaciones creadas'}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                filteredTrainings.map(renderMobileCard)
              )}
            </div>
          ) : (
            renderTableView()
          )}
        </div>
      </div>
    </div>
  )
}