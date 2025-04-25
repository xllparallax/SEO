/* eslint-disable prefer-const */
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
  MoreHorizontal,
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

        if (sortColumn === "variantes") {
          const aPrice = a.price || 0;
          const bPrice = b.price || 0;
          return sortDirection === "asc" ? aPrice - bPrice : bPrice - aPrice;
        }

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

    const price = row.price;
    if (price === undefined || price === null) return false;

    return price.toString().toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handlePageChange = (newPage: number) => {
    const pageStr = newPage.toString().replace(/"/g, "");
    router.navigate({
      // @ts-expect-error Type 'string' is not assignable to type 'number'.
      search: (prev) => ({ ...prev, page: pageStr }),
    });
  };

  const renderPaginationButtons = () => {
    if (!meta) return null;

    const { page, totalPages } = meta;
    const buttons = [];
    const maxVisiblePages = 3;
    const halfVisible = Math.floor(maxVisiblePages / 2);

    buttons.push(
      <button
        key="prev"
        onClick={() => handlePageChange(page - 1)}
        disabled={page <= 1}
        className="flex items-center g cursor-pointer gap-1 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
    );

    let startPage = Math.max(1, page - halfVisible);
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    if (startPage > 1) {
      buttons.push(
        <button
          key={1}
          onClick={() => handlePageChange(1)}
          className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900"
        >
          1
        </button>
      );
      if (startPage > 2) {
        buttons.push(
          <span key="dots-start" className="px-2 py-1.5">
            <MoreHorizontal className="h-4 w-4 text-gray-400" />
          </span>
        );
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`min-w-[2rem] px-3 py-2 text-xs rounded-full cursor-pointer transition-colors ${
            page === i
              ? "bg-indigo-500 text-white font-medium"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          }`}
        >
          {i}
        </button>
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        buttons.push(
          <span key="dots-end" className="px-2 py-1.5">
            <MoreHorizontal className="h-4 w-4 text-gray-400" />
          </span>
        );
      }
      buttons.push(
        <button
          key={totalPages}
          onClick={() => handlePageChange(totalPages)}
          className="px-3 py-1.5 text-xs cursor-pointer text-gray-600 hover:text-gray-900"
        >
          {totalPages}
        </button>
      );
    }

    buttons.push(
      <button
        key="next"
        onClick={() => handlePageChange(page + 1)}
        disabled={page >= totalPages}
        className="flex items-center gap-1 px-3 py-1.5 text-xs cursor-pointer text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    );

    return buttons;
  };

  const getColumnWidthClass = (accessor: string, index: number) => {
    switch (accessor) {
      case "name":
        return "w-64";
      case "model":
        return "w-32";
      case "price":
        return "w-28";
      case "marketplaces":
        return "w-48";
      case "id":
        return "w-32";
      default:
        return index === 0 ? "w-64" : "w-auto";
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100">
      {(title || searchable) && (
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          {title && (
            <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          )}
          {searchable && (
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="bg-white border border-gray-300 text-xs rounded-lg focus:ring-gray-500 focus:border-gray-500 block w-full pl-10 p-2.5 transition-colors"
                placeholder="Filtrar por precio..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          )}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full table-fixed divide-y divide-gray-100">
          <thead className="bg-gray-50">
            <tr>
              {columns?.map((column, index) => (
                <th
                  key={index}
                  scope="col"
                  className={`px-6 py-4 text-left text-xs font-medium text-gray-500 tracking-wider cursor-pointer hover:bg-gray-100 transition-colors ${getColumnWidthClass(
                    column.accessor,
                    index
                  )}`}
                  onClick={() => handleSort(column.accessor)}
                >
                  <div className="flex items-center gap-2">
                    <span>{column.header}</span>
                    <div className="flex flex-col">
                      <ChevronUp
                        className={`h-3 w-3 ${
                          sortColumn === column.accessor &&
                          sortDirection === "asc"
                            ? "text-gray-900"
                            : "text-gray-400"
                        }`}
                      />
                      <ChevronDown
                        className={`h-3 w-3 -mt-1 ${
                          sortColumn === column.accessor &&
                          sortDirection === "desc"
                            ? "text-gray-900"
                            : "text-gray-400"
                        }`}
                      />
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {filteredData.length > 0 ? (
              filteredData.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-gray-50 transition-colors duration-150"
                >
                  {columns.map((column, colIndex) => (
                    <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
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
                  className="px-6 py-8 text-center text-sm text-gray-500 bg-gray-50"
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
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-700">
              <span className="font-medium">
                {(meta.page - 1) * meta.limit + 1}
              </span>
              {" - "}
              <span className="font-medium">
                {Math.min(meta.page * meta.limit, meta.total)}
              </span>
              {" de "}
              <span className="font-medium">{meta.total}</span>
              {" resultados"}
            </p>

            <div className="flex items-center gap-1">
              {renderPaginationButtons()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
