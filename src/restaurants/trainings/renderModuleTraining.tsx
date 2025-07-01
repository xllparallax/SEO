import { Button } from "../../components/ui/button"
import { Training } from "../../types"
import { useMemo, useState } from "react"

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

  if (!training && !trainingData) return null

  // console.log("🔄 Raw trainingData:", trainingData)
  // console.log("🔄 Type of trainingData:", typeof trainingData)
  // console.log("🔄 Is trainingData array?", Array.isArray(trainingData))

  // Procesar las capacitaciones para obtener la información necesaria
  const processedTrainings: TrainingInfo[] = useMemo(() => {
    // console.log("🚀 Starting processedTrainings with trainingData: ", trainingData)

    if (!trainingData || !Array.isArray(trainingData)) {
      // console.log("❌ No trainingData found or not an array")
      return []
    }

    const trainingList: TrainingInfo[] = []

    trainingData.forEach((training: any, index: number) => {
      // console.log(`📋 Processing training ${index}:`, training)

      // Verificar si tiene las propiedades básicas
      if (training.id && training.typeTraining && training.titleTraining) {

        let moduleCount = 0
        let totalQuestions = 0

        // Contar módulos y preguntas
        if (training.modules && Array.isArray(training.modules)) {
          training.modules.forEach((module: any) => {
            if (module.content?.content?.modulos) {
              const modulos = module.content.content.modulos
              const moduleKeys = Object.keys(modulos)
              moduleCount += moduleKeys.length

              // Contar preguntas por módulo
              moduleKeys.forEach(moduleKey => {
                const moduleData = modulos[moduleKey]
                if (moduleData.evaluacion?.preguntas) {
                  totalQuestions += moduleData.evaluacion.preguntas.length
                }
              })
            }
          })
        }

        // Si no hay módulos válidos, marcar como "No Data"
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

        // console.log(`✨ Adding processed training:`, processedTraining)
        trainingList.push(processedTraining)
      } else {
        console.log(`❌ Training ${index} doesn't have expected structure`)
        console.log(`Has id: ${!!training.id}`)
        console.log(`Has typeTraining: ${!!training.typeTraining}`)
        console.log(`Has titleTraining: ${!!training.titleTraining}`)
      }
    })

    // console.log("🏁 Final trainingList:", trainingList)
    return trainingList
  }, [trainingData])

  const filteredTrainings = processedTrainings.filter(training =>
    training.titleTraining.toLowerCase().includes(searchTerm.toLowerCase()) ||
    training.typeTraining.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleViewQuestions = (training: TrainingInfo) => {
    // console.log("🔍 Looking for questions for training:", training)
    setSelectedTraining(training)
    setShowQuestions(true)
  }

  const handleBackToList = () => {
    setShowQuestions(false)
    setSelectedTraining(null)
  }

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
      <div className="bg-white dark:bg-gray-800 shadow-sm rounded-xl p-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold dark:text-gray-100">{selectedTraining.titleTraining}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-300">{selectedTraining.typeTraining}</p>
            </div>
            <Button
              variant="outline"
              onClick={handleBackToList}
              className="px-2 py-1.5 text-[12px] dark:bg-indigo-600 dark:text-gray-300"
            >
              Volver a la lista
            </Button>
          </div>

          <div className="mb-4">
            <h3 className="text-sm font-semibold dark:text-gray-100">Módulos y preguntas</h3>
            <p className="text-xs text-gray-500 dark:text-gray-300">
              Total: {selectedTraining.moduleCount} módulos, {selectedTraining.totalQuestions} preguntas
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {allModulesWithQuestions.map((moduleInfo, moduleIndex) => (
            <div key={moduleIndex} className="border dark:border-gray-500 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-4 text-blue-800 dark:text-indigo-200">
                {moduleInfo.moduleTitle}
              </h3>

              <div className="space-y-4">
                {moduleInfo.questions.map((question: any, questionIndex: number) => (
                  <div key={questionIndex} className="border dark:border-gray-500 rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-medium text-sm dark:text-gray-100">Pregunta {questionIndex + 1}</h4>
                      <span className={`px-2 py-1 rounded text-xs ${question.tipo === 'opcion_multiple'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-200 border border-blue-200 dark:border-blue-400'
                        : 'bg-green-100 text-green-800 dark:bg-green-200 border border-green-200 dark:border-green-400'
                        }`}>
                        {question.tipo === 'opcion_multiple' ? 'Opción múltiple' : 'Verdadero/Falso'}
                      </span>
                    </div>

                    <p className="text-sm mb-3 font-medium dark:text-gray-200">{question.pregunta}</p>

                    {question.tipo === 'opcion_multiple' && question.opciones ? (
                      <div className="space-y-2 mb-3">
                        {Object.entries(question.opciones).map(([key, value]: [string, any]) => (
                          <div
                            key={key}
                            className={`flex items-center space-x-2 p-2 rounded ${key === question.respuesta_correcta
                              ? 'bg-green-50 border border-green-200 dark:bg-green-800 dark:border-green-900'
                              : 'bg-white border border-gray-200 dark:bg-gray-500 dark:border-gray-800'
                              }`}
                          >
                            <div className={`w-4 h-4 rounded border flex items-center justify-center ${key === question.respuesta_correcta
                              ? 'bg-green-500 border-green-500 dark:bg-green-600 dark:border-green-900'
                              : 'border-gray-300'
                              }`}>
                              {key === question.respuesta_correcta && (
                                <span className="text-white text-xs">✓</span>
                              )}
                            </div>
                            <span className="text-sm dark:text-gray-200">{key.toUpperCase()}. {value}</span>
                            {key === question.respuesta_correcta && (
                              <span className="text-xs text-green-600 dark:text-green-200 font-medium ml-auto">
                                Respuesta correcta
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-2 mb-3">
                        <div className={`flex items-center space-x-2 p-2 rounded ${question.respuesta_correcta === true
                          ? 'bg-green-50 border border-green-200 dark:bg-green-800 dark:border-green-900'
                          : 'bg-white border border-gray-200 dark:bg-gray-500 dark:border-gray-800'
                          }`}>
                          <div className={`w-4 h-4 rounded border flex items-center justify-center ${question.respuesta_correcta === true
                            ? 'bg-green-500 border-green-500 dark:bg-green-600 dark:border-green-900'
                            : 'border-gray-300'
                            }`}>
                            {question.respuesta_correcta === true && (
                              <span className="text-white text-xs">✓</span>
                            )}
                          </div>
                          <span className="text-sm dark:text-gray-200">Verdadero</span>
                          {question.respuesta_correcta === true && (
                            <span className="text-xs text-green-600 dark:text-green-200 font-medium ml-auto">
                              Respuesta correcta
                            </span>
                          )}
                        </div>
                        <div className={`flex items-center space-x-2 p-2 rounded ${question.respuesta_correcta === false
                          ? 'bg-green-50 border border-green-200 dark:bg-green-800 dark:border-green-900'
                          : 'bg-white border border-gray-200 dark:bg-gray-500 dark:border-gray-800'
                          }`}>
                          <div className={`w-4 h-4 rounded border flex items-center justify-center ${question.respuesta_correcta === false
                            ? 'bg-green-500 border-green-500 dark:bg-green-600 dark:border-green-900'
                            : 'border-gray-300'
                            }`}>
                            {question.respuesta_correcta === false && (
                              <span className="text-white text-xs">✓</span>
                            )}
                          </div>
                          <span className="text-sm dark:text-gray-200">Falso</span>
                          {question.respuesta_correcta === false && (
                            <span className="text-xs text-green-600 dark:text-green-200 font-medium ml-auto">
                              Respuesta correcta
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {question.explicacion && (
                      <div className="bg-blue-50 dark:bg-blue-200 border border-blue-200 dark:border-blue-400 rounded p-3">
                        <p className="text-xs text-blue-800 dark:text-blue-900">
                          <span className="font-medium">Explicación:</span> {question.explicacion}
                        </p>
                      </div>
                    )}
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
    <>
      <div className="flex flex-row justify-between items-center gap-5 mb-4 px-4 py-2">
        <h4 className="text-lg font-semibold dark:text-white">Capacitaciones disponibles</h4>

        <div className="flex flex-row items-center justify-center gap-2">
          <input
            type="text"
            placeholder="Buscar capacitación..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="sm:w-[200px] dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus text-sm  focus:ring-indigo-500 focus:border-indigo-500 bg-white text-[14px] text-gray-800 rounded-2xl px-2 py-1.5 shadow-sm focus:outline-none focus:ring-1"

          />
          <Button variant="outline" className="px-2 py-1.5 text-xs dark:bg-indigo-600 dark:text-gray-300">
            Buscar
          </Button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow-sm rounded-xl p-6">
        <div className="mb-6">
          <h2 className="text-sm font-semibold dark:text-white">Lista de Capacitaciones</h2>
          <p className="text-xs text-gray-500 dark:text-gray-300">Gestiona los cuestionarios de tus capacitaciones</p>
        </div>

        {/* Debug info */}
        {/* <div className="mb-4 p-4 bg-gray-100 rounded">
          <h3 className="font-semibold text-sm mb-2">Debug Info:</h3>
          <p className="text-xs">Raw trainings length: {trainingData?.length || 0}</p>
          <p className="text-xs">Processed trainings length: {processedTrainings.length}</p>
          <p className="text-xs">Filtered trainings length: {filteredTrainings.length}</p>
          <p className="text-xs">Search term: "{searchTerm}"</p>
        </div> */}

        {/* Tabla de capacitaciones */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-gray-400 border-b">
              <tr>
                <th className="py-2">Nombre</th>
                <th>Capacitación</th>
                <th>Módulos</th>
                <th>Preguntas</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredTrainings.map((training) => (
                <tr key={training.id} className="border-b border-gray-100 hover:bg-gray-50 dark:hover:bg-gray-600 dark:text-gray-300 dark:hover:text-gray-800">
                  <td className="py-3 text-sm font-medium p-1 dark:text-gray-200">
                    {training.typeTraining}
                  </td>
                  <td className="py-3 text-sm text-gray-600 dark:text-gray-400">
                    {training.titleTraining}
                  </td>
                  <td className="py-3 text-sm text-center dark:text-gray-200">
                    {training.moduleCount}
                  </td>
                  <td className="py-3 text-sm text-center dark:text-gray-200">
                    {training.totalQuestions}
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${training.status === 'Publicado'
                      ? 'bg-green-100 text-green-800'
                      : training.status === 'Sin publicar'
                        ? 'bg-gray-100 text-gray-800'
                        : 'bg-blue-100 text-blue-800'
                      }`}>
                      {training.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="px-2 py-1 text-xs dark:bg-indigo-600 dark:text-gray-300"
                        onClick={() => handleViewQuestions(training)}
                        disabled={training.moduleCount === 0}
                      >
                        {training.moduleCount === 0 ? 'Sin datos' : 'Ver'}
                      </Button>
                      {/* <Button
                        variant="outline"
                        size="sm"
                        className="px-2 py-1 text-xs dark:bg-indigo-600 dark:text-gray-300"
                      >
                        Editar
                      </Button> */}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredTrainings.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-300 text-sm">No se encontraron capacitaciones</p>
            </div>
          )}
        </div>

        {/* Paginación */}
        <div className="flex justify-between items-center mt-4">
          <Button variant="outline" className="px-3 py-2 text-xs dark:bg-indigo-600 dark:text-gray-300">
            Anterior
          </Button>
          <Button variant="outline" className="px-3 py-2 text-xs dark:bg-indigo-600 dark:text-gray-300">
            Siguiente
          </Button>
        </div>
      </div>
    </>
  )
}
