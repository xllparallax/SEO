import { ChartNoAxesColumnIncreasing, Eye, Trash } from "lucide-react";
import { Button } from "../../../../../../components/ui/button";
import { formatDate } from "../../schedule/-components/schedule-contents-table";
import { useState } from "react";
import { Modal } from "../../../../../../components/ui/modal";

export function ViewContent({ content }: { content: any }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button
        className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all border-none"
        onClick={() => setOpen(true)}
        variant="outline"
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
  return (
    <div className="h-auto w-full p-2 bg-white">
      <div className="flex flex-col h-full w-full bg-white rounded-lg p-4">
        <div className="w-full h-full flex flex-col gap-7">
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
        </div>
      </div>
    </div>
  );
}

export type Content = {
  id: string;
  siteId: string;
  type: string;
  status: string;
  title: string;
  language: string;
  structureKey: string;
  createdAt: string;
  content: any;
  category: string;
  updatedAt: string;
  authorId: string;
};

export function ContentGrid({ contents }: { contents: Content[] }) {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {contents?.map((content) => {
        return <ContentCard {...content} key={content.id} />;
      })}
    </div>
  );
}
