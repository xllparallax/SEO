import { useRef, useState } from "react";
import { Download, Import } from "lucide-react";
import { AlertNotification } from "../../../../../../components/ui/alerts";
import { Button } from "../../../../../../components/ui/button";
import { AlertDialog } from "../../../../../../components/ui/alert-dialog";
import { useExportCsvPricing } from "../-hooks/use-export-csv";

export function ImportCSV() {
  const { exportCsv, isPending } = useExportCsvPricing();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [open, setOpen] = useState<boolean>(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];

    if (selectedFile) {
      const validExtensions = [".xlsx", ".xls"];
      const fileExtension = selectedFile.name.split(".").pop()?.toLowerCase();

      console.log({ selectedFile, fileExtension });

      if (validExtensions.includes(`.${fileExtension}`)) {
        await exportCsv({ file: selectedFile });
      } else {
        AlertNotification({
          message: "Por favor, selecciona un archivo válido (.xlsx o .xls).",
        });
      }
    }
  };

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <>
      <Button
        icon={<Import size={16} />}
        variant={"outline"}
        onClick={() => setOpen(true)}
        className="px-3 py-2 text-xs border-green-500 text-green-500 hover:bg-green-500"
      >
        Subir Archivo
      </Button>
      <AlertDialog
        open={open}
        title="Importar Excel"
        onClose={() => setOpen(!open)}
        description={
          <div className="w-full flex flex-col gap-7">
            <span className="text-xs">
              Descarga la plantilla o sube tu archivo Excel.
            </span>
            <div className="flex justify-end gap-2 w-full">
              <Button
                icon={<Download size={16} />}
                className="text-xs px-3 py-2"
                onClick={() =>
                  window.open(
                    "https://docs.google.com/spreadsheets/d/1QjcdxfMvD13GDWJ1B10CRxNTfhKsX78-/export?format=xlsx"
                  )
                }
              >
                Descargar
              </Button>
              <Button
                variant={"outline"}
                isLoading={isPending}
                icon={<Import size={16} />}
                className="text-xs px-3 py-2 border-green-500 text-green-500 hover:bg-green-500"
                onClick={handleUploadClick}
              >
                Subir
              </Button>
              <input
                type="file"
                accept=".xlsx,.xls"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>
        }
        className="w-82"
      ></AlertDialog>
    </>
  );
}
