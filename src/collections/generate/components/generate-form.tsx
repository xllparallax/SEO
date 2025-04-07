/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { Hash, Plus, Search, X } from "lucide-react";
import InfoTooltip from "../../../components/ui/tooltip";
// import { Skeleton } from "../../../components/ui/skeleton";
import { Textarea } from "../../../components/ui/text-area";
import { KeywordInput } from "../../../components/ui/keyword";
// import { Select, Option } from "../../../components/ui/select";
import { InputText, Label } from "../../../components/ui/input";
// import { useGetCategories } from "../hooks/use-get-categories";
import { CollectionProps } from "../types";
import { Button } from "../../../components/ui/button";
import { Hyperlink } from "../../../components/ui/hyperlinks";
// import { Button } from "../../../components/ui/button";

// interface Category {
//   id: string;
//   name: string;
//   subcategories?: Category[];
// }

interface CollectionFormProps {
  collection: CollectionProps;
  setCollection: React.Dispatch<React.SetStateAction<CollectionProps>>;
  handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleAddContentKeyword: (keyword: string) => void;
  handleRemoveContentKeyword: (keyword: string) => void;
  handleAddMetaKeyword: (keyword: string) => void;
  handleRemoveMetaKeyword: (keyword: string) => void;
}

export function GenerateCollectionForm({
  collection,
  setCollection,
  handleOnChange,
  handleAddContentKeyword,
  handleRemoveContentKeyword,
  handleAddMetaKeyword,
  handleRemoveMetaKeyword,
}: CollectionFormProps): JSX.Element {
  // const { data: categories, isLoading: isLoadingCategories } =
  //   useGetCategories();

  // const [selectedCategory1, setSelectedCategory1] = useState<string>("");
  // const [selectedCategory2, setSelectedCategory2] = useState<string>("");
  // const [selectedCategory3, setSelectedCategory3] = useState<string>("");

  // const topLevelOptions: Option[] =
  //   categories?.map((cat: Category) => ({
  //     value: cat.id,
  //     label: cat.name,
  //   })) ?? [];

  // let level2Options: Option[] = [];
  // if (selectedCategory1 && categories) {
  //   const selectedCat1 = categories.find(
  //     (cat: Category) => cat.id === selectedCategory1
  //   );
  //   if (selectedCat1?.subcategories) {
  //     level2Options = selectedCat1.subcategories.map((sub: Category) => ({
  //       value: sub.id,
  //       label: sub.name,
  //     }));
  //   }
  // }

  // let level3Options: Option[] = [];
  // if (selectedCategory2 && categories) {
  //   const selectedCat1 = categories.find(
  //     (cat: Category) => cat.id === selectedCategory1
  //   );
  //   if (selectedCat1?.subcategories) {
  //     const selectedCat2 = selectedCat1.subcategories.find(
  //       (sub: Category) => sub.id === selectedCategory2
  //     );
  //     if (selectedCat2?.subcategories) {
  //       level3Options = selectedCat2.subcategories.map((sub: Category) => ({
  //         value: sub.id,
  //         label: sub.name,
  //       }));
  //     }
  //   }
  // }

  // const updateCategories = (cat1: string, cat2: string, cat3: string) => {
  //   setSelectedCategory1(cat1);
  //   setSelectedCategory2(cat2);
  //   setSelectedCategory3(cat3);
  //   setCollection((prev: CollectionProps) => ({
  //     ...prev,
  //     category1: cat1,
  //     category2: cat2,
  //     category3: cat3,
  //   }));
  // };

  return (
    <div className="flex flex-col gap-10">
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
        <div className="w-full">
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

        <div className="w-full">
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

        <div className="w-full">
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

        <div className="w-full">
          <div className="flex items-center gap-2">
            <Label className="text-xs">Texto de Referencia</Label>
            <InfoTooltip message="Información adicional para guiar la generación de contenido (opcional)." />
          </div>
          <Textarea
            value={collection.referenceText}
            name="referenceText"
            // onChange={handleOnChange}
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
        <div className="w-full">
          <div className="flex items-center gap-2">
            <Label className="text-xs">Links</Label>
            <InfoTooltip message="Agrega uno o más enlaces relacionados con la colección. Estos pueden ser hipervínculos a productos, páginas de referencia o cualquier recurso adicional que complemente la información de la colección (opcional)." />
          </div>
          <Hyperlink collection={collection} setCollection={setCollection} />
        </div>

        <div className="w-full">
          <div className="flex items-center gap-2">
            <Label className="text-xs">Árbol de Categorías *</Label>
            <InfoTooltip message="Seleccione la categoría principal y, si corresponde, la subcategoría y sub-subcategoría para clasificar su colección de manera precisa." />
          </div>
          {/* <div className="flex flex-col items-start justify-start md:flex-row md:items-center md:justify-start gap-4">
            {isLoadingCategories ? (
              <Skeleton w="24" h="8" />
            ) : (
              <>
                <div className="relative flex items-center gap-2">
                  <Select
                    options={topLevelOptions}
                    value={selectedCategory1}
                    onChange={(value: string) => {
                      updateCategories(value, "", "");
                    }}
                    placeholder="Seleccione la categoría"
                    className="w-44 p-1.5 bg-gray-100"
                  />
                  {selectedCategory1 && (
                    <Button
                      onClick={() => updateCategories("", "", "")}
                      className="absolute right-8 rounded-full top-1/2 -translate-y-1/2 p-1 bg-transparent hover:bg-gray-200"
                    >
                      <X size={16} className="text-gray-400" />
                    </Button>
                  )}
                </div>
                {level2Options.length > 0 && (
                  <div className="relative flex items-center gap-2">
                    <Select
                      options={level2Options}
                      value={selectedCategory2}
                      onChange={(value: string) => {
                        updateCategories(selectedCategory1, value, "");
                      }}
                      placeholder="Seleccione la subcategoría"
                      className="w-44 p-1.5 bg-gray-100"
                    />
                    {selectedCategory2 && (
                      <Button
                        onClick={() =>
                          updateCategories(selectedCategory1, "", "")
                        }
                        className="absolute right-8 rounded-full top-1/2 -translate-y-1/2 p-1 bg-transparent hover:bg-gray-200"
                      >
                        <X size={16} className="text-gray-400" />
                      </Button>
                    )}
                  </div>
                )}
                {level3Options.length > 0 && (
                  <div className="relative flex items-center gap-2">
                    <Select
                      options={level3Options}
                      value={selectedCategory3}
                      onChange={(value: string) => {
                        updateCategories(
                          selectedCategory1,
                          selectedCategory2,
                          value
                        );
                      }}
                      placeholder="Seleccione la sub-subcategoría"
                      className="w-44 p-1.5 bg-gray-100"
                    />
                    {selectedCategory3 && (
                      <Button
                        onClick={() =>
                          updateCategories(
                            selectedCategory1,
                            selectedCategory2,
                            ""
                          )
                        }
                        className="absolute right-8 rounded-full top-1/2 -translate-y-1/2 p-1 bg-transparent hover:bg-gray-200"
                      >
                        <X size={16} className="text-gray-400" />
                      </Button>
                    )}
                  </div>
                )}
              </>
            )}
          </div> */}
        </div>
      </div>
    </div>
  );
}
