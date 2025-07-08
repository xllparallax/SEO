import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";

interface Props {
  searchQuery: string;
  handleSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const FilesManagerHeader: React.FC<Props> = ({
  searchQuery,
  handleSearchChange,
}) => {
  const { t } = useTranslation();
  return (
    <header className="bg-slate-800 border-b border-slate-700 p-4 flex flex-col md:flex-row md:justify-between gap-2 items-start md:items-center mt-16 md:mt-0">
      <div>
        <h3 className="text-lg font-semibold text-white">
          {t("seo:filesManager.header.title")}
        </h3>
        <p className="text-sm text-slate-400">
          {t("seo:filesManager.header.description")}
        </p>
      </div>
      {/* Custom input search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar carpetas..."
          className="pl-10 pr-4 py-2 dark:bg-slate-700 bg-white dark:border-slate-600 border-slate-200 rounded-lg dark:text-white text-slate-900 dark:placeholder-slate-400 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
          value={searchQuery}
          onChange={handleSearchChange}
          name="search"
        />
      </div>
    </header>
  );
};

export default FilesManagerHeader;
