/* eslint-disable @typescript-eslint/no-explicit-any */
import { Banner } from "../../../../../components/ui/banner";
import { Section } from "../../../../../components/ui/section";
import RecipesImg from "../../../../../../public/imgs/recipes.png";
import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/seo/content/generate/")({
  component: App,
});

function App() {
  const { t } = useTranslation();

  const types = [
    {
      id: 1,
      name: t("seo:generate.types.collections.name"),
      description: t("seo:generate.types.collections.description"),
      platform: "VTEX",
      // img: CollectionsImg,
      colorArrow: "text-purple-400 dark:text-purple-500",
      link: "/seo/content/generate/collections",
    },
    {
      id: 2,
      name: t("seo:generate.types.recipes.name"),
      description: t("seo:generate.types.recipes.description"),
      platform: "VTEX",
      img: RecipesImg,
      colorArrow: "text-green-400 dark:text-green-500",
      link: "/seo/content/generate/recipes",
    },
  ];

  return (
    <Section>
      <Banner
        title={t("seo:generate.banner.title")}
        description={t("seo:generate.banner.description")}
        bgBlur="blue"
        aria-label={t("seo:generate.banner.title")}
      />
      <div className="flex items-center justify-start gap-5 h-auto w-full">
        {types?.map((type: any, index: number) => (
          <Link to={type.link} key={index}>
            <div
              className={`relative flex flex-col w-72 h-92 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 overflow-hidden`}
            >
              <img
                src={type.img}
                alt={type.name}
                className="absolute top-0 right-0 w-full h-full object-cover"
              />
              <div className="flex flex-col justify-between h-full">
                <div className="flex flex-col gap-4">
                  <h2 className="mt-26 text-xl font-bold dark:text-white">
                    {type.name}
                  </h2>
                  <p className="text-sm leading-5 text-gray-500 dark:text-gray-400/95">
                    {type.description}
                  </p>
                </div>
                <div className="flex items-center justify-end ">
                  <ChevronRight className={`${type.colorArrow}`} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
