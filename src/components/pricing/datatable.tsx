/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Column } from "./types";
import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import {
  Search,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  title?: string;
  searchable?: boolean;
  meta?: PaginationMeta;
}

const DataTable = ({
  columns,
  data,
  title,
  searchable = true,
  meta,
}: DataTableProps) => {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortColumn, setSortColumn] = useState("");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const handleSort = (accessor: string) => {
    if (sortColumn === accessor) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(accessor);
      setSortDirection("asc");
    }
  };

  const sortedData = Array.isArray(data)
    ? [...data].sort((a, b) => {
        if (!sortColumn) return 0;
        const aValue = a[sortColumn];
        const bValue = b[sortColumn];
        if (typeof aValue === "number" && typeof bValue === "number") {
          return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
        }
        const aString = String(aValue).toLowerCase();
        const bString = String(bValue).toLowerCase();
        return sortDirection === "asc"
          ? aString.localeCompare(bString)
          : bString.localeCompare(aString);
      })
    : [];

  const filteredData = sortedData.filter((row) => {
    if (!searchTerm) return true;
    return Object.values(row).some(
      (value) =>
        value &&
        value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const handlePageChange = (newPage: number) => {
    const pageStr = newPage.toString().replace(/"/g, "");
    router.navigate({
      //@ts-ignore
      search: (prev) => ({ ...prev, page: pageStr }),
    });
  };

  const renderPaginationButtons = () => {
    if (!meta) return null;

    const { page, totalPages } = meta;
    const buttons = [];

    buttons.push(
      <button
        key="first"
        onClick={() => handlePageChange(1)}
        className={`px-3 py-1.5 rounded-full text-xs cursor-pointer ${
          page === 1
            ? "bg-indigo-100 text-indigo-700 font-medium"
            : "hover:bg-gray-100"
        }`}
      >
        1
      </button>
    );

    if (totalPages <= 7) {
      for (let i = 2; i < totalPages; i++) {
        buttons.push(
          <button
            key={i}
            onClick={() => handlePageChange(i)}
            className={`px-3 py-1.5 rounded-full text-xs cursor-pointer ${
              page === i
                ? "bg-indigo-100 text-indigo-700 font-medium"
                : "hover:bg-gray-100"
            }`}
          >
            {i}
          </button>
        );
      }
    } else {
      if (page > 3) {
        buttons.push(
          <span key="dots1" className="px-3 py-1.5 text-gray-500 text-xs">
            ...
          </span>
        );
      }

      const rangeStart = Math.max(2, page - 1);
      const rangeEnd = Math.min(totalPages - 1, page + 1);

      for (let i = rangeStart; i <= rangeEnd; i++) {
        if (i < totalPages) {
          buttons.push(
            <button
              key={i}
              onClick={() => handlePageChange(i)}
              className={`px-3 py-1.5 rounded-full text-xs cursor-pointer ${
                page === i
                  ? "bg-indigo-100 text-indigo-700 font-medium"
                  : "hover:bg-gray-100"
              }`}
            >
              {i}
            </button>
          );
        }
      }

      if (page < totalPages - 2) {
        buttons.push(
          <span key="dots2" className="px-2 py-1 text-gray-500">
            ...
          </span>
        );
      }
    }

    if (totalPages > 1) {
      buttons.push(
        <button
          key="last"
          onClick={() => handlePageChange(totalPages)}
          className={`px-3 py-1.5 rounded-full text-xs cursor-pointer ${
            page === totalPages
              ? "bg-indigo-100 text-indigo-700 font-medium"
              : "hover:bg-gray-100"
          }`}
        >
          {totalPages}
        </button>
      );
    }

    return buttons;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      {(title || searchable) && (
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          {title && <h2 className="text-lg font-medium">{title}</h2>}
          {searchable && (
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="bg-gray-50 border border-gray-300 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 p-2"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          )}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full table-fixed divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns?.map((column, index) => (
                <th
                  key={index}
                  scope="col"
                  className={`px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider cursor-pointer ${
                    index === 0 ? "w-48" : "w-32"
                  }`}
                  onClick={() => handleSort(column.accessor)}
                >
                  <div className="flex items-center space-x-1">
                    <span className="text-xs">{column.header}</span>
                    {sortColumn === column.accessor && (
                      <span>
                        {sortDirection === "asc" ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredData.length > 0 ? (
              filteredData.map((row, rowIndex) => (
                <tr key={rowIndex} className="hover:bg-gray-50">
                  {columns.map((column, colIndex) => (
                    <td
                      key={colIndex}
                      className={`px-6 py-4 whitespace-nowrap text-sm text-gray-500 ${
                        colIndex === 0 ? "line-clamp-1" : ""
                      }`}
                    >
                      {column.cell
                        ? column.cell(row[column.accessor], row)
                        : row[column.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-4 text-center text-sm text-gray-500"
                >
                  No se encontraron resultados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {meta && meta.totalPages > 1 && (
        <div className="border-t border-gray-200 py-4 px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center text-sm text-gray-500">
              <span className="text-xs">
                Mostrando {(meta.page - 1) * meta.limit + 1} a{" "}
                {Math.min(meta.page * meta.limit, meta.total)} de{" "}
                <strong>{meta.total} resultados</strong>
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => handlePageChange(meta.page - 1)}
                disabled={meta.page <= 1}
                className="p-2 rounded-full text-gray-500 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Página anterior"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex gap-2 text-xs items-center ">
                {renderPaginationButtons()}
              </div>

              <button
                onClick={() => handlePageChange(meta.page + 1)}
                disabled={meta.page >= meta.totalPages}
                className="p-2 rounded-full text-gray-500 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Página siguiente"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
