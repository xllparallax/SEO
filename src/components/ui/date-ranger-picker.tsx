import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";

export interface DateRange {
  start: Date;
  end: Date;
}

export interface DateRangePickerProps {
  onChange: (range: DateRange) => void;
  initialRange?: DateRange;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
  position?: "left" | "right" | "center";
}

interface CalendarDay {
  day: number;
  month: number;
  year: number;
  isCurrentMonth: boolean;
}

interface MonthData {
  year: number;
  month: number;
  days: CalendarDay[][];
}

// Constantes
const MONTH_NAMES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

const SHORT_MONTH_NAMES = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
];

const WEEKDAY_NAMES = ["lu", "ma", "mi", "ju", "vi", "sa", "do"];

const getMonthName = (date: Date): string => {
  return `${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
};

const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate();
};

const getFirstDayOfMonth = (year: number, month: number): number => {
  return new Date(year, month, 1).getDay();
};

const formatDateShort = (date: Date): string => {
  return `${SHORT_MONTH_NAMES[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
};

export function DateRangePicker({
  onChange,
  initialRange,
  minDate,
  maxDate,
  className = "",
  position = "right",
}: DateRangePickerProps): JSX.Element {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const [currentMonthA, setCurrentMonthA] = useState<Date>(new Date());
  const [currentMonthB, setCurrentMonthB] = useState<Date>(
    new Date(new Date().setMonth(new Date().getMonth() + 1))
  );
  const [selecting, setSelecting] = useState<"start" | "end">("start");

  const calendarRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent): void {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setShowCalendar(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (initialRange) {
      setStartDate(initialRange.start);
      setEndDate(initialRange.end);
    } else {
      const end = new Date();
      const start = new Date();
      start.setMonth(start.getMonth() - 12);

      setStartDate(start);
      setEndDate(end);

      if (onChange) {
        onChange({ start, end });
      }
    }
  }, [initialRange, onChange]);

  useEffect(() => {
    if (startDate && endDate && onChange) {
      onChange({ start: startDate, end: endDate });
    }
  }, [startDate, endDate, onChange]);

  const formatDateRange = (): string => {
    if (!startDate || !endDate) return "";
    return `${formatDateShort(startDate)} - ${formatDateShort(endDate)}`;
  };

  const prevMonth = (): void => {
    setCurrentMonthA((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() - 1);
      return newDate;
    });
    setCurrentMonthB((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() - 1);
      return newDate;
    });
  };

  const nextMonth = (): void => {
    setCurrentMonthA((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + 1);
      return newDate;
    });
    setCurrentMonthB((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + 1);
      return newDate;
    });
  };

  const handleDayClick = (date: CalendarDay): void => {
    const newDate = new Date(date.year, date.month, date.day);

    if (selecting === "start") {
      if (endDate && newDate > endDate) {
        setStartDate(endDate);
        setEndDate(newDate);
      } else {
        setStartDate(newDate);
        if (!endDate) {
          setSelecting("end");
        }
      }
    } else {
      if (newDate < startDate!) {
        setEndDate(startDate);
        setStartDate(newDate);
      } else {
        setEndDate(newDate);
      }
      setSelecting("start");
    }
  };

  const generateMonthData = (currentMonth: Date): MonthData => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);

    const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1;

    const allDays: CalendarDay[] = [];

    const prevMonthDays = getDaysInMonth(year, month - 1);
    for (let i = adjustedFirstDay - 1; i >= 0; i--) {
      allDays.push({
        day: prevMonthDays - i,
        month: month - 1,
        year: month === 0 ? year - 1 : year,
        isCurrentMonth: false,
      });
    }

    for (let i = 1; i <= daysInMonth; i++) {
      allDays.push({
        day: i,
        month,
        year,
        isCurrentMonth: true,
      });
    }

    const remainingDays = 7 - (allDays.length % 7);
    if (remainingDays < 7) {
      for (let i = 1; i <= remainingDays; i++) {
        allDays.push({
          day: i,
          month: month + 1,
          year: month === 11 ? year + 1 : year,
          isCurrentMonth: false,
        });
      }
    }

    const weeks: CalendarDay[][] = [];
    for (let i = 0; i < allDays.length; i += 7) {
      weeks.push(allDays.slice(i, i + 7));
    }

    return {
      year,
      month,
      days: weeks,
    };
  };

  const renderMonth = (monthData: MonthData): JSX.Element => {
    return (
      <div className="calendar-month">
        <div className="capitalize calendar-header text-xs text-center font-semibold text-gray-700 p-1 mb-2">
          {getMonthName(new Date(monthData.year, monthData.month))}
        </div>
        <div className="calendar-weekdays capitalize grid grid-cols-7 text-center text-xs text-gray-500 mb-2">
          {WEEKDAY_NAMES.map((day) => (
            <div key={day} className="py-1">
              {day}
            </div>
          ))}
        </div>
        <div className="">
          {monthData.days.map((week, weekIndex) => (
            <div key={weekIndex} className="grid grid-cols-7 gap-1 space-y-1.5">
              {week.map((dateObj, dayIndex) => {
                const fullDate = new Date(
                  dateObj.year,
                  dateObj.month,
                  dateObj.day
                );
                const isToday =
                  fullDate.toDateString() === new Date().toDateString();
                const isSelected =
                  startDate?.toDateString() === fullDate.toDateString() ||
                  endDate?.toDateString() === fullDate.toDateString();
                const isInRange =
                  startDate &&
                  endDate &&
                  fullDate >= startDate &&
                  fullDate <= endDate;
                const isDisabled =
                  (minDate && fullDate < minDate) ||
                  (maxDate && fullDate > maxDate);

                return (
                  <div
                    key={dayIndex}
                    onClick={() => !isDisabled && handleDayClick(dateObj)}
                    className={`
                      relative h-8 w-8 flex gap-1 items-center justify-center rounded-full mx-auto
                      cursor-pointer transition-all duration-200 text-xs
                      ${!dateObj.isCurrentMonth ? "text-gray-300" : "text-gray-700"} 
                      ${isToday ? "font-semibold" : ""}
                      ${isDisabled ? "cursor-not-allowed opacity-50" : ""}
                      ${isSelected ? "bg-indigo-600 text-white font-medium shadow-sm" : ""}
                      ${isInRange && !isSelected ? "bg-indigo-50 text-indigo-700" : "hover:text-indigo-700 hover:bg-gray-100"}
                    `}
                  >
                    {dateObj.day}
                    {isToday && (
                      <div className="absolute -bottom-1.5 w-1 h-1 bg-indigo-600 rounded-full"></div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const getPositionClass = (): string => {
    switch (position) {
      case "right":
        return "right-0";
      case "center":
        return "left-1/2 -translate-x-1/2";
      case "left":
      default:
        return "left-0";
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div
        ref={buttonRef}
        onClick={() => setShowCalendar(!showCalendar)}
        className="flex items-center justify-between w-full px-3 py-2 rounded-lg bg-white cursor-pointer hover:border-gray-400 transition-all duration-200 hover:shadow-sm"
      >
        <div className="flex items-center gap-3">
          <div className="bg-indigo-100 p-1.5 rounded-lg">
            <Calendar size={14} className="text-indigo-500" />
          </div>
          <span className="capitalize text-xs text-gray-600">
            {startDate && endDate
              ? formatDateRange()
              : "Seleccionar rango de fechas"}
          </span>
        </div>
      </div>

      <AnimatePresence>
        {showCalendar && (
          <motion.div
            ref={calendarRef}
            className={`
              absolute z-20 mt-1 bg-white rounded-lg shadow-xl border border-gray-100 p-4 w-[650px]
              ${getPositionClass()}
            `}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className="flex justify-between items-center mb-2">
              <button
                onClick={prevMonth}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="text-xs text-gray-700">
                {selecting === "start"
                  ? "Selecciona fecha inicial"
                  : "Selecciona fecha final"}
              </div>
              <button
                onClick={nextMonth}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {renderMonth(generateMonthData(currentMonthA))}
              {renderMonth(generateMonthData(currentMonthB))}
            </div>

            <div className="mt-6 flex justify-between items-center pt-4 border-t border-gray-100">
              <Button
                variant="secondary"
                onClick={() => setShowCalendar(false)}
                className="text-xs px-3 py-1.5 text-gray-500 hover:bg-gray-50"
              >
                Cancelar
              </Button>
              <Button variant="outline" className="text-xs px-3 py-1.5">
                Aplicar
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
