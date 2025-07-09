import { useState } from "react"
import { useTraining } from "../../restaurants/hooks/use-participant-training"
import { Label, InputText } from "../ui/input"
import { Button } from "../ui/button"
import { X } from "lucide-react"

const typesTraining = [
  { value: 'Capacitación para el modulo menú', label: 'Capacitación para el modulo menú' },
  { value: 'Capacitación para el modulo de mensajes', label: 'Capacitación para el modulo de mensajes' },
  { value: 'Capacitación para recomendar un item del menú', label: 'Capacitación para recomendar un item del menú' },
]

const difficultyOptions = [
  { value: 'beginner', label: 'Principiante' },
  { value: 'intermediate', label: 'Intermedio' },
  { value: 'advanced', label: 'Avanzado' },
]

const roleOptions = [
  { value: 'waiter', label: 'Mesero/a' },
  { value: 'bartender', label: 'Bartender' },
  { value: 'chef', label: 'Chef' },
  { value: 'cashier', label: 'Cajero/a' },
  { value: 'manager', label: 'Gerente' },
  { value: 'host', label: 'Anfitrión/a' },
]

export function TrainingForm({ organizationId, userId, onSuccess }: {
  organizationId: string,
  userId: string,
  onSuccess?: () => void
}) {
  const { createTraining } = useTraining(organizationId, userId)
  const [useCustomType, setUseCustomType] = useState(false)
  const [keyPointInput, setKeyPointInput] = useState('')
  const [formData, setFormData] = useState({
    typeTraining: '',
    titleTraining: '',
    descriptionTraining: '',
    status: 'draft',
    createByUserId: '',
    role: '',
    difficulty: 'beginner',
    keyPoints: [] as string[],
  })

  const handleCreatedByUser = (value: string) => {
    setFormData({ ...formData, createByUserId: value })
  }

  const addKeyPoint = () => {
    if (keyPointInput.trim() !== '') {
      setFormData({
        ...formData,
        keyPoints: [...formData.keyPoints, keyPointInput.trim()]
      })
      setKeyPointInput('')
    }
  }

  const removeKeyPoint = (index: number) => {
    setFormData({
      ...formData,
      keyPoints: formData.keyPoints.filter((_, i) => i !== index)
    })
  }

  const handleKeyPointKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addKeyPoint()
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    handleCreatedByUser(userId)

    createTraining.mutate(formData, {
      onSuccess: () => {
        setFormData({
          typeTraining: '',
          titleTraining: '',
          descriptionTraining: '',
          status: 'draft',
          createByUserId: '',
          role: '',
          difficulty: 'beginner',
          keyPoints: [],
        })
        setUseCustomType(false)
        setKeyPointInput('')
        onSuccess?.()
      }
    })
  }

  const handleTypeChange = (value: string) => {
    setFormData({ ...formData, typeTraining: value })
  }

  const handleCheckboxChange = (checked: boolean) => {
    setUseCustomType(checked)
    setFormData({ ...formData, typeTraining: '' })
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        {/* Checkbox para alternar entre select e input */}
        <div className="mb-4">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={useCustomType}
              onChange={(e) => handleCheckboxChange(e.target.checked)}
              className="w-4 h-4 text-black border-gray-300 rounded focus:ring-black"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">Crear tipo de capacitación personalizado</span>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <Label>Tipo de capacitación {!useCustomType && '(Seleccionar)'}</Label>
            <select
              value={formData.typeTraining}
              onChange={(e) => handleTypeChange(e.target.value)}
              disabled={useCustomType}
              className={`w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent ${useCustomType ? 'bg-gray-100 dark:bg-gray-500 cursor-not-allowed' : 'bg-white dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                }`}
              required={!useCustomType}
            >
              <option value="">Seleccione...</option>
              {typesTraining.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label>Tipo de capacitación {useCustomType && '(Personalizado)'}</Label>
            <InputText
              value={formData.typeTraining}
              onChange={(e) => handleTypeChange(e.target.value)}
              disabled={!useCustomType}
              placeholder="Ingrese el tipo de capacitación"
              className={!useCustomType ? 'bg-gray-100 dark:bg-gray-500 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500' : 'dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'}
              required={useCustomType}
            />
          </div>
          <div>
            <Label>Nombre de tu capacitación</Label>
            <InputText
              value={formData.titleTraining}
              onChange={(e) => setFormData({ ...formData, titleTraining: e.target.value })}
              placeholder="Ej: Manipulación de alimentos"
              className="dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <Label>Rol objetivo</Label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full px-3 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              required
            >
              <option value="">Seleccione un rol...</option>
              {roleOptions.map(role => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <Label>Nivel de dificultad</Label>
            <select
              value={formData.difficulty}
              onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
              className="w-full px-3 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              required
            >
              {difficultyOptions.map(difficulty => (
                <option key={difficulty.value} value={difficulty.value}>
                  {difficulty.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label>Puntos clave</Label>
            <div className="flex gap-2">
              <InputText
                value={keyPointInput}
                onChange={(e) => setKeyPointInput(e.target.value)}
                onKeyPress={handleKeyPointKeyPress}
                placeholder="Ej: Establecer una comunicación clara"
                className="dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
              <Button
                type="button"
                onClick={addKeyPoint}
                className="px-3 py-2 text-sm"
                disabled={!keyPointInput.trim()}
              >
                +
              </Button>
            </div>
            {formData.keyPoints.length > 0 && (
              <div className="mt-2 space-y-1">
                {formData.keyPoints.map((point, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-800  px-2 py-1 rounded text-sm">
                    <span className="dark:text-gray-300">{point}</span>
                    <button
                      type="button"
                      onClick={() => removeKeyPoint(index)}
                      className="text-red-500 hover:text-red-700 ml-2 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <Label>Descripción</Label>
            <textarea
              value={formData.descriptionTraining}
              onChange={(e) => setFormData({ ...formData, descriptionTraining: e.target.value })}
              placeholder="Describe el contenido de la capacitación..."
              className="w-full px-3 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              required
              rows={3}
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <Button type="submit" disabled={createTraining.isPending}>
            {createTraining.isPending ? 'Guardando...' : 'Guardar'}
          </Button>
        </div>
      </form>
    </>
  )
}