import React from "react";
import { Textarea } from "../../../components/ui/text-area";
import AlertDialog, {
  AlertDialogTitle,
  ExpandableDescription,
  AlertDialogDescription,
} from "../../../components/ui/alert-dialog";
import { InputText, Label } from "../../../components/ui/input";
import { MutationStatus } from "../types";

interface GeneratedCollection {
  snippetTitle: string;
  snippetDescription: string;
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
  // metaMutation,
  // snippetMutation,
  filter,
  setFilter,
}) => {
  const isVisible = (group: string) => filter === "Todas" || filter === group;

  return (
    <AlertDialog
      open={open}
      onClose={handleCloseDialog}
      className="max-h-[90%] w-[1000px]"
      title={<AlertDialogTitle>Resultado de la generación</AlertDialogTitle>}
      description={
        <AlertDialogDescription>
          <ExpandableDescription
            primary={
              <div className="flex flex-col gap-5 p-1">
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
                  className={`flex flex-col transition-all duration-300 overflow-hidden ${
                    isVisible("Página")
                      ? "opacity-100 max-h-96"
                      : "opacity-0 max-h-0"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Label>Contenido Principal</Label>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xs font-black text-green-500">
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
                  className={`flex flex-col transition-all duration-300 overflow-hidden ${
                    isVisible("Google")
                      ? "opacity-100 max-h-96"
                      : "opacity-0 max-h-0"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Label>Título Snippet</Label>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xs font-black text-purple-500">
                        {generatedCollection.snippetTitle.length}
                      </span>
                      <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                    </div>
                  </div>
                  <InputText
                    value={generatedCollection.snippetTitle}
                    name="snippetTitle"
                    onChange={onChange}
                    className="pl-4 text-xs border-none bg-gray-100"
                    placeholder="Nombre de la colección..."
                  />
                </div>

                <div
                  className={`flex flex-col transition-all duration-300 overflow-hidden ${
                    isVisible("Google")
                      ? "opacity-100 max-h-96"
                      : "opacity-0 max-h-0"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Label>Snippet</Label>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xs font-black text-purple-500">
                        {generatedCollection.snippetDescription.length}
                      </span>
                      <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                    </div>
                  </div>
                  <Textarea
                    value={generatedCollection.snippetDescription}
                    name="snippetDescription"
                    // onChange={onChange}
                    className="border-none bg-gray-100 text-xs h-56"
                    placeholder="Texto de referencia para una generación más precisa (opcional)..."
                  />
                </div>

                <div
                  className={`flex flex-col transition-all duration-300 overflow-hidden ${
                    isVisible("SEO")
                      ? "opacity-100 max-h-96"
                      : "opacity-0 max-h-0"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Label>Meta Título</Label>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xs font-black text-indigo-500">
                        {generatedCollection.metaTitle.length}
                      </span>
                      <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
                    </div>
                  </div>
                  <InputText
                    value={generatedCollection.metaTitle}
                    name="metaTitle"
                    onChange={onChange}
                    className="pl-4 text-xs border-none bg-gray-100"
                    placeholder="Nombre de la colección..."
                  />
                </div>

                <div
                  className={`flex flex-col transition-all duration-300 overflow-hidden ${
                    isVisible("SEO")
                      ? "opacity-100 max-h-96"
                      : "opacity-0 max-h-0"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Label>Meta Descripción</Label>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xs font-black text-indigo-500">
                        {generatedCollection.metaDescription.length}
                      </span>
                      <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
                    </div>
                  </div>
                  <InputText
                    value={generatedCollection.metaDescription}
                    name="metaDescription"
                    onChange={onChange}
                    className="pl-4 text-xs border-none bg-gray-100"
                    placeholder="Nombre de la colección..."
                  />
                </div>
              </div>
            }
            secondary={<div></div>}
          />
        </AlertDialogDescription>
      }
    />
  );
};

export default GeneratedPreview;
