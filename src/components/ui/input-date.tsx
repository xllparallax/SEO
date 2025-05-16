import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";

export interface DatePickerProps {
  onChange: (date: Date) => void;
  initialDate?: Date;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
  position?: "left" | "right" | "center";
  label?: string;
  placeholder?: string;
}

interface CalendarDay {
  day: number;
  month: number;
  year: number;
  isCurrentMonth: boolean;
}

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

const formatDateForDisplay = (date: Date): string => {
  return `${date.getDate()} ${SHORT_MONTH_NAMES[date.getMonth()]}, ${date.getFullYear()}`;
};

export function InputDate({
  onChange,
  initialDate,
  minDate,
  maxDate,
  className = "",
  position = "left",
  placeholder = "Seleccionar fecha",
}: DatePickerProps): JSX.Element {
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    initialDate || null
  );
  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());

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
    if (initialDate) {
      setSelectedDate(initialDate);
      setCurrentMonth(new Date(initialDate));
    }
  }, [initialDate]);

  useEffect(() => {
    if (selectedDate && onChange) {
      onChange(selectedDate);
    }
  }, [selectedDate, onChange]);

  const prevMonth = (): void => {
    setCurrentMonth((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() - 1);
      return newDate;
    });
  };

  const nextMonth = (): void => {
    setCurrentMonth((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + 1);
      return newDate;
    });
  };

  const handleDayClick = (date: CalendarDay): void => {
    const newDate = new Date(date.year, date.month, date.day);
    setSelectedDate(newDate);
    setShowCalendar(false);
  };

  const generateMonthData = (currentMonth: Date): CalendarDay[][] => {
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

    return weeks;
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
        className="flex items-center justify-between w-full px-3 py-2 rounded-lg bg-white cursor-pointer hover:border-gray-400 transition-all duration-200"
      >
        <div className="flex items-center gap-3">
          <div className="bg-indigo-100 p-1.5 rounded-lg">
            <Calendar size={14} className="text-indigo-500" />
          </div>
          <span className="capitalize text-xs text-gray-600">
            {selectedDate ? formatDateForDisplay(selectedDate) : placeholder}
          </span>
        </div>
      </div>

      <AnimatePresence>
        {showCalendar && (
          <motion.div
            ref={calendarRef}
            className={`
              absolute z-20 mt-1 bg-white rounded-lg shadow-sm border border-gray-100 p-6 w-[320px]
              ${getPositionClass()}
            `}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className="flex justify-between items-center mb-4">
              <button
                onClick={prevMonth}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="capitalize text-xs text-gray-800">
                {getMonthName(currentMonth)}
              </div>
              <button
                onClick={nextMonth}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="calendar-weekdays capitalize grid grid-cols-7 text-center text-xs font-medium text-gray-500 mb-2">
              {WEEKDAY_NAMES.map((day) => (
                <div key={day} className="py-1">
                  {day}
                </div>
              ))}
            </div>

            <div className="calendar-days">
              {generateMonthData(currentMonth).map((week, weekIndex) => (
                <div key={weekIndex} className="grid grid-cols-7 gap-1">
                  {week.map((dateObj, dayIndex) => {
                    const fullDate = new Date(
                      dateObj.year,
                      dateObj.month,
                      dateObj.day
                    );
                    const isToday =
                      fullDate.toDateString() === new Date().toDateString();
                    const isSelected =
                      selectedDate?.toDateString() === fullDate.toDateString();
                    const isDisabled =
                      (minDate && fullDate < minDate) ||
                      (maxDate && fullDate > maxDate);

                    return (
                      <div
                        key={dayIndex}
                        onClick={() => !isDisabled && handleDayClick(dateObj)}
                        className={`
                          relative h-8 w-8 flex items-center justify-center text-xs rounded-full mx-auto
                          cursor-pointer transition-all duration-200
                          ${!dateObj.isCurrentMonth ? "text-gray-300" : "text-gray-600"} 
                          ${isToday ? "font-semibold" : ""}
                          ${isDisabled ? "cursor-not-allowed opacity-50" : ""}
                          ${isSelected ? "bg-indigo-600 text-white font-medium shadow-sm" : "hover:bg-gray-100"}
                        `}
                      >
                        {dateObj.day}
                        {isToday && (
                          <div className="absolute -bottom-1 w-1 h-1 bg-indigo-600 rounded-full"></div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-end items-center pt-2">
              <Button
                variant={"outline"}
                onClick={() => setShowCalendar(false)}
                className="px-3 py-1.5 text-xs rounded-lg"
              >
                Aceptar
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
