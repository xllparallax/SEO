import { useNavigate } from "@tanstack/react-router";
import { GoBackButton } from "../../../components/ui/button-go-back";
import ContentTypesPanel from "./content-types-panel";
import GeneratedPreview from "./view-generated";
import { SelectProducts } from "./selected-products";
import React, { useState } from "react";
import { GenerateIaButton } from "../../../components/ui/generate-ia-button";
import { useGenerateCollection } from "../hooks/use-generate-collection";
import { BannersCollectionForm } from "./banners-form";
import { GenerateCollectionForm } from "./generate-form";
import { BrainCircuit, Eye, Wand2 } from "lucide-react";
import { CollectionSchema, slugify } from "../validations";
import { CollectionProps, GeneratedCollection } from "../types";

export function Generator() {
  const navigate = useNavigate();
  const { metaMutation, snippetMutation } = useGenerateCollection();

  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("Todas");

  const [selectedContentTypes, setSelectedContentTypes] = useState<string[]>([
    "meta",
    "content",
    "snippet",
  ]);

  const [collection, setCollection] = useState<CollectionProps>({
    name: "",
    searchQuery: "",
    keywords: [""],
    metaKeywords: [""],
    referenceText: "",
    url: "",
    bannerDesktop: null,
    bannerMobile: null,
    selectedProducts: [],
    links: [],
    hyperLinks: [],
    category1: "",
    category2: "",
    category3: "",
  });

  const [generatedCollection, setGeneratedCollection] =
    useState<GeneratedCollection>({
      snippetTitle: "",
      snippetDescription: "",
      voiceSearch: "",
      metaTitle: "",
      metaDescription: "",
    });

  const handleOnChangeGeneratedCollection = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setGeneratedCollection((prevCollection) => ({
      ...prevCollection,
      [name]: value,
    }));
  };

  const handleContentTypeToggle = (contentType: string) => {
    setSelectedContentTypes((prev) =>
      prev.includes(contentType)
        ? prev.filter((c) => c !== contentType)
        : [...prev, contentType]
    );
  };

  const handleAddContentKeyword = (keyword: string) => {
    setCollection((prev) => ({
      ...prev,
      keywords: [...prev.keywords, keyword],
    }));
  };

  const handleAddMetaKeyword = (keyword: string) => {
    setCollection((prev) => ({
      ...prev,
      metaKeywords: [...prev.metaKeywords, keyword],
    }));
  };

  const handleRemoveContentKeyword = (keyword: string) => {
    setCollection((prev) => ({
      ...prev,
      keywords: prev.keywords.filter((k) => k !== keyword),
    }));
  };

  const handleRemoveMetaKeyword = (keyword: string) => {
    setCollection((prev) => ({
      ...prev,
      metaKeywords: prev.metaKeywords.filter((k) => k !== keyword),
    }));
  };

  const handleGenerate = async () => {
    const validationResult = CollectionSchema.safeParse(collection);

    if (!validationResult.success) {
      // const { fieldErrors } = validationResult.error.flatten();

      // const errorMessages = Object.entries(fieldErrors)
      //   .map(([field, messages]) => messages[0])
      //   .filter(Boolean);
      // errorMessages.forEach((message) => {
      //   AlertNotification(message);
      // });

      return;
    }

    try {
      if (selectedContentTypes.includes("meta")) {
        const metaResponse = await metaMutation.mutateAsync(collection);
        setGeneratedCollection((prev) => ({
          ...prev,
          metaTitle: metaResponse.metaTitle,
          metaDescription: metaResponse.metaDescription,
        }));
      }

      if (selectedContentTypes.includes("snippet")) {
        const snippetResponse = await snippetMutation.mutateAsync(collection);
        setGeneratedCollection((prev) => ({
          ...prev,
          snippetTitle: snippetResponse.snippetTitle,
          snippetDescription: snippetResponse.snippetDescription,
        }));
      }
    } catch (error) {
      console.error("Error al generar contenido:", error);
    }
  };

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "name") {
      const newUrl = slugify(value);
      setCollection((prev) => ({
        ...prev,
        name: value,
        url: newUrl,
      }));
    } else {
      setCollection((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const goBack = () => {
    navigate({ to: "/collections" });
  };

  return (
    <div className="w-full flex flex-col">
      <div className="flex items-center justify-start bg-white gap-2 px-6 h-14">
        <GoBackButton
          onClick={() => {
            goBack();
          }}
        />
        <p className="text-xs font-semibold text-gray-700">Colecciones</p>
      </div>

      <div className="relative overflow-hidden h-44 bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <p className="text-3xl font-bold text-white">Crear colecciones</p>
        <span className="text-sm text-white font-semibold tracking-wide">
          Transforma cada colección en una experiencia única: fusiona
          creatividad y estrategia SEO para cautivar a tus clientes.
        </span>
        <BrainCircuit
          className="absolute -right-7 text-indigo-500"
          size={170}
        />
      </div>

      <div className="w-full flex flex-col-reverse md:flex-row justify-center gap-6 pt-4 px-6 pb-6">
        <div className="flex-1 md:flex-2 lg:flex-3">
          <div className="flex flex-col bg-white rounded-xl border border-gray-200 p-6 gap-10">
            <GenerateCollectionForm
              collection={collection}
              setCollection={setCollection}
              handleOnChange={handleOnChange}
              handleAddContentKeyword={handleAddContentKeyword}
              handleRemoveContentKeyword={handleRemoveContentKeyword}
              handleAddMetaKeyword={handleAddMetaKeyword}
              handleRemoveMetaKeyword={handleRemoveMetaKeyword}
            />

            <hr className="border-gray-200"></hr>

            <BannersCollectionForm setCollection={setCollection} />

            <hr className="border-gray-200"></hr>

            <SelectProducts
              collection={collection}
              setCollection={setCollection}
            />

            <div className="flex justify-end gap-3 mt-10">
              <button
                onClick={() => {
                  setOpen(true);
                  console.log(collection);
                }}
                className="px-4 py-2 text-sm md:text-xs bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2 font-medium cursor-pointer disabled:opacity-50"
              >
                <Eye size={15} />
                Vista Previa
              </button>
              <GenerateIaButton
                shiny
                shineSpeed={3}
                disabled={
                  !collection.searchQuery ||
                  !selectedContentTypes.length ||
                  metaMutation.isPending ||
                  snippetMutation.isPending
                }
                size={"sm"}
                isLoading={metaMutation.isPending || snippetMutation.isPending}
                icon={<Wand2 size={15} className="text-indigo-500" />}
                onClick={handleGenerate}
                loadingText="Generando Contenido..."
              >
                Generar Contenido
              </GenerateIaButton>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <ContentTypesPanel
            selectedContentTypes={selectedContentTypes}
            handleContentTypeToggle={handleContentTypeToggle}
            metaMutation={metaMutation}
            snippetMutation={snippetMutation}
          />
        </div>

        <GeneratedPreview
          open={open}
          handleCloseDialog={() => setOpen(false)}
          generatedCollection={generatedCollection}
          onChange={handleOnChangeGeneratedCollection}
          metaMutation={metaMutation}
          snippetMutation={snippetMutation}
          filter={filter}
          setFilter={setFilter}
        />
      </div>
    </div>
  );
}
