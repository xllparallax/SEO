import { useState } from "react";
import { Button } from "../ui/button";
import { Calendar, CirclePlus } from "lucide-react";

type ScheduleEntry = {
  dayOfWeek: string;
  openTime: string;
  closeTime: string;
  hasSpecialDate?: boolean;
  specialDate?: string;
  descriptionSpecialDate?: string;
  id?: string;
};

type Props = {
  value: ScheduleEntry[];
  onChange: (value: ScheduleEntry[]) => void;
};

const defaultEntry: ScheduleEntry = {
  dayOfWeek: "",
  openTime: "",
  closeTime: "",
  hasSpecialDate: false,
};

export function ScheduleSelectorList({ value, onChange }: Props) {
  const [entries, setEntries] = useState<ScheduleEntry[]>(
    value?.length ? value : [defaultEntry]
  );

  const updateEntry = (index: number, updated: Partial<ScheduleEntry>) => {
    const newEntries = [...entries];
    newEntries[index] = { ...newEntries[index], ...updated };
    setEntries(newEntries);
    onChange(newEntries);
  };

  const addEntry = () => {
    const newList = [...entries, defaultEntry];
    setEntries(newList);
    onChange(newList);
  };

  const removeEntry = (index: number) => {
    const newList = entries.filter((_, i) => i !== index);
    setEntries(newList);
    onChange(newList);
  };

  const toggleSpecialDate = (index: number) => {
    const newEntries = [...entries];
    const hasSpecialDate = !newEntries[index].hasSpecialDate;
    
    // Si desactivamos la fecha especial, también limpiamos sus campos
    if (!hasSpecialDate) {
      newEntries[index] = { 
        ...newEntries[index], 
        hasSpecialDate, 
        specialDate: undefined, 
        descriptionSpecialDate: undefined 
      };
    } else {
      newEntries[index] = { ...newEntries[index], hasSpecialDate };
    }
    
    setEntries(newEntries);
    onChange(newEntries);
  };

  return (
    <div className="space-y-4">
      {entries.map((entry, index) => (
        <div key={index} className="border p-3 rounded-md space-y-2 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <select
              className="p-2 border rounded text-sm"
              value={entry.dayOfWeek}
              onChange={(e) =>
                updateEntry(index, { dayOfWeek: e.target.value })
              }
            >
              <option value="">Día</option>
              {[
                "Lunes",
                "Martes",
                "Miércoles",
                "Jueves",
                "Viernes",
                "Sábado",
                "Domingo",
              ].map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
            <input
              type="time"
              className="p-2 border rounded text-sm"
              value={entry.openTime}
              onChange={(e) => updateEntry(index, { openTime: e.target.value })}
              placeholder="Hora apertura"
            />
            <input
              type="time"
              className="p-2 border rounded text-sm"
              value={entry.closeTime}
              onChange={(e) =>
                updateEntry(index, { closeTime: e.target.value })
              }
              placeholder="Hora cierre"
            />
            <Button 
              type="button"
              variant={entry.hasSpecialDate ? "default" : "outline"}
              className="flex items-center gap-2 text-sm h-10"
              onClick={() => toggleSpecialDate(index)}
              icon={<Calendar size={16} />}
            >
              {entry.hasSpecialDate ? "Ocultar fecha especial" : "Agregar fecha especial"}
            </Button>
          </div>

          {entry.hasSpecialDate && (
            <div className="mt-2 space-y-2 p-2 border border-dashed rounded-md">
              <div className="flex flex-col md:flex-row gap-2">
                <div className="flex-1">
                  <label className="text-xs text-gray-500 mb-1 block">Fecha especial</label>
                  <input
                    type="date"
                    className="w-full p-2 border rounded text-sm"
                    value={entry.specialDate || ""}
                    onChange={(e) =>
                      updateEntry(index, { specialDate: e.target.value })
                    }
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-500 mb-1 block">Descripción</label>
                  <input
                    type="text"
                    placeholder="Ej: Cerrado por feriado"
                    className="w-full p-2 border rounded text-sm"
                    value={entry.descriptionSpecialDate || ""}
                    onChange={(e) =>
                      updateEntry(index, { descriptionSpecialDate: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end mt-2">
            <Button
              variant="default"
              size="sm"
              onClick={() => removeEntry(index)}
              className="text-sm"
            >
              Eliminar
            </Button>
          </div>
        </div>
      ))}

      <Button
        onClick={addEntry}
        variant="outline"
        icon={<CirclePlus size={16} />}
      >
        Agregar horario
      </Button>
    </div>
  );
}