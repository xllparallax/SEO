import { useState } from "react";
import { useTraining } from "../../restaurants/hooks/use-participant-training";
import { Button } from "../ui/button";
import { Label, InputText } from "../ui/input";
import { PhoneInputDropdown } from "../../restaurants/components/trainings/phone-input-field";

const documentTypes = [
  { value: 'cedula de ciudadania', label: 'Cédula de ciudadanía' },
  { value: 'tarjeta de identidad', label: 'Tarjeta de identidad' },
  { value: 'cedula de extranjeria', label: 'Cédula de extranjería' },
  { value: 'pasaporte', label: 'Pasaporte' },
  { value: 'nit', label: 'NIT' },
];

const roleType = [
  { value: 'gerente', label: 'Gerente' },
  { value: 'chef', label: 'Chef' },
  { value: 'cocinero', label: 'Cocinero' },
  { value: 'mesero', label: 'Mesero' },
  { value: 'bartender', label: 'Bartender' },
  { value: 'ayudante_cocina', label: 'Ayudante de Cocina' },
  { value: 'lavaplatos', label: 'Lavaplatos' },
  { value: 'anfitrion', label: 'Anfitrión/a' },
  { value: 'cajero', label: 'Cajero/a' },
  { value: 'personal_limpieza', label: 'Personal de Limpieza' }
];

export function ParticipantForm({ organizationId, onSuccess }: {
  organizationId: string;
  onSuccess?: () => void;
}) {

  const { createParticipantToTraining } = useTraining(organizationId)

  const [typeDocument, setTypeDocument] = useState("");
  const [numberDocument, setNumberDocument] = useState("");
  const [name, setName] = useState("");
  const [phoneWithCode, setPhoneWithCode] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const handleNumberDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //* Solo permitir números --!>
    const value = e.target.value.replace(/\D/g, '');
    setNumberDocument(value);
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    createParticipantToTraining.mutate({
      typeDocument,
      numberDocument,
      name,
      numberPhone: phoneWithCode,
      email,
      role
    }, {
      onSuccess: () => {
        setTypeDocument("");
        setNumberDocument("");
        setName("");
        setPhoneWithCode("");
        setEmail("");
        setRole("");
        onSuccess?.();
      }
    })
  }

  return (
    <>
      <form className="" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <Label>Tipo de documento</Label>
            <select
              value={typeDocument}
              onChange={(e) => setTypeDocument(e.target.value)}
              className="w-full px-3 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              required
            >
              <option value="">Seleccione...</option>
              {documentTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label>Número de documento</Label>
            <InputText
              value={numberDocument}
              onChange={handleNumberDocumentChange}
              pattern="[0-9]*"
              inputMode="numeric"
              className="dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <Label>Nombre completo</Label>
            <InputText
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>

          <PhoneInputDropdown
            value={phoneWithCode}
            onChange={setPhoneWithCode}
            label="Teléfono"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Email</Label>
            <InputText
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>

          <div>
            <Label>Roles</Label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              required
            >
              <option value="">Seleccione...</option>
              {roleType.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <Button type="submit">
            Guardar
          </Button>
        </div>
      </form>
    </>
  )
}