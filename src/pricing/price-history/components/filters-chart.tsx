import { Button } from "../../../components/ui/button";
import { InputDate } from "../../../components/ui/input-date";
import { DateRangePicker } from "../../../components/ui/date-ranger-picker";
import { Filter, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

const filterOptions = [
  { id: "day", label: "Día" },
  { id: "15days", label: "15 días" },
  { id: "month", label: "Mes" },
  { id: "custom", label: "Personalizado" },
];

interface DateRange {
  start: Date;
  end: Date;
}

interface FiltersChartProps {
  onFilterChange?: (dateRange: DateRange) => void;
  onPriceChange?: (maxPrice: number) => void;
  initialDateRange?: DateRange;
  initialMaxPrice?: number;
  className?: string;
  setDataFiltered?: any;
}

export function FiltersChart({
  onFilterChange,
  //   onPriceChange,
  initialDateRange,
  //   initialMaxPrice = 5000000,
  className = "",
  setDataFiltered,
}: FiltersChartProps) {
  const [activeFilter, setActiveFilter] = useState<string>("day");
  const [isFiltersOpen, setIsFiltersOpen] = useState<boolean>(false);
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] =
    useState<boolean>(false);
  const [showCustomRange, setShowCustomRange] = useState<boolean>(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        filtersRef.current &&
        !filtersRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsFiltersOpen(false);
      }

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsFilterDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleFilters = () => {
    setIsFiltersOpen(!isFiltersOpen);
  };

  const handleFilterTypeChange = (filterId: string) => {
    setActiveFilter(filterId);
    setShowCustomRange(filterId === "custom");
    setIsFilterDropdownOpen(false);
  };

  const handleDateRangeChange = (range: DateRange) => {
    onFilterChange?.(range);
    setDataFiltered?.({
      day: range.start.toISOString().split("T")[0],
      month: `${range.start.getMonth() + 1}`,
      year: `${range.start.getFullYear()}`,
      startDay: range.start.toISOString().split("T")[0],
      endDay: range.end.toISOString().split("T")[0],
    });
  };

  const getActiveFilterLabel = () => {
    return (
      filterOptions.find((option) => option.id === activeFilter)?.label ||
      "Filtrar"
    );
  };

  const floatingPanelVariants = {
    hidden: {
      opacity: 0,
      y: -20,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 300,
      },
    },
    exit: {
      opacity: 0,
      y: -10,
      scale: 0.95,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <div className={`relative ${className}`}>
      <div ref={buttonRef} className="inline-block">
        <Button
          variant={"outline"}
          icon={<Filter size={14} />}
          className={`w-full text-xs px-3 py-1.5 ${isFiltersOpen && "bg-indigo-500 text-white"} md:w-auto`}
          onClick={toggleFilters}
        >
          Filtros
        </Button>
      </div>

      <AnimatePresence>
        {isFiltersOpen && (
          <motion.div
            ref={filtersRef}
            className="absolute z-50 mt-2 top-full right-0 w-72 md:w-96 bg-white rounded-lg border border-gray-100 shadow-sm p-4"
            variants={floatingPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs text-gray-700">Periodo de tiempo</h3>

                  <div className="relative" ref={dropdownRef}>
                    <Button
                      icon={
                        <ChevronDown
                          size={12}
                          style={{
                            transform: isFilterDropdownOpen
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                            transition: "transform 0.2s",
                          }}
                        />
                      }
                      className="flex items-center px-2.5 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-200 rounded-md shadow-xs cursor-pointer hover:bg-gray-50"
                      onClick={() =>
                        setIsFilterDropdownOpen(!isFilterDropdownOpen)
                      }
                    >
                      <span>{getActiveFilterLabel()}</span>
                    </Button>

                    <AnimatePresence>
                      {isFilterDropdownOpen && (
                        <motion.div
                          className="absolute right-0 z-10 mt-1 bg-white border border-gray-200 rounded-md shadow-lg w-32"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.15 }}
                        >
                          <div className="py-1">
                            {filterOptions.map((option) => (
                              <motion.button
                                key={option.id}
                                className={`block w-full px-3 py-1.5 text-xs text-left ${
                                  activeFilter === option.id
                                    ? "text-indigo-600 bg-indigo-50"
                                    : "text-gray-700 hover:bg-gray-50"
                                }`}
                                onClick={() =>
                                  handleFilterTypeChange(option.id)
                                }
                                whileHover={{
                                  backgroundColor:
                                    activeFilter === option.id
                                      ? "#EBF5FF"
                                      : "#F9FAFB",
                                }}
                              >
                                {option.label}
                              </motion.button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <AnimatePresence>
                  {activeFilter === "day" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <InputDate
                        onChange={}
                        placeholder="Selecciona una fecha"
                        minDate={new Date(2023, 0, 1)}
                        maxDate={new Date(2025, 11, 31)}
                        position="center"
                      />
                    </motion.div>
                  )}
                  {showCustomRange && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <DateRangePicker
                        onChange={handleDateRangeChange}
                        initialRange={
                          initialDateRange || {
                            start: new Date(
                              new Date().setMonth(new Date().getMonth() - 1)
                            ),
                            end: new Date(),
                          }
                        }
                        minDate={new Date(2022, 0, 1)}
                        maxDate={new Date()}
                        position="right"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-gray-100">
                <Button
                  variant="outline"
                  className="px-3 py-1 text-xs"
                  onClick={() => setIsFiltersOpen(false)}
                >
                  Cancelar
                </Button>
                <Button
                  variant="default"
                  className="px-3 py-1 text-xs"
                  onClick={() => setIsFiltersOpen(false)}
                >
                  Aplicar
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
