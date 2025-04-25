/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Clock, FileClock, FileText, X } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { useGetReports } from "../hooks/use-get-reports";
import { useNavigate } from "@tanstack/react-router";

interface Report {
  id: string;
  name: string;
  mapping_ids?: string[];
  created_at: string;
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
        to: "/pricing/comparison",
        search: {
          //@ts-ignore
          ids: report.mapping_ids.join(","),
        },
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
          className="fixed inset-0 bg-black opacity-25 z-30"
        ></div>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className={`fixed inset-y-0 right-0 w-80 bg-white shadow-lg transform transition-transform duration-300 z-40 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 flex justify-between items-center">
            <h2 className="text-sm text-gray-600 flex items-center gap-2">
              <div className="flex items-center justify-center w-6 h-6 rounded-lg bg-purple-50">
                <FileText size={14} className="text-purple-500" />
              </div>
              Informes
            </h2>
            <Button
              onClick={onClose}
              className="rounded-full p-1 bg-transparent hover:bg-gray-200"
            >
              <X size={17} className="text-gray-600" />
            </Button>
          </div>
          <div className="flex-1 overflow-y-aut">
            {isLoading ? (
              <div className="flex justify-center items-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500"></div>
              </div>
            ) : data?.data && data.data.length > 0 ? (
              <div className="p-4 space-y-2">
                {data.data.map((report: Report) => (
                  <div
                    key={report.id}
                    className="cursor-pointer transition-all duration-200 group"
                    onClick={() => handleSelectReport(report)}
                  >
                    <div className="w-full text-left p-4 bg-white rounded-lg border border-gray-200 group-hover:border-indigo-200">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-semibold text-gray-900 ">
                          {report.name}
                        </h3>
                        <span className="bg-indigo-50 text-indigo-600 text-xs px-2 py-1 rounded-full font-medium">
                          Informe
                        </span>
                      </div>

                      <div className="flex items-center text-xs text-gray-500 mb-2">
                        <Clock className="h-3 w-3 mr-1 text-gray-400" />
                        <span>{formatDate(report.created_at)}</span>
                      </div>

                      {report.mapping_ids && (
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-gray-500">
                            {report.mapping_ids.length} productos
                          </p>
                          <div className="text-xs px-2 py-1 bg-green-50 text-green-600 rounded-full">
                            Ver detalles
                          </div>
                        </div>
                      )}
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
