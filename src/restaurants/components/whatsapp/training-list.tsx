import { useState, useMemo } from "react"
import { BookOpen, Clock, Users, Eye, Search, Filter, Book } from "lucide-react"
import { Button } from "../../../components/ui/button"
import Badge from "../../../components/restaurants/Bagde"
import { useWhatsTrigger } from "../../hooks/use-get-whatsTrigger"
import {
  Training,
  TrainingFilters,
  TrainingApiResponse
} from "../../../types"

interface TrainingListProps {
  organizationId: string
  onSelectTraining: (training: Training) => void
}

const mapDifficulty = (nivel: string): "beginner" | "intermediate" | "advanced" => {
  switch (nivel.toLowerCase()) {
    case "principiante":
    case "básico":
    case "beginner":
      return "beginner"
    case "intermedio":
    case "intermediate":
      return "intermediate"
    case "avanzado":
    case "advanced":
      return "advanced"
    default:
      return "beginner"
  }
}

const formatDifficulty = (level: Training["difficulty"]) => {
  switch (level) {
    case "beginner":
      return "Básico"
    case "intermediate":
      return "Intermedio"
    case "advanced":
      return "Avanzado"
  }
}

const cleanText = (text: string): string => {
  return text.replace(/[\u{1F600}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{27BF}]/gu, "").trim()
}

const transformTrainingData = (apiData: TrainingApiResponse): Training => {

  return {
    objectives: apiData.objetivos_aprendizaje?.map(cleanText) || [], // Add missing required objectives property
    id: apiData.id,
    organizationId: apiData.organizationId || '',
    typeTraining: apiData.typeTraining || 'default',
    titleTraining: cleanText(apiData.titulo_curso),
    descriptionTraining: apiData.descripcion_general,
    title: cleanText(apiData.titulo_curso),
    description: apiData.descripcion_general,
    duration: cleanText(apiData.duracion_estimada),
    difficulty: mapDifficulty(apiData.nivel),
    category: cleanText(apiData.dirigido_a),
    role: "general", // Por defecto
    keyPoints: apiData.objetivos_aprendizaje?.map(cleanText) || [],
    modules: [],
    content: {
      modules: apiData.modules.map((module) => ({
        title: cleanText(module.titulo),
        duration: "30 min",
        topics: module.puntos_clave?.map(cleanText) || [],
      })),
    },
    requirements: [],
    createdAt: new Date().toISOString(),
    createdBy: "sistema",
    status: "active",
    assignedUsers: apiData.assignmentStats.totalAssigned,
    welcomeMessage: apiData.mensaje_bienvenida,
    improvementSuggestions: apiData.sugerencias_mejora,
    targetAudience: apiData.dirigido_a,
    version: apiData.version,
    totalModules: apiData.totalModules,
    assignmentStats: apiData.assignmentStats
  }
}

const filterTrainings = (trainings: Training[], filters: TrainingFilters): Training[] => {
  return trainings.filter(training => {
    if (filters.difficulty && formatDifficulty(training.difficulty) !== filters.difficulty) {
      return false
    }

    if (filters.category && training.category !== filters.category) {
      return false
    }

    if (filters.status && training.status !== filters.status) {
      return false
    }

    if (filters.searchTerm) {
      const searchTerm = filters.searchTerm.toLowerCase()
      const matchesTitle = training.title.toLowerCase().includes(searchTerm)
      const matchesDescription = training.description.toLowerCase().includes(searchTerm)
      const matchesCategory = training.category.toLowerCase().includes(searchTerm)
      if (!matchesTitle && !matchesDescription && !matchesCategory) {
        return false
      }
    }

    return true
  })
}

export function TrainingList({ organizationId, onSelectTraining }: TrainingListProps) {
  const { useListTrainigsQuery } = useWhatsTrigger(organizationId)
  const { data: apiResponse, isLoading, error } = useListTrainigsQuery

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDifficulty, setSelectedDifficulty] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  const trainings = useMemo(() => {
    if (!apiResponse?.data?.trainings) return []
    return apiResponse.data.trainings.map(transformTrainingData)
  }, [apiResponse])

  const categories = useMemo(() => {
    return Array.from(new Set(trainings.map((training: Training) => training.category)))
  }, [trainings])

  const filteredTrainings = useMemo(() => {
    const filters: TrainingFilters = {
      searchTerm: searchTerm || undefined,
      difficulty: selectedDifficulty as any || undefined,
      category: selectedCategory || undefined,
    }
    return filterTrainings(trainings, filters)
  }, [trainings, searchTerm, selectedDifficulty, selectedCategory])

  const getDifficultyColor = (difficulty: Training["difficulty"]) => {
    switch (difficulty) {
      case "beginner":
        return "success"
      case "intermediate":
        return "warning"
      case "advanced":
        return "error"
      default:
        return "default"
    }
  }

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedDifficulty("")
    setSelectedCategory("")
  }

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center gap-2 mb-6">
          <Book className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Capacitaciones</h2>
        </div>
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <span className="ml-2 text-gray-600 dark:text-gray-300">Cargando capacitaciones...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center gap-2 mb-6">
          <Book className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Capacitaciones</h2>
        </div>
        <div className="text-center py-8">
          <p className="text-red-600 dark:text-red-400">Error al cargar capacitaciones</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Por favor, intenta nuevamente</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center gap-2 mb-6">
        <BookOpen className="w-5 h-5 text-indigo-600" />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Capacitaciones Disponibles ({filteredTrainings.length})
        </h2>
      </div>

      {/* Filtros */}
      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Buscar capacitaciones..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-3 py-2 text-sm rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">Todas las dificultades</option>
            <option value="Básico">Básico</option>
            <option value="Intermedio">Intermedio</option>
            <option value="Avanzado">Avanzado</option>
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 text-sm rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">Todas las categorías</option>
            {categories.map((cat) => (
              <option key={String(cat)} value={String(cat)}>{String(cat)}</option>
            ))}
          </select>

          {(searchTerm || selectedDifficulty || selectedCategory) && (
            <Button
              variant="outline"
              onClick={clearFilters}
              icon={<Filter className="w-4 h-4 mr-1" />}
              className="text-xs px-1 py-1 dark:bg-indigo-600 dark:text-gray-300"
            >

              Limpiar filtros
            </Button>
          )}
        </div>
      </div>

      {/* Lista */}
      {filteredTrainings.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-300">
          No se encontraron capacitaciones
        </div>
      ) : (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {filteredTrainings.map((training) => (
            <div
              key={training.id}
              className="border p-4 rounded-lg dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 transition-colors"
            >
              <div className="flex justify-between">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">{training.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{training.description}</p>
                  <div className="flex gap-4 text-xs mt-2 text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {training.duration}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {training.assignedUsers || 0} asignados</span>
                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {training.totalModules} módulos</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 ml-4">
                  <Badge variant={getDifficultyColor(training.difficulty)}>
                    {formatDifficulty(training.difficulty)}
                  </Badge>
                  <Button
                    variant="outline"
                    onClick={() => onSelectTraining(training)}
                    icon={<Eye className="w-4 h-4 " />}
                    className="text-xs px-2 py-1.5 dark:bg-indigo-600 dark:text-gray-300"
                  >
                    Detalles
                  </Button>
                </div>
              </div>

              <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-gray-400">
                <span>Categoría: {training.category}</span>
                <Badge variant={training.status === "active" ? "success" : "default"}>
                  {training.status === "active" ? "Publicado" : training.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
