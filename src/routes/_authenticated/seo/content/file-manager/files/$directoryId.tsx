import { createFileRoute } from "@tanstack/react-router";
import FilesManagerHeader from "./-components/FilesManagerHeader";
import { Section } from "../../../../../../components/ui/section";
import FileManagerEmptyState from "./-components/FileManagerEmptyState";
import { z } from "zod";
import useDirectoryFiles from "./-hooks/useDirectoryFiles";
import { useTranslation } from "react-i18next";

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

  return (
    <>
      <FilesManagerHeader
        searchQuery={searchQuery}
        handleSearchChange={handleSearchChange}
        title="Imágenes"
        description="Archivos de imágenes"
      />
      <Section>
        <div className="min-h-[60dvh] grid place-items-center">
          <FileManagerEmptyState
            title={t("seo:filesManager.emptyStates.directoryFiles.title")}
            description={t(
              "seo:filesManager.emptyStates.directoryFiles.description"
            )}
          />
        </div>
      </Section>
    </>
  );
}
