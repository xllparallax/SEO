import React, { useState, useEffect } from "react";
import { Modal } from "../ui/modal";
import { ScheduleSelectorList } from "../restaurants/ScheduleSelectorList";
import { Button } from "../ui/button";
import { Calendar, Edit, Plus, AlertTriangle } from "lucide-react";
import { toast } from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";

type ScheduleEntry = {
  dayOfWeek: string;
  openTime: string;
  closeTime: string;
  hasSpecialDate?: boolean;
  specialDate?: string;
  descriptionSpecialDate?: string;
  id?: string;
};

type RestaurantInfoTabProps = {
  restaurantSchedule?: ScheduleEntry[];
  onScheduleChange?: (schedules: ScheduleEntry[]) => void;
  organizationId?: string;
  agentId?: string;
};

export function RestaurantInfoTab({
  restaurantSchedule = [],
  onScheduleChange,
}: RestaurantInfoTabProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<ScheduleEntry | null>(null);
  const [schedules, setSchedules] = useState<ScheduleEntry[]>(restaurantSchedule);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSchedules(restaurantSchedule);
  }, [restaurantSchedule]);

  const validateSchedule = (schedule: ScheduleEntry): string | null => {
    if (!schedule.dayOfWeek) return "Debe seleccionar un día";
    if (!schedule.openTime) return "Debe especificar hora de apertura";
    if (!schedule.closeTime) return "Debe especificar hora de cierre";
    if (schedule.openTime >= schedule.closeTime) return "La hora de apertura debe ser anterior a la de cierre";
    if (schedule.hasSpecialDate && !schedule.specialDate) return "Debe especificar la fecha especial";
    return null;
  };

  const saveSingleScheduleChanges = async () => {
    if (!editingSchedule) return;

    const validationError = validateSchedule(editingSchedule);
    if (validationError) {
      setError(validationError);
      return;
    }

    const scheduleToSave: ScheduleEntry = {
      ...editingSchedule,
      id: editingSchedule.id || uuidv4(),
      dayOfWeek: editingSchedule.dayOfWeek.trim(),
      openTime: editingSchedule.openTime.trim(),
      closeTime: editingSchedule.closeTime.trim(),
      specialDate: editingSchedule.hasSpecialDate ? editingSchedule.specialDate?.trim() || undefined : undefined,
      descriptionSpecialDate: editingSchedule.hasSpecialDate ? editingSchedule.descriptionSpecialDate?.trim() || "" : "",
    };

    let updatedSchedules: ScheduleEntry[];

    const alreadyExists = schedules.some(s => s.id === scheduleToSave.id);

    if (!alreadyExists) {
      updatedSchedules = [...schedules, scheduleToSave];
    } else {
      updatedSchedules = schedules.map((s) =>
        s.id === scheduleToSave.id ? { ...s, ...scheduleToSave } : s
      );
    }

    setSchedules(updatedSchedules);
    onScheduleChange?.(updatedSchedules);
    toast.success("Horario guardado exitosamente");

    setIsEditModalOpen(false);
    setEditingSchedule(null);
    setError(null);
  };


  const openEditModal = (schedule: ScheduleEntry) => {
    setEditingSchedule(schedule);
    setIsEditModalOpen(true);
    setError(null);
  };

  const openNewScheduleModal = () => {
    setEditingSchedule({
      dayOfWeek: "",
      openTime: "",
      closeTime: "",
      hasSpecialDate: false,
    });
    setIsEditModalOpen(true);
    setError(null);
  };

  const groupedSchedules = schedules.reduce((acc: Record<string, ScheduleEntry[]>, curr) => {
    if (!curr.dayOfWeek) return acc;
    const key = curr.dayOfWeek;

    if (!acc[key]) {
      acc[key] = [];
    }

    acc[key].push(curr);
    acc[key].sort((a, b) => {
      const aHasDescription = !!a.descriptionSpecialDate;
      const bHasDescription = !!b.descriptionSpecialDate;

      if (aHasDescription !== bHasDescription) {
        return aHasDescription ? 1 : -1; // sin descripción va primero
      }

      return a.openTime.localeCompare(b.openTime); // luego por hora
    });

    return acc;
  }, {});


  const formatTime = (time: string) => {
    if (!time) return "";
    const [hour, minute] = time.split(":");
    const date = new Date();
    date.setHours(Number(hour), Number(minute));

    return date.toLocaleTimeString("es-CO", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="pb-4 border-b border-gray-200">
      <h3 className="text-md font-medium text-black mb-3">Horarios</h3>
      <p className="text-sm text-text-light mb-4">
        Agrega los horarios de apertura, días de cierre o fechas especiales del restaurante.
      </p>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <div className="flex items-center">
            <AlertTriangle className="h-4 w-4 text-red-500 mr-2" />
            <span className="text-sm text-red-700">{error}</span>
          </div>
        </div>
      )}

      {schedules.length > 0 ? (
        <div className="mb-4">
          <div className="bg-gray-50 rounded-md p-3">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-sm font-medium">Horarios configurados ({schedules.length})</h4>
            </div>
            <div className="max-h-60 overflow-y-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-gray-500">
                    <th className="pb-2">Día</th>
                    <th className="pb-2">Horarios</th>
                    <th className="pb-2">Días especiales</th>
                    <th className="pb-2 w-20 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(groupedSchedules).map(([day, times]) => (
                    times.map((time, timeIdx) => (
                      <tr key={`${day}-${timeIdx}`} className="border-t border-gray-100">
                        <td className="py-1.5 font-medium">
                          {timeIdx === 0 ? day : ''}
                        </td>
                        <td className="py-1.5 text-gray-600">
                          {formatTime(time.openTime)} - {formatTime(time.closeTime)}
                        </td>
                        <td className="py-1.5 text-gray-600">
                          {time.descriptionSpecialDate}
                        </td>
                        <td className="py-1.5 text-center">
                          <div className="flex gap-1 justify-center">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => openEditModal({
                                id: time.id,
                                dayOfWeek: day,
                                openTime: time.openTime,
                                closeTime: time.closeTime,
                                descriptionSpecialDate: time.descriptionSpecialDate
                              })}
                              className="p-1 h-7 w-7"
                              title="Editar horario"
                              icon={<Edit size={12} />}
                            // disabled={isLoading}
                            />
                            {/* <Button
                            variant="outline"
                            size="sm"
                            onClick={() => time.id && openDeleteConfirm(time.id)}
                            className="p-1 h-7 w-7 text-red-600 hover:bg-red-50"
                            title="Eliminar horario"
                            icon={<Trash2 size={12} />}
                            disabled={isLoading}
                          /> */}
                          </div>
                        </td>
                      </tr>
                    ))
                  ))}
                </tbody>
              </table>
            </div>
            {/* <div className="mt-2 pt-2 border-t border-gray-200">
              <Button
                variant="outline"
                size="sm"
                onClick={openNewScheduleModal}
                className="text-xs flex items-center gap-1 text-indigo-600"
                icon={<Plus size={14} />}
              // disabled={isLoading}
              >
                Agregar horario
              </Button>
            </div> */}
          </div>
        </div>
      ) : (
        <Button onClick={openNewScheduleModal} className="flex items-center gap-2 mb-4">
          <Calendar size={16} />
          Configurar horarios
        </Button>
      )}

      {/* Modal de edición */}
      <Modal
        open={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingSchedule(null);
          setError(null);
        }}
        className="max-w-md p-6"
      >
        <div className="pt-6">
          <h3 className="text-lg font-medium text-black mb-4">
            {editingSchedule?.id ? "Editar horario" : "Nuevo horario"}
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Día</label>
              <select
                className="w-full p-2 border border-gray-300 rounded-md"
                value={editingSchedule?.dayOfWeek || ""}
                onChange={(e) =>
                  setEditingSchedule((prev) => prev && { ...prev, dayOfWeek: e.target.value })
                }
              >
                <option value="">Seleccione un día</option>
                {["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"].map((day) => (
                  <option key={day} value={day.toLowerCase()}>{day}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium">Hora de apertura</label>
              <input
                type="time"
                className="w-full p-2 border rounded"
                value={editingSchedule?.openTime || ""}
                onChange={(e) =>
                  setEditingSchedule((prev) => prev && { ...prev, openTime: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Hora de cierre</label>
              <input
                type="time"
                className="w-full p-2 border rounded"
                value={editingSchedule?.closeTime || ""}
                onChange={(e) =>
                  setEditingSchedule((prev) => prev && { ...prev, closeTime: e.target.value })
                }
              />
            </div>

            <div className="flex items-center pt-2">
              <input
                type="checkbox"
                className="h-4 w-4 mr-2"
                checked={editingSchedule?.hasSpecialDate || false}
                onChange={(e) =>
                  setEditingSchedule((prev) => prev && { ...prev, hasSpecialDate: e.target.checked })
                }
              />
              <label className="text-sm">Agregar fecha especial</label>
            </div>

            {editingSchedule?.hasSpecialDate && (
              <>
                <div>
                  <label className="block text-sm font-medium">Fecha especial</label>
                  <input
                    type="date"
                    className="w-full p-2 border rounded"
                    value={editingSchedule?.specialDate || ""}
                    onChange={(e) =>
                      setEditingSchedule((prev) => prev && { ...prev, specialDate: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium">Descripción</label>
                  <input
                    type="text"
                    className="w-full p-2 border rounded"
                    value={editingSchedule?.descriptionSpecialDate || ""}
                    onChange={(e) =>
                      setEditingSchedule((prev) => prev && { ...prev, descriptionSpecialDate: e.target.value })
                    }
                  />
                </div>
              </>
            )}
          </div>

          <div className="mt-8 flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>Cancelar</Button>
            <Button onClick={saveSingleScheduleChanges}>Guardar</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
