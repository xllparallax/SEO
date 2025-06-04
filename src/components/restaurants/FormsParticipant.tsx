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

export function ParticipantForm({ organizationId, onSuccess }: {
  organizationId: string;
  onSuccess?: () => void;
}) {

  const { createParticipantToTraining } = useTraining(organizationId)

  const [typeDocument, setTypeDocument] = useState("");
  const [numberDocument, setNumberDocument] = useState("");
  const [name, setName] = useState("");
  const [phoneWithCode, setPhoneWithCode] = useState("");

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
    }, {
      onSuccess: () => {
        setTypeDocument("");
        setNumberDocument("");
        setName("");
        setPhoneWithCode("");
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
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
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
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Nombre completo</Label>
            <InputText
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <PhoneInputDropdown
            value={phoneWithCode}
            onChange={setPhoneWithCode}
            label="Teléfono"
          />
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