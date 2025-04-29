import { Button } from "../../../components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { useGetReports } from "../hooks/use-get-reports";
import {
  X,
  Clock,
  FileText,
  FileClock,
  ShoppingBag,
  ChevronRight,
} from "lucide-react";

interface Report {
  id: string;
  name: string;
  mapping_ids?: string[];
  created_at: string;
  sale_direct?: boolean;
}

interface SavedReportsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const SavedReportsDrawer: React.FC<SavedReportsDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();
  const { data, isLoading } = useGetReports();

  const handleSelectReport = (report: Report) => {
    if (report.mapping_ids && report.mapping_ids.length > 0) {
      navigate({
        to: `/pricing/reports/${report.id}`,
      });
      onClose();
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/15 backdrop-blur-xs z-30"
        ></div>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className={`fixed inset-y-0 right-0 w-80 bg-white shadow-lg transform transition-transform duration-300 z-40 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 flex justify-between items-center border-b border-gray-100">
            <h2 className="text-sm text-gray-600 flex items-center gap-2">
              <div className="flex items-center justify-center w-6 h-6 rounded-lg bg-purple-100">
                <FileText size={14} className="text-purple-500" />
              </div>
              Informes
            </h2>
            <Button
              onClick={onClose}
              className="rounded-full p-1 bg-transparent hover:bg-gray-100"
            >
              <X size={17} className="text-gray-600" />
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto">
            {isLoading ? (
              <div className="flex justify-center items-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500"></div>
              </div>
            ) : data?.data && data.data.length > 0 ? (
              <div className="p-4 space-y-4">
                {data.data.map((report: Report) => (
                  <div
                    key={report.id}
                    className="cursor-pointer transition-all duration-200 group"
                    onClick={() => handleSelectReport(report)}
                  >
                    <div className="flex items-center justify-between w-full text-left p-4 bg-gray-50 rounded-lg group-hover:bg-indigo-50 group-hover:border-indigo-200 hover:shadow-sm">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm text-indigo-800">
                            {report.name}
                          </h3>
                        </div>

                        <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
                          <Clock className="h-3 w-3 text-gray-400" />
                          <span>{formatDate(report.created_at)}</span>
                        </div>

                        {report.sale_direct && (
                          <div className="flex items-center gap-1 text-xs text-purple-600 bg-purple-100 rounded-full px-2 py-1 w-fit">
                            <ShoppingBag size={12} />
                            <span>Venta Directa</span>
                          </div>
                        )}
                        {report.mapping_ids && (
                          <div className="flex items-center justify-between">
                            <p className="text-xs text-gray-600">
                              {report.mapping_ids.length} productos
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-center bg-indigo-100 w-8 h-8 rounded-full">
                        <ChevronRight size={18} className="text-indigo-500" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full p-4 text-center gap-4">
                <FileClock size={35} className="text-gray-300 mb-2" />
                <p className="text-gray-600 text-sm">
                  No hay informes guardados
                </p>
                <p className="text-xs text-gray-400">
                  Guarda tus comparaciones para acceder a ellas fácilmente
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default SavedReportsDrawer;
