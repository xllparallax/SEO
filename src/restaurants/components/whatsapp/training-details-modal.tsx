// TrainingDetailsModal.tsx - Componente actualizado
import { useState } from "react"
import { X, Clock, BookOpen, Calendar, Send, CheckCircle, AlertCircle, Users, Star, Brain } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { Modal } from "../../../components/ui/modal"
import Badge from "../../../components/restaurants/Bagde"
import { Training, User } from "../../../types"

interface TrainingDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  training: Training | null
  selectedUsers: User[]
  onAssignTraining: (trainingId: string, userIds: string[], scheduledDate?: string) => void
}

export function TrainingDetailsModal({
  isOpen,
  onClose,
  training,
  selectedUsers,
  onAssignTraining,
}: TrainingDetailsModalProps) {
  const [scheduledDate, setScheduledDate] = useState("")
  const [isAssigning, setIsAssigning] = useState(false)
  const [assignmentSuccess, setAssignmentSuccess] = useState(false)

  if (!training) return null

  const handleAssign = async () => {
    setIsAssigning(true)
    try {
      await onAssignTraining(
        training.id,
        selectedUsers.map((u) => u.id),
        scheduledDate || undefined,
      )
      setAssignmentSuccess(true)
      setTimeout(() => {
        setAssignmentSuccess(false)
        onClose()
      }, 2000)
    } catch (error) {
      console.error("Error al asignar capacitación:", error)
    } finally {
      setIsAssigning(false)
    }
  }

  const getDifficultyColor = (difficulty: string) => {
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

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      className="w-full max-w-4xl mx-4 dark:bg-gray-800 max-h-[90vh] overflow-y-auto"
    >
      <div className="bg-white dark:bg-gray-800 rounded-lg">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{training.title}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">{training.category}</p>
              {training.version && (
                <p className="text-xs text-gray-400 dark:text-gray-500">Versión {training.version}</p>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Información básica */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-300">Duración: {training.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-gray-400" />
              <div className="text-sm text-gray-600 dark:text-gray-300">Dificultad: </div>
              <Badge variant={getDifficultyColor(training.difficulty)}>{training.difficulty}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-300">
                {training.totalModules || training.content.modules.length} módulos
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={training.status === "active" ? "success" : "default"}>
                {training.status === "active" ? "Activa" : training.status}
              </Badge>
            </div>
          </div>

          {/* Estadísticas de asignación */}
          {training.assignmentStats && (
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 dark:text-white mb-3">Estadísticas de Asignación</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                <div className="text-center">
                  <div className="text-2xl font-bold text-indigo-600">{training.assignmentStats.totalAssigned}</div>
                  <div className="text-gray-600 dark:text-gray-300">Total Asignados</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{training.assignmentStats.statusCounts.assigned}</div>
                  <div className="text-gray-600 dark:text-gray-300">Asignados</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">{training.assignmentStats.statusCounts.in_progress}</div>
                  <div className="text-gray-600 dark:text-gray-300">En Progreso</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{training.assignmentStats.statusCounts.completed}</div>
                  <div className="text-gray-600 dark:text-gray-300">Completados</div>
                </div>
              </div>
            </div>
          )}

          {/* Mensaje de bienvenida */}
          {training.welcomeMessage && (
            <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4">
              <h3 className="font-medium text-indigo-900 dark:text-indigo-300 mb-2">Mensaje de Bienvenida</h3>
              <p className="text-indigo-800 dark:text-indigo-200 text-sm leading-relaxed">
                {training.welcomeMessage}
              </p>
            </div>
          )}

          {/* Dirigido a */}
          {training.targetAudience && (
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">Dirigido a</h3>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600 dark:text-gray-300">{training.targetAudience}</span>
              </div>
            </div>
          )}

          {/* Descripción */}
          <div>
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">Descripción</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{training.description}</p>
          </div>

          {/* Objetivos */}
          <div>
            <h3 className="font-medium text-gray-900 dark:text-white mb-3">Objetivos de Aprendizaje</h3>
            <ul className="space-y-2">
              {training.objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contenido del curso */}
          <div>
            <h3 className="font-medium text-gray-900 dark:text-white mb-3">Contenido del Curso</h3>
            <div className="space-y-3">
              {training.content.modules.map((module, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      Módulo {index + 1}: {module.title}
                    </h4>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{module.duration}</span>
                  </div>
                  <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    {module.topics.map((topic, topicIndex) => (
                      <li key={topicIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Requisitos */}
          {training.requirements.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-3">Requisitos</h3>
              <ul className="space-y-2">
                {training.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Sugerencias de mejora */}
          {training.improvementSuggestions && (
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
              <h3 className="font-medium text-amber-900 dark:text-amber-300 mb-2 flex items-center gap-2">
                <Star className="w-4 h-4" />
                Sugerencias de Mejora
              </h3>
              <p className="text-amber-800 dark:text-amber-200 text-sm leading-relaxed">
                {training.improvementSuggestions}
              </p>
            </div>
          )}

          {/* Usuarios seleccionados */}
          {selectedUsers.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-3">
                Usuarios Seleccionados ({selectedUsers.length})
              </h3>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 max-h-32 overflow-y-auto">
                <div className="space-y-2">
                  {selectedUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between text-sm">
                      <span className="text-gray-900 dark:text-white">{user.name}</span>
                      <span className="text-gray-500 dark:text-gray-400">{user.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Programar fecha */}
          {selectedUsers.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-3">Programar Capacitación (Opcional)</h3>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <input
                  type="datetime-local"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Si no seleccionas una fecha, la capacitación se asignará inmediatamente
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 dark:border-gray-700">
          <Button variant="outline" onClick={onClose} className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
            Cancelar
          </Button>

          {selectedUsers.length > 0 && (
            <Button
              onClick={handleAssign}
              disabled={isAssigning || assignmentSuccess}
              className="px-2 py-1.5 dark:bg-indigo-600 dark:text-gray-300"
            >
              <div className="flex items-center gap-2">
                {isAssigning ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Asignando...
                  </>
                ) : assignmentSuccess ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    ¡Asignado!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Asignar Capacitación
                  </>
                )}
              </div>
            </Button>

          )}
        </div>
      </div>
    </Modal>
  )
}