import { createFileRoute } from "@tanstack/react-router";
import FilesManagerHeader from "./-components/FilesManagerHeader";
import { Section } from "../../../../../../components/ui/section";
import FileManagerEmptyState from "./-components/FileManagerEmptyState";
import { z } from "zod";
import useDirectoryFiles from "./-hooks/useDirectoryFiles";
import { useTranslation } from "react-i18next";
import { IFile } from "./-interfaces/fileManager.interface";
import FileCard from "./-components/FileCard";
import { useState } from "react";
import FileDetailModal from "./-components/FileDetailModal";

export const mockFiles: IFile[] = [
  {
    id: "1",
    name: "producto-hero.jpg",
    type: "image",
    size: 2048576, // 2MB
    url: "https://placehold.co/600x400",
    thumbnail: "https://placehold.co/300x200",
    folder: "Imágenes",
    createdAt: new Date("2024-01-20"),
    seo: {
      title: "Imagen Hero del Producto",
      alt: "Imagen principal del producto mostrando características",
      description: "Imagen hero utilizada en la página principal del producto",
      keywords: ["producto", "hero", "principal", "landing"],
    },
  },
  {
    id: "2",
    name: "demo-video.mp4",
    type: "video",
    size: 15728640, // 15MB
    url: "https://placehold.co/600x400",
    thumbnail: "https://placehold.co/300x200",
    folder: "Videos",
    createdAt: new Date("2024-02-01"),
    seo: {
      title: "Video Demo del Producto",
      alt: "Video demostrativo de las funcionalidades",
      description:
        "Video que muestra cómo usar las principales características",
      keywords: ["demo", "tutorial", "producto", "funcionalidades"],
    },
  },
  {
    id: "3",
    name: "logo-empresa.png",
    type: "image",
    size: 512000, // 500KB
    url: "https://placehold.co/600x400",
    thumbnail: "https://placehold.co/300x200",
    folder: "Imágenes",
    createdAt: new Date("2024-01-25"),
    seo: {
      title: "Logo de la Empresa",
      alt: "Logotipo oficial de la empresa",
      description: "Logo principal utilizado en el branding corporativo",
      keywords: ["logo", "empresa", "branding", "corporativo"],
    },
  },
  {
    id: "4",
    name: "tutorial-basico.mp4",
    type: "video",
    size: 25165824, // 24MB
    url: "https://placehold.co/600x400",
    thumbnail: "https://placehold.co/300x200",
    folder: "Videos",
    createdAt: new Date("2024-02-05"),
    seo: {
      title: "Tutorial Básico",
      alt: "Video tutorial para principiantes",
      description: "Guía paso a paso para nuevos usuarios",
      keywords: ["tutorial", "básico", "principiantes", "guía"],
    },
  },
];

const fileManagerSearchSchema = z.object({
  search: z.string().optional(),
});

export const Route = createFileRoute(
  "/_authenticated/seo/content/file-manager/files/$directoryId"
)({
  component: RouteComponent,
  validateSearch: (search) => fileManagerSearchSchema.parse(search),
});

function RouteComponent() {
  const { directoryId } = Route.useParams();
  const { t } = useTranslation();
  const { handleSearchChange, searchQuery } = useDirectoryFiles(directoryId);
  const [selectedFile, setSelectedFile] = useState<IFile | null>(null);
  const handleSelectFile = (fileItem: IFile) => setSelectedFile(fileItem);

  return (
    <>
      <FilesManagerHeader
        searchQuery={searchQuery}
        handleSearchChange={handleSearchChange}
        title="Imágenes"
        description="Archivos de imágenes"
      />
      <Section>
        {mockFiles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {mockFiles.map((fileItem, index) => (
              <FileCard
                key={index}
                fileItem={fileItem}
                handleSelectFile={handleSelectFile}
              />
            ))}
          </div>
        ) : (
          <div className="min-h-[60dvh] grid place-items-center">
            <FileManagerEmptyState
              title={t("seo:filesManager.emptyStates.directoryFiles.title")}
              description={t(
                "seo:filesManager.emptyStates.directoryFiles.description"
              )}
            />
          </div>
        )}
      </Section>
      {/* File detail modal */}
      {selectedFile && (
        <FileDetailModal
          file={selectedFile}
          onClose={() => setSelectedFile(null)}
          // onDelete={onFileDelete}
        />
      )}
    </>
  );
}
