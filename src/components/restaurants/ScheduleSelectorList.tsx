import React, { useState } from "react";

type ScheduleEntry = {
  dayOfWeek: string;
  openTime: string;
  closeTime: string;
  specialDate?: string;
  descriptionSpecialDate?: string;
};

const defaultEntry: ScheduleEntry = {
  dayOfWeek: "",
  openTime: "",
  closeTime: "",
};

type Props = {
  value: ScheduleEntry[];
  onChange: (value: ScheduleEntry[]) => void;
};

export function ScheduleSelectorList({ value, onChange }: Props) {
  const [entries, setEntries] = useState<ScheduleEntry[]>(
    value || [defaultEntry]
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
            <input
              type="date"
              className="p-2 border rounded text-sm"
              value={entry.specialDate || ""}
              onChange={(e) =>
                updateEntry(index, { specialDate: e.target.value })
              }
              placeholder="Fecha especial"
            />
          </div>
          <input
            type="text"
            placeholder="Descripción de fecha especial"
            className="w-full p-2 border rounded text-sm"
            value={entry.descriptionSpecialDate || ""}
            onChange={(e) =>
              updateEntry(index, { descriptionSpecialDate: e.target.value })
            }
          />

          <button
            onClick={() => removeEntry(index)}
            className="absolute top-1 right-1 text-xs text-red-500 hover:underline"
          >
            Eliminar
          </button>
        </div>
      ))}

      <button
        onClick={addEntry}
        className="mt-2 px-3 py-1 bg-primary text-white text-sm rounded hover:bg-primary-dark"
      >
        + Agregar horario
      </button>
    </div>
  );
}
