import { createFileRoute } from "@tanstack/react-router";
import { Section } from "../../../../../../components/ui/section";
import { useTranslation } from "react-i18next";
import FilesManagerHeader from "./-components/FilesManagerHeader";
import FileManagerEmptyState from "./-components/FileManagerEmptyState";
import useDirectoryManager from "./-hooks/useDirectoryManager";
import { z } from "zod";

const fileManagerSearchSchema = z.object({
  // `search` es un string, es opcional, y si no viene, su valor por defecto es ''
  search: z.string().optional(),
});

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
      />
      <Section>
        <div className="min-h-[60dvh] grid place-items-center">
          <FileManagerEmptyState
            title={t("seo:filesManager.emptyStates.directories.title")}
            description={t(
              "seo:filesManager.emptyStates.directories.description"
            )}
          />
        </div>
      </Section>
    </>
    // <Section>
    //   <Banner
    //     title={t("seo:gallery.banner.title")}
    //     description={t("seo:gallery.banner.description")}
    //     bgBlur="blue"
    //   />
    // </Section>
  );
}
