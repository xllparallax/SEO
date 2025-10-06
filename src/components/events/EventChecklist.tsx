import React, { useState } from "react";

interface EventChecklistProps {
  event: {
    id: string;
    name: string;
    checklist: Array<{
      id: string;
      task: string;
      completed: boolean;
      dueDate?: string;
    }>;
  };
}

export function EventChecklist({ event }: EventChecklistProps) {
  const [checklist, setChecklist] = useState(event.checklist);

  const handleToggleTask = (taskId: string) => {
    setChecklist(
      checklist.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const completedTasks = checklist.filter((task) => task.completed).length;
  const totalTasks = checklist.length;
  const progressPercentage =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">
            Checklist: {event.name}
          </h3>
          <div className="text-sm text-gray-500">
            {completedTasks}/{totalTasks} completadas
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-3">
          {checklist.map((task) => (
            <div
              key={task.id}
              className={`flex items-center space-x-3 p-3 rounded-lg border ${
                task.completed
                  ? "bg-green-50 border-green-200"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleTask(task.id)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <div className="flex-1">
                <span
                  className={`font-medium ${
                    task.completed
                      ? "text-green-800 line-through"
                      : "text-gray-900"
                  }`}
                >
                  {task.task}
                </span>
                {task.dueDate && (
                  <div className="text-sm text-gray-500 mt-1">
                    Vence: {new Date(task.dueDate).toLocaleDateString()}
                  </div>
                )}
              </div>
              {task.dueDate &&
                new Date(task.dueDate) < new Date() &&
                !task.completed && (
                  <span className="text-red-500 text-sm font-medium">
                    Vencida
                  </span>
                )}
            </div>
          ))}
        </div>

        {/* Add New Task */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <button className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-md font-medium hover:bg-gray-200 transition-colors">
            + Agregar Tarea
          </button>
        </div>
      </div>
    </div>
  );
}
