import { Button } from "../../../../../components/ui/button";
import { Banner } from "../../../../../components/ui/banner";
import { Section } from "../../../../../components/ui/section";
import { useState } from "react";
import { Images, Upload } from "lucide-react";
import { useTranslation } from "react-i18next";
import { createFileRoute } from "@tanstack/react-router";
import { UploadFiles } from "./-components/upload-files";

export const Route = createFileRoute(
  "/_authenticated/seo/content/file-manager/"
)({
  component: RouteComponent,
});

function RouteComponent() {
  const { t } = useTranslation();

  const [view, setView] = useState<"upload" | "library">("upload");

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
            onClick={() => setView("library")}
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
      {view === "upload" && <UploadFiles />}
    </Section>
  );
}
