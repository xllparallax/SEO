import { Banner } from "../../../../../../components/ui/banner";
import { Section } from "../../../../../../components/ui/section";
import { useTranslation } from "react-i18next";
import { createFileRoute } from "@tanstack/react-router";
import { GenerationStepper } from "./-components/generation-stepper";
import { GenerationSidebar } from "./-components/generation-sidebar";
import { GenerationContent } from "./-components/generation-content";
import { GenerationProvider } from "./-context/generation-provaider";

export const Route = createFileRoute(
  "/_authenticated/seo/content/generate/collections/"
)({
  component: RouteComponent,
});

function RouteComponent() {
  const { t } = useTranslation();

  return (
    <GenerationProvider>
      <Section>
        <Banner
          title={t("seo:generate.collections.banner.title")}
          description={t("seo:generate.collections.banner.description")}
          bgBlur="blue"
        />
        <div className="h-full w-full">
          <div className="flex items-start justify-start gap-8 w-full">
            <div className="w-1/5">
              <GenerationSidebar />
            </div>
            <div className="flex flex-col gap-12 w-4/5">
              <GenerationStepper />
              <GenerationContent />
            </div>
            {/* <div className="w-1/5 bg-white h-72"></div> */}
          </div>
        </div>
      </Section>
    </GenerationProvider>
  );
}
