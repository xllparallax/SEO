import { useState, useEffect } from "react";
import { Modal } from "../ui/modal";
import { Button } from "../ui/button";
import { Calendar, Edit, Plus, AlertTriangle, Trash2, Clock, MapPin } from "lucide-react";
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
  const [isMobileView, setIsMobileView] = useState(false);

  const dayOrder = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];

  // Detectar vista móvil
  useEffect(() => {
    const checkMobileView = () => {
      setIsMobileView(window.innerWidth < 768);
    };

    checkMobileView();
    window.addEventListener('resize', checkMobileView);
    return () => window.removeEventListener('resize', checkMobileView);
  }, []);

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

  const openDeleteModal = (schedule: ScheduleEntry) => {
    setScheduleToDelete(schedule);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteSchedule = async () => {
    if (!scheduleToDelete?.id) return;

    const updatedSchedules = schedules.filter(s => s.id !== scheduleToDelete.id);
    setSchedules(updatedSchedules);
    onScheduleChange?.(updatedSchedules);

    try {
      await deleteScheduleMutation.mutateAsync(scheduleToDelete.id);
      setIsDeleteModalOpen(false);
      setScheduleToDelete(null);
    } catch (error) {
      setSchedules(restaurantSchedule);
      onScheduleChange?.(restaurantSchedule);
      console.error("Error deleting schedule:", error);
    }
  };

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

  // Renderizar tarjetas para móvil
  const renderMobileCards = () => (
    <div className="space-y-3">
      {orderedGroupedSchedules.map(([day, times]) => (
        <div key={day} className="bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
          <div className="bg-gray-50 dark:bg-gray-600 px-4 py-3 rounded-t-lg border-b border-gray-200 dark:border-gray-500">
            <h4 className="font-medium text-gray-900 dark:text-white capitalize">
              {day}
            </h4>
          </div>
          <div className="p-4 space-y-3">
            {times.map((time, timeIdx) => (
              <div key={`${day}-${timeIdx}`} className="bg-gray-50 dark:bg-gray-600 rounded-lg p-3">
                {/* Horario */}
                <div className="flex items-center gap-2 mb-2">
                  <Clock size={16} className="text-indigo-600 dark:text-indigo-400" />
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatTime(time.openTime)} - {formatTime(time.closeTime)}
                  </span>
                </div>

                {/* Fecha especial */}
                {time.descriptionSpecialDate && (
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin size={16} className="text-amber-600 dark:text-amber-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {time.descriptionSpecialDate}
                    </span>
                  </div>
                )}

                {/* Botones de acción */}
                <div className="flex justify-center items-center gap-2">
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
                    className="px-2 py-1.5 text-sm dark:bg-indigo-600 dark:text-white dark:border-indigo-600"
                    disabled={isLoading}
                    icon={<Edit size={14} className="mr-1" /> }
                  >
                  </Button>
                  <Button
                    onClick={() => openDeleteModal({
                      id: time.id,
                      dayOfWeek: day,
                      openTime: time.openTime,
                      closeTime: time.closeTime,
                      descriptionSpecialDate: time.descriptionSpecialDate
                    })}
                    className="px-3 py-2 bg-red-50 border-red-200 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:border-red-700 dark:text-red-400"
                    disabled={isLoading}
                    icon={<Trash2 size={14} /> }
                  >
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  // Renderizar tabla para desktop
  const renderDesktopTable = () => (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-600">
            <th className="pb-3 font-medium">Día</th>
            <th className="pb-3 font-medium">Horarios</th>
            <th className="pb-3 font-medium">Días especiales</th>
            <th className="pb-3 w-24 text-center font-medium">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {orderedGroupedSchedules.map(([day, times]) => (
            times.map((time, timeIdx) => (
              <tr key={`${day}-${timeIdx}`} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <td className="py-3 font-medium text-gray-900 dark:text-white">
                  {timeIdx === 0 ? (
                    <span className="capitalize">{day}</span>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="py-3 text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-gray-400" />
                    {formatTime(time.openTime)} - {formatTime(time.closeTime)}
                  </div>
                </td>
                <td className="py-3 text-gray-600 dark:text-gray-300">
                  {time.descriptionSpecialDate && (
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-amber-500" />
                      <span className="truncate max-w-[150px]" title={time.descriptionSpecialDate}>
                        {time.descriptionSpecialDate}
                      </span>
                    </div>
                  )}
                </td>
                <td className="py-3 text-center">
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
                      className="p-1.5 h-8 w-8 dark:bg-indigo-600 dark:text-white dark:border-indigo-600"
                      title="Editar horario"
                      disabled={isLoading}
                      icon={<Edit size={12} /> }
                    >
                    </Button>
                    <Button
                      onClick={() => openDeleteModal({
                        id: time.id,
                        dayOfWeek: day,
                        openTime: time.openTime,
                        closeTime: time.closeTime,
                        descriptionSpecialDate: time.descriptionSpecialDate
                      })}
                      className="p-1.5 h-8 w-8 bg-red-50 border-red-200 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:border-red-700 dark:text-red-400"
                      title="Eliminar horari  o"
                      disabled={isLoading}
                      icon={<Trash2 size={12} /> }
                    >
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="pb-4 border-b border-gray-200 dark:border-gray-700">
      <h3 className="text-base lg:text-sm font-medium text-black mb-3 dark:text-gray-300">Horarios</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Agrega los horarios de apertura, días de cierre o fechas especiales del restaurante.
      </p>

      {schedules.length > 0 ? (
        <div className="mb-4">
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
            {/* Header */}
            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-600">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  Horarios configurados ({schedules.length})
                </h4>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={openNewScheduleModal}
                  className="text-xs px-2 py-1.5 flex items-center gap-2 text-indigo-600 dark:bg-indigo-600 dark:text-white dark:border-indigo-600 w-full sm:w-auto justify-center"
                  disabled={isLoading}
                  icon={<Plus size={14} /> }
                >
                  Agregar horario
                </Button>
              </div>
            </div>

            {/* Contenido responsive */}
            <div className="p-4">
              <div className={`${isMobileView ? 'max-h-80' : 'max-h-96'} overflow-y-auto`}>
                {isMobileView ? renderMobileCards() : renderDesktopTable()}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No hay horarios configurados
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Configura los horarios de apertura de tu restaurante
          </p>
          <Button 
            onClick={openNewScheduleModal} 
            className="px-2 py-1.5 text-[13px] flex items-center gap-2"
            disabled={isLoading}
            icon={<Calendar size={16} /> }
          >
            Configurar horarios
          </Button>
        </div>
      )}

      {/* Modal de edición responsive */}
      <Modal
        open={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingSchedule(null);
          setError(null);
        }}
        className="w-full max-w-md mx-4 dark:bg-gray-800"
      >
        <div className="p-4 lg:p-6">
          <h3 className="text-lg font-medium text-black mb-4 dark:text-white">
            {editingSchedule?.id ? "Editar horario" : "Nuevo horario"}
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium dark:text-white mb-2">Día</label>
              <select
                className="w-full p-3 dark:bg-gray-700 dark:text-white dark:border-gray-600 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium dark:text-white mb-2">Hora de apertura</label>
                <input
                  type="time"
                  className="w-full p-3 dark:bg-gray-700 dark:text-white dark:border-gray-600 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  value={editingSchedule?.openTime || ""}
                  onChange={(e) =>
                    setEditingSchedule((prev) => prev && { ...prev, openTime: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium dark:text-white mb-2">Hora de cierre</label>
                <input
                  type="time"
                  className="w-full p-3 dark:bg-gray-700 dark:text-white dark:border-gray-600 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  value={editingSchedule?.closeTime || ""}
                  onChange={(e) =>
                    setEditingSchedule((prev) => prev && { ...prev, closeTime: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="flex items-center pt-2">
              <input
                type="checkbox"
                className="h-4 w-4 mr-3 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                checked={editingSchedule?.hasSpecialDate || false}
                onChange={(e) =>
                  setEditingSchedule((prev) => prev && { ...prev, hasSpecialDate: e.target.checked })
                }
              />
              <label className="text-sm dark:text-white">Agregar fecha especial</label>
            </div>

            {editingSchedule?.hasSpecialDate && (
              <div className="space-y-4 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-700">
                <div>
                  <label className="block text-sm font-medium dark:text-white mb-2">Fecha especial</label>
                  <input
                    type="date"
                    className="w-full p-3 dark:bg-gray-700 dark:text-white dark:border-gray-600 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={editingSchedule?.specialDate || ""}
                    onChange={(e) =>
                      setEditingSchedule((prev) => prev && { ...prev, specialDate: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium dark:text-white mb-2">Descripción</label>
                  <input
                    type="text"
                    placeholder="Ej: Día festivo, evento especial..."
                    className="w-full p-3 dark:bg-gray-700 dark:text-white dark:border-gray-600 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={editingSchedule?.descriptionSpecialDate || ""}
                    onChange={(e) =>
                      setEditingSchedule((prev) => prev && { ...prev, descriptionSpecialDate: e.target.value })
                    }
                  />
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg">
              <div className="flex items-center">
                <AlertTriangle className="h-4 w-4 text-red-500 mr-2 flex-shrink-0" />
                <span className="text-sm text-red-700 dark:text-red-400">{error}</span>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:justify-end">
            <Button 
              variant="outline" 
              onClick={() => setIsEditModalOpen(false)}
              className="px-2 py-1.5 text-[13px] dark:bg-gray-600 dark:text-white dark:border-gray-500 order-2 sm:order-1"
              disabled={isLoading}
            >
              Cancelar
            </Button>
            <Button 
              onClick={saveSingleScheduleChanges} 
              disabled={isLoading}
              className="px-2 py-1.5 text-[13px] order-1 sm:order-2"
            >
              {isLoading ? "Guardando..." : "Guardar"}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Modal de confirmación de eliminación responsive */}
      <Modal
        open={isDeleteModalOpen}
        onClose={cancelDelete}
        className="w-full max-w-md mx-4 dark:bg-gray-800"
      >
        <div className="p-4 lg:p-6">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mr-4">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Eliminar horario
            </h3>
          </div>

          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg p-4" role="alert">
            <p className="text-sm text-red-700 dark:text-red-400 mb-3">
              ¿Estás seguro de que quieres eliminar este horario? Esta acción no se puede deshacer.
            </p>
            
            {scheduleToDelete && (
              <div className="bg-white dark:bg-gray-700 rounded-lg p-3 border border-red-300 dark:border-red-600">
                <div className="text-sm">
                  <div className="font-medium text-gray-900 dark:text-white mb-1 capitalize">
                    {scheduleToDelete.dayOfWeek}
                  </div>
                  <div className="text-gray-600 dark:text-gray-300 flex items-center gap-2">
                    <Clock size={14} />
                    {formatTime(scheduleToDelete.openTime)} - {formatTime(scheduleToDelete.closeTime)}
                  </div>
                  {scheduleToDelete.descriptionSpecialDate && (
                    <div className="text-amber-600 dark:text-amber-400 text-xs mt-2 flex items-center gap-2">
                      <MapPin size={12} />
                      {scheduleToDelete.descriptionSpecialDate}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:justify-end mt-6">
            <Button 
              variant="outline" 
              onClick={cancelDelete}
              disabled={isLoading}
              className="px-2 py-1.5 text-sm dark:bg-gray-600 dark:text-white dark:border-gray-500 order-2 sm:order-1"
            >
              Cancelar
            </Button>
            <Button 
              onClick={confirmDeleteSchedule}
              disabled={isLoading}
              className="px-2 py-1.5 text-sm bg-red-600 hover:bg-red-700 text-white order-1 sm:order-2"
            >
              {isLoading ? "Eliminando..." : "Eliminar"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}