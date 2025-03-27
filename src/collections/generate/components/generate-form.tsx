import React from "react";
import { Search } from "lucide-react";
import InfoTooltip from "../../../components/ui/tooltip";
import { Textarea } from "../../../components/ui/text-area";
import { KeywordInput } from "../../../components/ui/keyword";
import { InputText, Label } from "../../../components/ui/input";

interface CollectionFormProps {
  collection: {
    name: string;
    searchQuery: string;
    keywords: string[];
    metaKeywords: string[];
    referenceText: string;
    url: string;
  };
  handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  referenceText: string;
  setReferenceText: (value: string) => void;
  handleAddContentKeyword: (keyword: string) => void;
  handleRemoveContentKeyword: (keyword: string) => void;
  handleAddMetaKeyword: (keyword: string) => void;
  handleRemoveMetaKeyword: (keyword: string) => void;
}

export function GenerateCollectionForm({
  collection,
  handleOnChange,
  referenceText,
  setReferenceText,
  handleAddContentKeyword,
  handleRemoveContentKeyword,
  handleAddMetaKeyword,
  handleRemoveMetaKeyword,
}: CollectionFormProps): JSX.Element {
  return (
    <div
      className="flex flex-col gap-10
    "
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-md font-semibold text-gray-700 flex items-center">
          Información de la colección
        </h2>
        <p className="text-xs text-gray-600">
          Rellena los datos a continuación para definir tu colección de forma
          clara y precisa.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <div className="flex items-center gap-2">
            <Label className="text-xs">Nombre *</Label>
            <InfoTooltip message="Asigna un nombre único y descriptivo para tu colección. Te ayudará a identificarla fácilmente." />
          </div>
          <div className="relative flex gap-2">
            <div className="relative flex-1">
              <InputText
                value={collection.name}
                name="name"
                onChange={handleOnChange}
                className="pl-10 border-none bg-gray-100 text-xs"
                placeholder="Nombre de la colección..."
              />
              <Search
                size={17}
                className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <Label className="text-xs">Intención de Búsqueda *</Label>
            <InfoTooltip message="Describe qué buscan tus usuarios para guiar la generación de contenido SEO." />
          </div>
          <div className="relative flex gap-2">
            <div className="relative flex-1">
              <InputText
                value={collection.searchQuery}
                name="searchQuery"
                onChange={handleOnChange}
                className="pl-10 border-none bg-gray-100 text-xs"
                placeholder="Palabras clave para búsqueda..."
              />
              <Search
                size={17}
                className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <Label className="text-xs">Url *</Label>
            <InfoTooltip message="Se genera automáticamente en base a la intención de búsqueda. Mantenla limpia para mejorar la experiencia de usuario y el SEO." />
          </div>
          <div className="relative flex gap-2">
            <div className="relative flex-1">
              <InputText
                value={collection.url}
                name="url"
                onChange={handleOnChange}
                className="pl-10 border-none bg-gray-100 text-xs"
                placeholder="Url de la colección..."
              />
              <Search
                size={17}
                className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <Label className="text-xs">Texto de Referencia</Label>
            <InfoTooltip message="Información adicional para guiar la generación de contenido (opcional)." />
          </div>
          <Textarea
            value={referenceText}
            onChange={(e) => setReferenceText(e.target.value)}
            className="border-none bg-gray-100 text-xs"
            placeholder="Texto de referencia para una generación más precisa..."
          />
        </div>

        <KeywordInput
          onAddKeyword={handleAddContentKeyword}
          onRemoveKeyword={handleRemoveContentKeyword}
          keywords={collection.keywords}
          label="Keywords para Contenido"
        />

        <KeywordInput
          onAddKeyword={handleAddMetaKeyword}
          onRemoveKeyword={handleRemoveMetaKeyword}
          keywords={collection.metaKeywords}
          label="Keywords para Meta Contenido"
        />
      </div>
    </div>
  );
}
