import { ReactNode } from "@tanstack/react-router";
import { Search } from "lucide-react";

interface Props {
  searchQuery: string;
  handleSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  title?: string;
  description?: string;
  children?: ReactNode;
}

const FilesManagerHeader: React.FC<Props> = ({
  searchQuery,
  handleSearchChange,
  title,
  description,
  children,
}) => {
  return (
    <header className="bg-gray-100 dark:bg-slate-800 border-b border-gray-50 dark:border-slate-700 p-4 flex flex-col md:flex-row md:justify-between gap-2 items-start md:items-center mt-16 md:mt-0">
      <div>
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          {title}
        </h3>
        <p className="text-sm text-slate-400">{description}</p>
      </div>
      {/* Custom input search */}
      <div className="relative flex items-center gap-2">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar carpetas..."
          className="pl-10 pr-4 py-2 dark:bg-slate-700 bg-white dark:border-slate-600 border-slate-200 rounded-lg dark:text-white text-slate-900 dark:placeholder-slate-400 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
          value={searchQuery}
          onChange={handleSearchChange}
          name="search"
        />
        {children}
      </div>
    </header>
  );
};

export default FilesManagerHeader;
