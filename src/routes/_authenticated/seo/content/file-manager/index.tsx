import { Button } from "../../../../../components/ui/button";
import { Banner } from "../../../../../components/ui/banner";
import { Section } from "../../../../../components/ui/section";
import { useCallback, useMemo, useState } from "react";
import { Images, Upload } from "lucide-react";
import { useTranslation } from "react-i18next";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import useFileManager from "./-hooks/useFileManager";
import UploadFiles from "./-components/upload-files";
import { FloatingLabelInput } from "../../../../../components/ui/floating-label-input";
import { InputText } from "../../../../../components/ui/input-text";

export const Route = createFileRoute(
  "/_authenticated/seo/content/file-manager/"
)({
  component: RouteComponent,
});

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB total

function RouteComponent() {
  const { t } = useTranslation();
  const router = useRouter();
  const {
    files,
    handleDropChange,
    handleChangeFile,
    handleClearFiles,
    handleDeleteFile,
  } = useFileManager();

  const [view, setView] = useState<"upload" | "library">("upload");

  const currentSize = useMemo(
    () => files.reduce((acc, file) => acc + file.size, 0),
    [files]
  );

  const progressPercentage = useMemo(
    () => Math.min((currentSize / MAX_FILE_SIZE) * 100, 100),
    [currentSize]
  );

  const formatFileSize = useCallback((bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (
      Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
    );
  }, []);

  const handleGoToFiles = () =>
    router.navigate({ to: "/seo/content/file-manager/files" });

  return (
    <Section>
      <Banner
        title={t("seo:gallery.banner.title")}
        description={t("seo:gallery.banner.description")}
        bgBlur="blue"
      />
      <div className="flex items-start justify-center w-full h-auto">
        <div className="flex gap-4 w-full items-center justify-start">
          <Button
            variant="outline"
            icon={<Upload size={16} />}
            onClick={() => setView("upload")}
            className={`text-xs border-none ${
              view === "upload"
                ? "bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 text-black dark:text-white"
                : "text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-400"
            }`}
          >
            {t("common:buttons.add")}
          </Button>
          <Button
            variant="outline"
            icon={<Images size={16} />}
            // onClick={() => setView("library")}
            onClick={handleGoToFiles}
            className={`text-xs border-none ${
              view === "library"
                ? "bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 text-black dark:text-white"
                : "text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-400"
            }`}
          >
            {t("seo:gallery.buttons.fileLibrary")}
          </Button>
        </div>
      </div>
      {view === "upload" && (
        <section>
          <div className="flex flex-col gap-2 mb-6">
            <label
              htmlFor="directoryName"
              className="text-sm font-medium text-gray-700 dark:text-white"
            >
              Nombre de la carpeta
            </label>
            <InputText
              placeholder="Ej: Documentos, Imágenes, Videos"
              id="directoryName"
              className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300">
                {files.length} archivo{files.length !== 1 ? "s" : ""}{" "}
                seleccionado
                {files.length !== 1 ? "s" : ""}
              </span>
              <span className="text-slate-400">
                {formatFileSize(currentSize)} / {formatFileSize(MAX_FILE_SIZE)}
              </span>
            </div>
            <div className="space-y-2">
              <div className="w-full bg-slate-800 rounded-full h-1.5">
                <div
                  className={`bg-blue-500 h-1.5 rounded-full transition-all duration-300 ${
                    progressPercentage >= 90 ? "bg-red-500" : ""
                  }`}
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-400">
                <span>{progressPercentage.toFixed(1)}% usado</span>
              </div>
            </div>
          </div>
          <UploadFiles
            files={files}
            handleDropChange={handleDropChange}
            onChange={handleChangeFile}
            formatFileSize={formatFileSize}
            handleDeleteFile={handleDeleteFile}
            multiple
          />
          <hr className="my-6 border-gray-400" />
          <footer className="flex gap-2 justify-between">
            <Button
              className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-600"
              onClick={handleClearFiles}
            >
              Limpiar todo
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Subir archivos
            </Button>
          </footer>
        </section>
      )}
    </Section>
  );
}
