import { Calendar, Clock, Sheet } from "lucide-react";
import { SchduleContentsTable } from "./schedule-contents-table";
import { ScheduleContentsCalendar } from "./calendar";
import { useGetScheduleContents } from "../-hooks/use-get-schedule-content";
import { useState } from "react";

export function ScheduleContents() {
  const [view, setView] = useState<"table" | "calendar">("table");

  const handleViewChange = (newView: "table" | "calendar") => {
    setView(newView);
  };

  const { schedules } = useGetScheduleContents();

  return (
    <div className="flex flex-col flex-1 h-full gap-6 bg-white rounded-2xl p-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2 w-full">
          <div className="p-2 bg-yellow-50 rounded-lg">
            <Clock size={16} className="text-yellow-500" />
          </div>
          <p className="text-xs text-neutral-500">Blogs Programados</p>
        </div>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => handleViewChange("table")}
            className={`flex items-center justify-center gap-2 ${
              view !== "table" && "opacity-40"
            } bg-purple-50 px-3 py-2 rounded-lg cursor-pointer`}
          >
            <Sheet size={16} className="text-purple-500" />
            <span className="text-xs text-purple-500">Tabla</span>
          </button>
          <button
            onClick={() => handleViewChange("calendar")}
            className={`flex items-center justify-center gap-2 ${
              view !== "calendar" && "opacity-40"
            } bg-orange-50 px-3 py-2 rounded-lg cursor-pointer`}
          >
            <Calendar size={16} className="text-orange-500" />
            <span className="text-xs text-orange-500">Calendario</span>
          </button>
        </div>
      </div>
      <div className="flex flex-col flex-1 w-full h-full">
        {view === "table" && <SchduleContentsTable data={schedules} />}
        {view === "calendar" && <ScheduleContentsCalendar data={schedules} />}
      </div>
    </div>
  );
}
