import React, { useState } from "react";
import { EventCard } from "./EventCard";
import { EventEditor } from "./EventEditor";
import { EventChecklist } from "./EventChecklist";

interface Event {
  id: string;
  name: string;
  type: "black-friday" | "cyber-monday" | "mothers-day" | "custom";
  startDate: string;
  endDate: string;
  status: "upcoming" | "active" | "completed";
  checklist: ChecklistItem[];
  content: {
    landingPages: number;
    blogPosts: number;
    banners: number;
  };
}

interface ChecklistItem {
  id: string;
  task: string;
  completed: boolean;
  dueDate?: string;
}

export function Calendar({ onEventSelect, selectedEvent }: any) {
  const [events, setEvents] = useState<Event[]>([
    {
      id: "1",
      name: "Black Friday 2024",
      type: "black-friday",
      startDate: "2024-11-29",
      endDate: "2024-11-30",
      status: "upcoming",
      checklist: [
        {
          id: "1",
          task: "Crear landing page principal",
          completed: false,
          dueDate: "2024-11-20",
        },
        {
          id: "2",
          task: "Programar publicaciones en blog",
          completed: false,
          dueDate: "2024-11-25",
        },
        { id: "3", task: "Actualizar meta descripciones", completed: true },
        {
          id: "4",
          task: "Configurar banners promocionales",
          completed: false,
          dueDate: "2024-11-28",
        },
      ],
      content: {
        landingPages: 3,
        blogPosts: 5,
        banners: 2,
      },
    },
    {
      id: "2",
      name: "Día de la Madre",
      type: "mothers-day",
      startDate: "2024-05-12",
      endDate: "2024-05-12",
      status: "completed",
      checklist: [
        { id: "1", task: "Crear landing page principal", completed: true },
        { id: "2", task: "Programar publicaciones en blog", completed: true },
        { id: "3", task: "Actualizar meta descripciones", completed: true },
      ],
      content: {
        landingPages: 1,
        blogPosts: 3,
        banners: 1,
      },
    },
  ]);

  const [showEventEditor, setShowEventEditor] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const handleCreateEvent = () => {
    setEditingEvent(null);
    setShowEventEditor(true);
  };

  const handleEditEvent = (event: Event) => {
    setEditingEvent(event);
    setShowEventEditor(true);
  };

  const handleSaveEvent = (eventData: Event) => {
    if (editingEvent) {
      setEvents(events.map((e) => (e.id === eventData.id ? eventData : e)));
    } else {
      setEvents([...events, { ...eventData, id: Date.now().toString() }]);
    }
    setShowEventEditor(false);
    setEditingEvent(null);
  };

  const handleDeleteEvent = (eventId: string) => {
    setEvents(events.filter((e) => e.id !== eventId));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Calendario de Eventos
        </h2>
        <button
          onClick={handleCreateEvent}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Crear Evento
        </button>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onEdit={() => handleEditEvent(event)}
            onDelete={() => handleDeleteEvent(event.id)}
            onSelect={() => onEventSelect(event)}
            isSelected={selectedEvent?.id === event.id}
          />
        ))}
      </div>

      {/* Event Details */}
      {selectedEvent && (
        <div className="mt-8">
          <EventChecklist event={selectedEvent} />
        </div>
      )}

      {/* Event Editor Modal */}
      {showEventEditor && (
        <EventEditor
          event={editingEvent}
          onSave={handleSaveEvent}
          onClose={() => setShowEventEditor(false)}
        />
      )}
    </div>
  );
}
