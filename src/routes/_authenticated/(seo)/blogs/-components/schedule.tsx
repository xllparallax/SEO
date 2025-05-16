import {
  eachDayOfInterval,
  endOfMonth,
  format,
  getDay,
  isToday,
  startOfMonth,
} from "date-fns";
import { useState } from "react";
import { ScheduleBlog } from "../schedule";
import { es } from "date-fns/locale";

type ScheduleProps = {
  scheduleBlogs: ScheduleBlog[];
};

export function Schedule({ scheduleBlogs }: ScheduleProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const startDay = getDay(monthStart);

  const diasSemana = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

  const prevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    );
  };

  // Función para ir al mes siguiente
  const nextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    );
  };

  // Función para obtener blogs programados para una fecha específica
  const getBlogsForDate = (date: Date) => {
    const formattedDate = format(date, "yyyy-MM-dd");
    return scheduleBlogs.filter(
      (blog) => blog.fechaPublicacion === formattedDate
    );
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="p-4 flex items-center justify-between bg-indigo-50 border-b border-indigo-100">
        <h2 className="text-lg font-medium text-indigo-800">
          {format(currentMonth, "MMMM yyyy", { locale: es })}
        </h2>
        <div className="flex space-x-2">
          <button
            onClick={prevMonth}
            className="p-2 rounded-full hover:bg-indigo-100 focus:outline-none"
          >
            <svg
              className="h-5 w-5 text-indigo-600"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <button
            onClick={nextMonth}
            className="p-2 rounded-full hover:bg-indigo-100 focus:outline-none"
          >
            <svg
              className="h-5 w-5 text-indigo-600"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px bg-gray-200">
        {diasSemana.map((dia) => (
          <div
            key={dia}
            className="bg-gray-50 py-2 text-center text-xs font-medium text-gray-500"
          >
            {dia}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-px bg-gray-200">
        {/* Espacios vacíos para los días anteriores al primer día del mes */}
        {Array.from({ length: startDay }).map((_, index) => (
          <div
            key={`empty-${index}`}
            className="bg-white h-24 p-1 sm:p-2"
          ></div>
        ))}

        {/* Días del mes */}
        {daysInMonth.map((day) => {
          const blogsForDay = getBlogsForDate(day);
          return (
            <div
              key={day.toString()}
              className={`bg-white h-24 p-1 sm:p-2 ${
                isToday(day) ? "bg-indigo-50" : ""
              }`}
            >
              <div className="flex justify-between">
                <span
                  className={`text-sm font-medium ${
                    isToday(day) ? "text-indigo-600" : "text-gray-700"
                  }`}
                >
                  {format(day, "d")}
                </span>
                {blogsForDay.length > 0 && (
                  <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-medium text-white bg-indigo-600 rounded-full">
                    {blogsForDay.length}
                  </span>
                )}
              </div>
              <div className="mt-1 overflow-y-auto max-h-16">
                {blogsForDay.map((blog) => (
                  <div
                    key={blog.id}
                    className={`text-xs p-1 mb-1 rounded truncate ${
                      blog.estado === "Publicado"
                        ? "bg-green-100 text-green-800"
                        : blog.estado === "Programado"
                        ? "bg-yellow-100 text-yellow-800"
                        : blog.estado === "Pendiente"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {blog.titulo.length > 15
                      ? `${blog.titulo.substring(0, 15)}...`
                      : blog.titulo}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
