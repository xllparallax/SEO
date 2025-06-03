/* eslint-disable @typescript-eslint/no-explicit-any */
import { Modal } from "../../../../../../components/ui/modal";
import { Button } from "../../../../../../components/ui/button";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Trash,
  Eye,
  ImageOff,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

export function ViewContent({ content }: { content: any }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button
        className="p-2.5 text-purple-500 dark:text-purple-300 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-full transition-all border-none"
        onClick={() => setOpen(true)}
        icon={<Eye size={16} />}
      />
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        className="w-full h-[70%] max-w-3xl p-6 overflow-y-scroll"
      >
        <div>
          <h2 className="text-xl font-semibold mb-2">Resumen</h2>
          <p>{content?.description}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Dificultad: {content?.difficulty} | Porciones:{" "}
            {content?.portions?.content} | Tiempo: {content?.time?.content}
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2">Ingredientes</h2>
          <ul className="list-disc pl-5 space-y-1">
            {content?.ingredients?.map((ing: any, i: number) => (
              <li key={i}>
                {ing?.quantity} de {ing?.ingredient}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2">Preparación</h2>
          <ol className="list-decimal pl-5 space-y-2">
            {content?.preparation?.steps?.map((step: any, i: number) => (
              <li key={i}>
                <strong>{step.title}:</strong> {step.description.join(" ")}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2">
            Información Nutricional
          </h2>
          <ul className="text-sm text-muted-foreground">
            <li>
              Calorías: {content?.nutritionalInformation?.calories?.amount}{" "}
              {content?.nutritionalInformation?.calories?.unit}
            </li>
            <li>
              Proteínas: {content?.nutritionalInformation?.proteins?.amount} g
            </li>
            <li>Grasas: {content?.nutritionalInformation?.fats?.amount} g</li>
            <li>
              Carbohidratos:{" "}
              {content?.nutritionalInformation?.carbohydrates?.amount} g
            </li>
          </ul>
        </div>
      </Modal>
    </div>
  );
}

function ContentCard({ ...content }: Content) {
  const { t } = useTranslation(["seo"]);
  console.log(content);

  function formatDate(dateString: string) {
    const date = new Date(dateString);
    const formatted = date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    return formatted.replace(
      /^(\d{2})\s([a-z]+)/,
      (_, day, month) =>
        `${day} ${month.charAt(0).toUpperCase() + month.slice(1)}`
    );
  }

  const bannerImage =
    content?.assets?.find(
      (asset) => asset.sectionId === "banner" && asset.type === "image"
    ) || content?.assets?.[0];

  return (
    <div className="h-auto w-full p-2">
      <div className="flex flex-col h-full w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 overflow-hidden rounded-lg">
        <div className="relative flex items-center justify-center w-full h-36">
          {bannerImage?.url ? (
            <>
              <div className="absolute flex items-center justify-center top-3 right-3">
                <ViewContent content={content?.content} />
              </div>
              <img
                src={bannerImage?.url}
                alt={bannerImage.alt || content.title || "Content image"}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </>
          ) : (
            <div className="flex items-center justify-center w-full h-full bg-gray-100 dark:bg-gray-600">
              <ImageOff
                size={20}
                className="text-gray-500 dark:text-gray-400"
              />
            </div>
          )}
        </div>
        <div className="flex flex-col items-start justify-start gap-5 h-auto w-full p-6">
          <p className="text-sm font-semibold text-neutral-600 dark:text-white line-clamp-2">
            {content?.title}
          </p>
          <div className="flex w-full items-center justify-between">
            <span className="text-xs text-neutral-600 dark:text-white/90">
              {formatDate(content?.createdAt)}
            </span>
            <div className="flex items-center justify-center gap-2">
              <Button
                title={t("seo:contents.deleteAlt")}
                className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <Trash
                  size={14}
                  className="text-red-400 group-hover:text-red-500"
                />
              </Button>
              <Button
                title={t("seo:contents.viewStatisticsAlt")}
                className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <ChartNoAxesColumnIncreasing
                  size={14}
                  className="text-blue-400 group-hover:text-blue-500"
                />
              </Button>
            </div>
          </div>
        </div>
        {/* <div className="w-full h-full flex flex-col gap-7">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <span className="block text-xs text-indigo-600 font-medium px-2 py-0.5 rounded-2xl bg-indigo-50">
                {content.category}
              </span>
              <span className="block text-xs bg-green-300 text-green-50 font-medium px-2 py-0.5 rounded-2xl ">
                {content.type}
              </span>
            </div>
            <span className="flex items-center justify-center text-xs font-medium text-gray-500 gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              {content.status}
            </span>
          </div>
          <div className="flex flex-col w-full gap-4">
            <p className="text-base/tight font-medium text-gray-800 line-clamp-2">
              {content.title}
            </p>
          </div>
          <div className="flex items-center justify-between w-full ">
            <span className="text-xs text-gray-500">
              {formatDate(content.createdAt)}
            </span>
            <div className="flex items-center justify-end transition-all gap-1">
              <ViewContent content={content.content} />
              <Button className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-50">
                <Trash
                  size={14}
                  className="text-gray-400 group-hover:text-red-400"
                />
              </Button>
              <Button className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-50">
                <ChartNoAxesColumnIncreasing
                  size={14}
                  className="text-gray-400 group-hover:text-blue-400"
                />
              </Button>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}

interface Content {
  id: string;
  title: string;
  category: string | null;
  type: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  language: string;
  structureKey: string;
  authorId: string;
  siteId: string;
  assets: Asset[];
  content: ContentData;
}

interface ContentData {
  sections: any[];
}

interface Asset {
  id: string;
  contentId: string;
  sectionId: string;
  type: string;
  url: string;
  alt?: string;
  position: number;
}

export function ContentGrid({ contents }: { contents: Content[] }) {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {contents?.map((content) => {
        return <ContentCard {...content} key={content.id} />;
      })}
    </div>
  );
}
