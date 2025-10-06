import React, { useState, useEffect } from "react";

interface Event {
  id: string;
  name: string;
  type: "black-friday" | "cyber-monday" | "mothers-day" | "custom";
  startDate: string;
  endDate: string;
  status: "upcoming" | "active" | "completed";
  checklist: Array<{
    id: string;
    task: string;
    completed: boolean;
    dueDate?: string;
  }>;
}

interface EventEditorProps {
  event: Event | null;
  onSave: (event: Event) => void;
  onClose: () => void;
}

export function EventEditor({ event, onSave, onClose }: EventEditorProps) {
  const [formData, setFormData] = useState<Event>({
    id: "",
    name: "",
    type: "custom",
    startDate: "",
    endDate: "",
    status: "upcoming",
    checklist: [],
  });

  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    if (event) {
      setFormData(event);
    } else {
      // Reset form for new event
      setFormData({
        id: "",
        name: "",
        type: "custom",
        startDate: "",
        endDate: "",
        status: "upcoming",
        checklist: [],
      });
    }
  }, [event]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const eventData = {
      ...formData,
      id: event?.id || Date.now().toString(),
    };
    onSave(eventData);
  };

  const handleAddTask = () => {
    if (newTask.trim()) {
      const task = {
        id: Date.now().toString(),
        task: newTask.trim(),
        completed: false,
      };
      setFormData({
        ...formData,
        checklist: [...formData.checklist, task],
      });
      setNewTask("");
    }
  };

  const handleRemoveTask = (taskId: string) => {
    setFormData({
      ...formData,
      checklist: formData.checklist.filter((task) => task.id !== taskId),
    });
  };

  const handleTaskChange = (taskId: string, field: string, value: any) => {
    setFormData({
      ...formData,
      checklist: formData.checklist.map((task) =>
        task.id === taskId ? { ...task, [field]: value } : task
      ),
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {event ? "Editar Evento" : "Crear Nuevo Evento"}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre del Evento
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tipo de Evento
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value as any })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="black-friday">Black Friday</option>
                  <option value="cyber-monday">Cyber Monday</option>
                  <option value="mothers-day">Día de la Madre</option>
                  <option value="custom">Personalizado</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fecha de Inicio
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData({ ...formData, startDate: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fecha de Fin
                </label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) =>
                    setFormData({ ...formData, endDate: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Checklist */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Checklist de Tareas
              </label>

              {/* Add New Task */}
              <div className="flex space-x-2 mb-4">
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Agregar nueva tarea..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={handleAddTask}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Agregar
                </button>
              </div>

              {/* Tasks List */}
              <div className="space-y-2">
                {formData.checklist.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={(e) =>
                        handleTaskChange(task.id, "completed", e.target.checked)
                      }
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <div className="flex-1">
                      <input
                        type="text"
                        value={task.task}
                        onChange={(e) =>
                          handleTaskChange(task.id, "task", e.target.value)
                        }
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <input
                      type="date"
                      value={task.dueDate || ""}
                      onChange={(e) =>
                        handleTaskChange(task.id, "dueDate", e.target.value)
                      }
                      className="px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveTask(task.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-3 pt-6 border-t border-gray-200">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                {event ? "Actualizar Evento" : "Crear Evento"}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
