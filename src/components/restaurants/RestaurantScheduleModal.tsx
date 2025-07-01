import { useState, useEffect } from "react";
import { Modal } from "../ui/modal";
import { Button } from "../ui/button";
import { Calendar, Edit, Plus, AlertTriangle, Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { AlertNotification, SuccessNotification } from '../ui/alerts'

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
  organizationId,
}: RestaurantInfoTabProps) {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<ScheduleEntry | null>(null);
  const [scheduleToDelete, setScheduleToDelete] = useState<ScheduleEntry | null>(null);
  const [schedules, setSchedules] = useState<ScheduleEntry[]>(restaurantSchedule);
  const [error, setError] = useState<string | null>(null);

  const dayOrder = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];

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

  const createScheduleMutation = useMutation({
    mutationFn: async (schedule: Partial<ScheduleEntry>) => {
      if (!organizationId) throw new Error("Organization ID is required");
      const response = await axios.post(`${URL}/agents/create/schedules/${organizationId}`, schedule)
      return response.data
    },
    onSuccess: () => {
      SuccessNotification({ message: "Horario creado correctamente." });
    },
    onError: (error) => {
      console.error("Error creating schedule:", error);
      AlertNotification({ message: "Error al crear el horario." });
    }
  })

  const updateScheduleMutation = useMutation({
    mutationFn: async (schedule: Partial<ScheduleEntry> & { scheduleId: string }) => {
      if (!organizationId) throw new Error("Organization ID is required");
      const response = await axios.put(`${URL}/agents/update/schedules/${organizationId}`, schedule);
      return response.data;
    },
    onSuccess: () => {
      SuccessNotification({ message: "Horario actualizado correctamente." });
    },
    onError: (error) => {
      console.error("Error updating schedule:", error);
      AlertNotification({ message: "Error al actualizar el horario." });
    }
  })

  const deleteScheduleMutation = useMutation({
    mutationFn: async (scheduleId: string) => {
      if (!organizationId) throw new Error("Organization ID is required");
      const response = await axios.delete(`${URL}/agents/delete/schedules/${organizationId}/${scheduleId}`);
      return response.data;
    },
    onSuccess: () => {
      SuccessNotification({ message: "Horario eliminado correctamente." });
    },
    onError: (error) => {
      console.error("Error deleting schedule:", error);
      AlertNotification({ message: "Error al eliminar el horario." });
    }
  })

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

    const alreadyExists = schedules.some(s => s.id === scheduleToSave.id);
    const isNewSchedule = !alreadyExists;

    try {
      if (isNewSchedule) {
        const response = await createScheduleMutation.mutateAsync({
          dayOfWeek: scheduleToSave.dayOfWeek,
          openTime: scheduleToSave.openTime,
          closeTime: scheduleToSave.closeTime,
          specialDate: scheduleToSave.specialDate,
          descriptionSpecialDate: scheduleToSave.descriptionSpecialDate,
          hasSpecialDate: scheduleToSave.hasSpecialDate
        });

        const newSchedule = { ...scheduleToSave, id: response.result?.id || scheduleToSave.id };
        const updatedSchedules = [...schedules, newSchedule];
        setSchedules(updatedSchedules);
        onScheduleChange?.(updatedSchedules);

      } else {
        await updateScheduleMutation.mutateAsync({
          scheduleId: scheduleToSave.id!,
          dayOfWeek: scheduleToSave.dayOfWeek,
          openTime: scheduleToSave.openTime,
          closeTime: scheduleToSave.closeTime,
          specialDate: scheduleToSave.specialDate,
          descriptionSpecialDate: scheduleToSave.descriptionSpecialDate,
          hasSpecialDate: scheduleToSave.hasSpecialDate
        });

        const updatedSchedules = schedules.map((s) =>
          s.id === scheduleToSave.id ? { ...s, ...scheduleToSave } : s
        );
        setSchedules(updatedSchedules);
        onScheduleChange?.(updatedSchedules);
      }

      setIsEditModalOpen(false);
      setEditingSchedule(null);
      setError(null);

    } catch (error) {
      console.error("Error saving schedule:", error);
      setError("Error al guardar el horario. Por favor, intenta de nuevo.");
      return;
    }
  };

  // Abrir modal de confirmación de eliminación
  const openDeleteModal = (schedule: ScheduleEntry) => {
    setScheduleToDelete(schedule);
    setIsDeleteModalOpen(true);
  };

  // Confirmar eliminación
  const confirmDeleteSchedule = async () => {
    if (!scheduleToDelete?.id) return;

    // Actualizar estado local primero (optimistic update)
    const updatedSchedules = schedules.filter(s => s.id !== scheduleToDelete.id);
    setSchedules(updatedSchedules);
    onScheduleChange?.(updatedSchedules);

    try {
      await deleteScheduleMutation.mutateAsync(scheduleToDelete.id);
      setIsDeleteModalOpen(false);
      setScheduleToDelete(null);
    } catch (error) {
      // Revertir si falla
      setSchedules(restaurantSchedule);
      onScheduleChange?.(restaurantSchedule);
      console.error("Error deleting schedule:", error);
    }
  };

  // Cancelar eliminación
  const cancelDelete = () => {
    setIsDeleteModalOpen(false);
    setScheduleToDelete(null);
  };

  const openEditModal = (schedule: ScheduleEntry) => {
    setEditingSchedule({
      ...schedule,
      hasSpecialDate: !!schedule.specialDate
    });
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
        return aHasDescription ? 1 : -1;
      }

      return a.openTime.localeCompare(b.openTime);
    });

    return acc;
  }, {});

  const orderedGroupedSchedules = Object.entries(groupedSchedules).sort(
    ([dayA], [dayB]) => dayOrder.indexOf(dayA.toLowerCase()) - dayOrder.indexOf(dayB.toLowerCase())
  );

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

  const isLoading = createScheduleMutation.isPending || updateScheduleMutation.isPending || deleteScheduleMutation.isPending;

  return (
    <div className="pb-4 border-b border-gray-200">
      <h3 className="text-md font-medium text-black mb-3 dark:text-gray-400">Horarios</h3>
      <p className="text-sm text-text-light mb-4">
        Agrega los horarios de apertura, días de cierre o fechas especiales del restaurante.
      </p>

      {schedules.length > 0 ? (
        <div className="mb-4">
          <div className="bg-gray-50 dark:bg-gray-600 rounded-md p-3">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-sm font-medium">Horarios configurados ({schedules.length})</h4>
            </div>
            <div className="max-h-60 overflow-y-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-gray-500 dark:text-gray-400">
                    <th className="pb-2">Día</th>
                    <th className="pb-2">Horarios</th>
                    <th className="pb-2">Días especiales</th>
                    <th className="pb-2 w-20 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {orderedGroupedSchedules.map(([day, times]) => (
                    times.map((time, timeIdx) => (
                      <tr key={`${day}-${timeIdx}`} className="border-t border-gray-100">
                        <td className="py-1.5 font-medium">
                          {timeIdx === 0 ? day : ''}
                        </td>
                        <td className="py-1.5 text-gray-600 dark:text-gray-300">
                          {formatTime(time.openTime)} - {formatTime(time.closeTime)}
                        </td>
                        <td className="py-1.5 text-gray-600 dark:text-gray-300">
                          {time.descriptionSpecialDate}
                        </td>
                        <td className="py-1.5 text-center">
                          <div className="flex gap-1 justify-center">
                            <Button
                              variant="outline"
                              onClick={() => openEditModal({
                                id: time.id,
                                dayOfWeek: day,
                                openTime: time.openTime,
                                closeTime: time.closeTime,
                                hasSpecialDate: !!time.specialDate,
                                specialDate: time.specialDate,
                                descriptionSpecialDate: time.descriptionSpecialDate
                              })}
                              className="p-1 h-7 w-7 dark:bg-indigo-600 dark:text-gray-200"
                              title="Editar horario"
                              icon={<Edit size={12} />}
                              disabled={isLoading}
                            />
                            <Button
                              onClick={() => openDeleteModal({
                                id: time.id,
                                dayOfWeek: day,
                                openTime: time.openTime,
                                closeTime: time.closeTime,
                                descriptionSpecialDate: time.descriptionSpecialDate
                              })}
                              className="p-1 h-7 w-7 bg-white border-red-600 border-2 text-red-400 hover:bg-red-500 hover:text-white dark:bg-gray-200"
                              title="Eliminar horario"
                              icon={<Trash2 size={12} />}
                              disabled={isLoading}
                            />
                          </div>
                        </td>
                      </tr>
                    ))
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-2 pt-2 border-t border-gray-200">
              <Button
                variant="outline"
                size="sm"
                onClick={openNewScheduleModal}
                className="text-xs px-2 py-1.5 flex items-center gap-1 text-indigo-600 dark:bg-indigo-600 dark:text-gray-200"
                icon={<Plus size={14} />}
                disabled={isLoading}
              >
                Agregar horario
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <Button onClick={openNewScheduleModal} className="px-2 py-1.5 text-[12px]" icon={<Calendar size={16} />}>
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
        className="max-w-md p-6 dark:bg-gray-800"
      >
        <div className="pt-6 dark:bg-gray-800">
          <h3 className="text-lg font-medium text-black mb-4 dark:text-white">
            {editingSchedule?.id ? "Editar horario" : "Nuevo horario"}
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium dark:text-white">Día</label>
              <select
                className="w-full p-2 mt-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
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
              <label className="block text-sm font-medium dark:text-white">Hora de apertura</label>
              <input
                type="time"
                className="w-full p-2 mt-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={editingSchedule?.openTime || ""}
                onChange={(e) =>
                  setEditingSchedule((prev) => prev && { ...prev, openTime: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium dark:text-white">Hora de cierre</label>
              <input
                type="time"
                className="w-full p-2 mt-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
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
              <label className="text-sm dark:text-white">Agregar fecha especial</label>
            </div>

            {editingSchedule?.hasSpecialDate && (
              <>
                <div>
                  <label className="block text-sm font-medium dark:text-white">Fecha especial</label>
                  <input
                    type="date"
                    className="w-full p-2 mt-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={editingSchedule?.specialDate || ""}
                    onChange={(e) =>
                      setEditingSchedule((prev) => prev && { ...prev, specialDate: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium dark:text-white">Descripción</label>

                  <input
                    type="text"
                    className="w-full p-2 mt-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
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
            <Button 
              variant="outline" 
              onClick={() => setIsEditModalOpen(false)}
              className="px-2 py-1.5 text-xs dark:bg-indigo-600 dark:text-gray-200"
            >
              Cancelar
            </Button>
            <Button 
              onClick={saveSingleScheduleChanges} 
              disabled={isLoading}
              className="px-2 py-1.5 text-xs"
            >
              {isLoading ? "Guardando..." : "Guardar"}
            </Button>
          </div>

          {error && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-md">
              <div className="flex items-center">
                <AlertTriangle className="h-4 w-4 text-red-500 mr-2" />
                <span className="text-xs text-red-700 font-semibold">{error}</span>
              </div>
            </div>
          )}
        </div>
      </Modal>

      {/* Modal de confirmación de eliminación */}
      <Modal
        open={isDeleteModalOpen}
        onClose={cancelDelete}
        className="max-w-md p-6 dark:bg-gray-800"
      >
        <div className="pt-6">
          <div className="flex flex-row items-center mb-4">
            <div>
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-400">
                Eliminar horario
              </h3>
            </div>
          </div>

          <div className="border-s-4 border-red-700 bg-red-50 dark:bg-red-200 p-4" role="alert">
            <div className="flex items-center gap-2 text-red-700 mb-1">
              <p className="mt-2 text-sm text-red-700">
                ¿Estás seguro de que quieres eliminar este horario? Esta acción no se puede deshacer.
              </p>
            </div>
            
            {scheduleToDelete && (
              <div className="bg-gray-100 dark:bg-gray-300 rounded-md p-3 border-2 border-red-700">
                <div className="text-sm">
                  <div className="font-medium text-gray-900 dark:text-gray-900 mb-1">
                    {scheduleToDelete.dayOfWeek?.charAt(0).toUpperCase() + scheduleToDelete.dayOfWeek?.slice(1)}
                  </div>
                  <div className="text-gray-600 dark:text-gray-900">
                    {formatTime(scheduleToDelete.openTime)} - {formatTime(scheduleToDelete.closeTime)}
                  </div>
                  {scheduleToDelete.descriptionSpecialDate && (
                    <div className="text-gray-500 text-xs mt-1">
                      {scheduleToDelete.descriptionSpecialDate}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-3 mt-2">
            <Button 
              variant="outline" 
              onClick={cancelDelete}
              disabled={isLoading}
              className="px-2 py-1.5 text-xs dark:bg-indigo-600 dark:text-gray-200"
            >
              Cancelar
            </Button>
            <Button 
              onClick={confirmDeleteSchedule}
              disabled={isLoading}
              className="px-2 py-1.5 text-xs bg-red-600 hover:bg-red-700 text-white"
            >
              {isLoading ? "Eliminando..." : "Eliminar"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}