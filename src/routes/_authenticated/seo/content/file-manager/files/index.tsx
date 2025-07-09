import { createFileRoute } from "@tanstack/react-router";
import { Section } from "../../../../../../components/ui/section";
import { useTranslation } from "react-i18next";
import FilesManagerHeader from "./-components/FilesManagerHeader";
import FileManagerEmptyState from "./-components/FileManagerEmptyState";
import useDirectoryManager from "./-hooks/useDirectoryManager";
import { z } from "zod";
import { IFolder } from "./-interfaces/fileManager.interface";
import DirectoryCard from "./-components/DirectoryCard";

const fileManagerSearchSchema = z.object({
  search: z.string().optional(),
});

//TODO: delete this when we have the real data
export const mockFolders: IFolder[] = [
  {
    id: "1",
    name: "Documentos",
    fileCount: 12,
    totalSize: 15728640, // 15MB
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    name: "Imágenes",
    fileCount: 24,
    totalSize: 31457280, // 30MB
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "3",
    name: "Videos",
    fileCount: 8,
    totalSize: 104857600, // 100MB
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "4",
    name: "Presentaciones",
    fileCount: 6,
    totalSize: 20971520, // 20MB
    createdAt: new Date("2024-02-10"),
  },
];

export const Route = createFileRoute(
  "/_authenticated/seo/content/file-manager/files/"
)({
  component: RouteComponent,
  validateSearch: (search) => fileManagerSearchSchema.parse(search),
});

function RouteComponent() {
  const { t } = useTranslation();
  const { searchQuery, handleSearchChange } = useDirectoryManager();

  return (
    <>
      <FilesManagerHeader
        searchQuery={searchQuery}
        handleSearchChange={handleSearchChange}
        title={t("seo:filesManager.header.title")}
        description={t("seo:filesManager.header.description")}
      />
      <Section>
        {mockFolders.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-6">
            {mockFolders.map((folder, index) => (
              <DirectoryCard key={index} folder={folder} />
            ))}
          </div>
        ) : (
          <div className="min-h-[60dvh] grid place-items-center">
            <FileManagerEmptyState
              title={t("seo:filesManager.emptyStates.directories.title")}
              description={t(
                "seo:filesManager.emptyStates.directories.description"
              )}
            />
          </div>
        )}
      </Section>
    </>
  );
}
