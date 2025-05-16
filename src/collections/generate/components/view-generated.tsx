import React from "react";
import { Textarea } from "../../../components/ui/text-area";
import AlertDialog, {
  // ExpandableDescription,
  AlertDialogDescription,
} from "../../../components/ui/alert-dialog";
import { MutationStatus } from "../types";
import { InputText, Label } from "../../../components/ui/input";
import { Skeleton } from "../../../components/ui/skeleton";

interface ListItem {
  type: "ul" | "ol";
  items: string[];
}

interface KeyInsight {
  subtitle: string;
  paragraph: string;
  list?: ListItem;
}

interface FAQ {
  question: string;
  answer: string;
}

interface SnippetDescription {
  introduction?: string;
  keyInsights?: KeyInsight[];
  faqs?: FAQ[];
  conclusion?: string;
}

interface GeneratedCollection {
  snippetTitle: string;
  snippetDescription?: SnippetDescription;
  voiceSearch: string;
  metaTitle: string;
  metaDescription: string;
}

interface GeneratedPreviewProps {
  open: boolean;
  handleCloseDialog: () => void;
  generatedCollection: GeneratedCollection;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  metaMutation: MutationStatus;
  snippetMutation: MutationStatus;
  filter: string;
  setFilter: (filter: string) => void;
}

const GeneratedPreview: React.FC<GeneratedPreviewProps> = ({
  open,
  handleCloseDialog,
  generatedCollection,
  onChange,
  metaMutation,
  snippetMutation,
  filter,
  setFilter,
}) => {
  const formatSnippetDescription = (
    snippetDesc: SnippetDescription | null | undefined
  ): string => {
    if (!snippetDesc) return "";

    let formattedText = "";

    if (snippetDesc.introduction) {
      formattedText += `INTRODUCCIÓN:\n${snippetDesc.introduction}\n\n`;
    }

    if (snippetDesc.keyInsights && snippetDesc.keyInsights.length > 0) {
      formattedText += "PUNTOS CLAVE:\n";

      snippetDesc.keyInsights.forEach((insight, index) => {
        formattedText += `${index + 1}. ${insight.subtitle}\n`;
        formattedText += `${insight.paragraph}\n`;

        if (
          insight.list &&
          insight.list.items &&
          insight.list.items.length > 0
        ) {
          insight.list.items.forEach((item) => {
            formattedText += `   • ${item}\n`;
          });
        }
        formattedText += "\n";
      });
    }

    if (snippetDesc.faqs && snippetDesc.faqs.length > 0) {
      formattedText += "PREGUNTAS FRECUENTES:\n";

      snippetDesc.faqs.forEach((faq, index) => {
        formattedText += `${index + 1}. ${faq.question}\n`;
        formattedText += `   ${faq.answer}\n\n`;
      });
    }

    if (snippetDesc.conclusion) {
      formattedText += `CONCLUSIÓN:\n${snippetDesc.conclusion}`;
    }

    return formattedText;
  };

  const isVisible = (group: string) => filter === "Todas" || filter === group;

  return (
    <AlertDialog
      open={open}
      onClose={handleCloseDialog}
      className="max-h-[90%] w-[600px] overflow-hidden"
      title={"Resultado de la generación"}
      description={
        <AlertDialogDescription>
          <div className="flex flex-col gap-4 p-1">
            <div className="flex gap-3 items-start justify-start text-xs">
              <button
                onClick={() => setFilter("Todas")}
                className={`px-3 py-1.5 rounded-2xl font-semibold bg-gray-100 cursor-pointer ${
                  filter !== "Todas" && "opacity-50"
                }`}
              >
                Todas
              </button>
              <button
                onClick={() => setFilter("SEO")}
                className={`px-4 py-1.5 rounded-2xl font-semibold bg-indigo-50 text-indigo-600 cursor-pointer ${
                  filter !== "SEO" && "opacity-50"
                }`}
              >
                SEO
              </button>
              <button
                onClick={() => setFilter("Página")}
                className={`px-4 py-1.5 rounded-2xl font-semibold bg-green-50 text-green-600 cursor-pointer ${
                  filter !== "Página" && "opacity-50"
                }`}
              >
                Página
              </button>
              <button
                onClick={() => setFilter("Google")}
                className={`px-4 py-1.5 rounded-2xl font-semibold bg-purple-50 text-purple-600 cursor-pointer ${
                  filter !== "Google" && "opacity-50"
                }`}
              >
                Google
              </button>
            </div>

            <div
              className={`flex flex-col p-1 transition-all duration-300 overflow-hidden ${
                isVisible("Página")
                  ? "opacity-100 max-h-96"
                  : "opacity-0 max-h-0"
              }`}
            >
              <div className="flex items-center justify-between">
                <Label>Contenido Principal</Label>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs text-green-500">
                    {generatedCollection.voiceSearch.length}
                  </span>
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                </div>
              </div>
              <InputText
                value={generatedCollection.voiceSearch}
                name="voiceSearch"
                // onChange={handleOnChange}
                className="pl-4 text-xs border-none bg-gray-100"
                placeholder="Nombre de la colección..."
              />
            </div>

            <div
              className={`flex flex-col p-1 transition-all duration-300 overflow-hidden ${
                isVisible("Google")
                  ? "opacity-100 max-h-96"
                  : "opacity-0 max-h-0"
              }`}
            >
              <div className="flex items-center justify-between">
                <Label>Título Snippet</Label>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs text-purple-500">
                    {generatedCollection.snippetTitle.length}
                  </span>
                  <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                </div>
              </div>
              {snippetMutation.isPending ? (
                <Skeleton h={"2rem"} />
              ) : (
                <InputText
                  value={generatedCollection.snippetTitle}
                  name="snippetTitle"
                  onChange={onChange}
                  className="pl-4 text-xs border-none bg-gray-100"
                  placeholder="Nombre de la colección..."
                />
              )}
            </div>

            <div
              className={`flex flex-col p-1 transition-all duration-300 overflow-hidden ${
                isVisible("Google")
                  ? "opacity-100 max-h-96"
                  : "opacity-0 max-h-0"
              }`}
            >
              <div className="flex items-center justify-between">
                <Label>Snippet</Label>
                <div className="flex items-center justify-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                </div>
              </div>
              {snippetMutation.isPending ? (
                <Skeleton h={"10rem"} />
              ) : (
                <Textarea
                  value={formatSnippetDescription(
                    generatedCollection.snippetDescription
                  )}
                  name="snippetDescription"
                  // onChange={onChange}
                  className="border-none bg-gray-100 text-xs h-56"
                  placeholder="Texto de referencia para una generación más precisa (opcional)..."
                />
              )}
            </div>

            <div
              className={`flex flex-col p-1 transition-all duration-300 overflow-hidden ${
                isVisible("SEO") ? "opacity-100 max-h-96" : "opacity-0 max-h-0"
              }`}
            >
              <div className="flex items-center justify-between">
                <Label>Meta Título</Label>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs font-semibold text-indigo-500">
                    {generatedCollection.metaTitle.length}
                  </span>
                  <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
                </div>
              </div>
              {metaMutation.isPending ? (
                <Skeleton h={"2rem"} />
              ) : (
                <InputText
                  value={generatedCollection.metaTitle}
                  name="metaTitle"
                  onChange={onChange}
                  className="pl-4 text-xs border-none bg-gray-100"
                  placeholder="Nombre de la colección..."
                />
              )}
            </div>

            <div
              className={`flex flex-col p-1 transition-all duration-300 overflow-hidden ${
                isVisible("SEO") ? "opacity-100 max-h-96" : "opacity-0 max-h-0"
              }`}
            >
              <div className="flex items-center justify-between">
                <Label>Meta Descripción</Label>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs font-semibold text-indigo-500">
                    {generatedCollection.metaDescription.length}
                  </span>
                  <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
                </div>
              </div>
              {metaMutation.isPending ? (
                <Skeleton h={"2rem"} />
              ) : (
                <Textarea
                  value={generatedCollection.metaDescription}
                  name="metaDescription"
                  onChange={onChange}
                  className="pl-4 text-xs border-none bg-gray-100"
                  placeholder="Nombre de la colección..."
                />
              )}
            </div>
          </div>
        </AlertDialogDescription>
      }
    />
  );
};

export default GeneratedPreview;
