import { useState } from "react"
import { useTraining } from "../../restaurants/hooks/use-participant-training"
import { Label, InputText } from "../ui/input"
import { Button } from "../ui/button"

const typesTraining = [
  { value: 'Capacitación para el modulo menú', label: 'Capacitación para el modulo menú' },
  { value: 'Capacitación para el modulo de mensajes', label: 'Capacitación para el modulo de mensajes' },
  { value: 'Capacitación para recomendar un item del menú', label: 'Capacitación para recomendar un item del menú' },
]

export function TrainingForm({ organizationId, userId, onSuccess }: {
  organizationId: string,
  userId: string,
  onSuccess?: () => void
}) {
  const { createTraining } = useTraining(organizationId)
  const [useCustomType, setUseCustomType] = useState(false)
  const [formData, setFormData] = useState({
    typeTraining: '',
    titleTraining: '',
    descriptionTraining: '',
    status: 'draft',
    createByUserId: '',
  })
  
  const handleCreatedByUser = (value: string) => {
    setFormData({...formData, createByUserId: value })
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
        })
        setUseCustomType(false)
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
            <span className="text-sm text-gray-700">Crear tipo de capacitación personalizado</span>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <Label>Tipo de capacitación {!useCustomType && '(Seleccionar)'}</Label>
            <select
              value={formData.typeTraining}
              onChange={(e) => handleTypeChange(e.target.value)}
              disabled={useCustomType}
              className={`w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent ${useCustomType ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'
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
              className={!useCustomType ? 'bg-gray-100' : ''}
              required={useCustomType}
            />
          </div>
          <div>
            <Label>Nombre de tu capacitación</Label>
            <InputText
              value={formData.titleTraining}
              onChange={(e) => setFormData({ ...formData, titleTraining: e.target.value })}
              placeholder="Ej: Manipulación de alimentos"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <Label>Descripción</Label>
            <textarea
              value={formData.descriptionTraining}
              onChange={(e) => setFormData({ ...formData, descriptionTraining: e.target.value })}
              placeholder="Describe el contenido de la capacitación..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              rows={3}
              required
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