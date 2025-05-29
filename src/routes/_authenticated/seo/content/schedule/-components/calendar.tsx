import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, Edit, Plus } from "lucide-react";
import { Schedule } from "./schedule-form-content";

export function ScheduleContentsCalendar({ data }: { data: Schedule[] }) {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 4, 1));
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const monthNames = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  const monthYear = `${
    monthNames[currentDate.getMonth()]
  } ${currentDate.getFullYear()}`;
  const weekDays = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  const goToPreviousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
    );
  };

  const goToNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
    );
  };

  const days = getDaysInMonth();

  const isToday = (day: number | null) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  const getBlogsForDay = (day: number | null) => {
    if (!day) return [];

    return data.filter((blog) => {
      if (blog.publishedAt) {
        const publishDate = new Date(blog.publishedAt);
        if (
          publishDate.getDate() === day &&
          publishDate.getMonth() === currentDate.getMonth() &&
          publishDate.getFullYear() === currentDate.getFullYear()
        ) {
          return true;
        }
      }

      if (blog.scheduledFor) {
        const createDate = new Date(blog.scheduledFor);

        if (
          createDate.getDate() === day &&
          createDate.getMonth() === currentDate.getMonth() &&
          createDate.getFullYear() === currentDate.getFullYear()
        ) {
          return true;
        }
      }

      return false;
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getEventStyle = (isPublication: boolean) => {
    if (isPublication) {
      return "bg-indigo-100 text-indigo-700 border-indigo-300";
    } else {
      return "bg-emerald-100 text-emerald-700 border-emerald-300";
    }
  };

  const BlogItem = ({ blog, day }: { blog: any; day: number }) => {
    const publishDate = blog.publishedAt ? new Date(blog.publishedAt) : null;
    const createDate = new Date(blog.scheduledFor);

    let isPublication = false;
    let dateToShow = createDate;

    if (
      publishDate &&
      publishDate.getDate() === day &&
      publishDate.getMonth() === currentDate.getMonth() &&
      publishDate.getFullYear() === currentDate.getFullYear()
    ) {
      isPublication = true;
      dateToShow = publishDate;
    }

    return (
      <div
        className={`p-1 w-full text-xs rounded border flex items-start gap-1 cursor-pointer hover:opacity-80 transition-opacity ${getEventStyle(
          isPublication
        )}`}
        title={`${blog.title} - ${isPublication ? "Publicación" : "Creación"}`}
      >
        <div className="flex-shrink-0">
          {isPublication ? <Clock size={10} /> : <Edit size={10} />}
        </div>
        <div className="flex-1 min-w-0">
          <p className="truncate">{blog.title || "Sin título"}</p>
          <p className="text-[10px] text-right">
            {formatTime(dateToShow.toISOString())}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex items-center justify-center">
        <div className="flex w-full items-center justify-between px-6 py-3 rounded-t-2xl bg-indigo-50">
          <h3 className="text-sm font-bold text-indigo-700">{monthYear}</h3>
          <div className="flex items-center gap-10">
            <button
              onClick={goToPreviousMonth}
              className="p-1.5 rounded-full bg-indigo-50 hover:bg-indigo-100 transition-all cursor-pointer"
            >
              <ChevronLeft size={16} className="text-indigo-500" />
            </button>
            <button
              onClick={goToNextMonth}
              className="p-1.5 rounded-full bg-indigo-50 hover:bg-indigo-100 transition-all cursor-pointer"
            >
              <ChevronRight size={16} className="text-indigo-500" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-7 border-t border-l border-gray-200">
        {weekDays.map((day) => (
          <div
            key={day}
            className="py-2.5 text-center border-r border-gray-200 bg-gray-50 text-xs text-neutral-500"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0 border-t border-l border-gray-200 relative">
        {days.map((day, index) => {
          const blogsForDay = getBlogsForDay(day);

          return (
            <div
              key={index}
              className={`border-r border-b border-gray-200 p-2 h-[100px] max-h-[100px] relative ${
                day === null ? "bg-gray-100" : ""
              }`}
            >
              {day !== null && (
                <div className="flex flex-col gap-1">
                  <p
                    className={`text-xs ${
                      isToday(day)
                        ? "text-indigo-500 font-bold"
                        : "text-neutra4-700"
                    }`}
                  >
                    {day}
                  </p>

                  {blogsForDay.length > 0 && (
                    <>
                      <BlogItem blog={blogsForDay[0]} day={day} />

                      {blogsForDay.length > 1 && (
                        <div className="relative">
                          <button
                            onMouseEnter={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                            className="flex items-center gap-1 text-xs bg-gray-50 text-gray-700 px-2 py-1 rounded hover:bg-gray-100 transition-colors cursor-pointer"
                          >
                            <Plus size={8} />
                            {blogsForDay.length - 1}
                          </button>

                          {hoveredDay === day && (
                            <div
                              className="absolute top-full left-0 mt-1 z-50 bg-white border border-gray-200 rounded-lg shadow-md p-3 min-w-[200px]"
                              onMouseEnter={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                            >
                              <div className="space-y-2">
                                {blogsForDay.slice(1).map((blog, idx) => (
                                  <BlogItem key={idx} blog={blog} day={day} />
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 p-4 flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-emerald-100 border border-emerald-300 rounded"></div>
          <span className="text-xs text-gray-600">Creación</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-indigo-100 border border-indigo-300 rounded"></div>
          <span className="text-xs text-gray-600">Publicación</span>
        </div>
      </div>
    </div>
  );
}
