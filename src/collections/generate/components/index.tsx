import { useNavigate } from "@tanstack/react-router";
import { GoBackButton } from "../../../components/ui/button-go-back";
import ContentTypesPanel from "./content-types-panel";
import GeneratedPreview from "./view-generated";
import { SelectProducts } from "./selected-products";
import React, { useState } from "react";
import { GenerateIaButton } from "../../../components/ui/generate-ia-button";
import { AlertNotification } from "../../../components/alerts";
import { useGenerateCollection } from "../hooks/use-generate-collection";
import { BannersCollectionForm } from "./banners-form";
import { GenerateCollectionForm } from "./generate-form";
import { BrainCircuit, Eye, Wand2 } from "lucide-react";
import { CollectionSchema, slugify } from "../validations";
import { CollectionProps, GeneratedCollection } from "../types";

export function Generator() {
  const navigate = useNavigate();
  const { metaMutation, snippetMutation } = useGenerateCollection();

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

  const [referenceText, setReferenceText] = useState("");
  const [configOpen, setConfigOpen] = useState(false);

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
      const { fieldErrors } = validationResult.error.flatten();

      const errorMessages = Object.entries(fieldErrors)
        .map(([field, messages]) => messages[0])
        .filter(Boolean);

      errorMessages.forEach((message) => {
        AlertNotification(message);
      });

      return;
    }

    try {
      if (selectedContentTypes.includes("meta")) {
        metaMutation.mutate(collection);
      }

      if (selectedContentTypes.includes("snippet")) {
        snippetMutation.mutate(collection);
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
    navigate({ to: "/seo/collections" });
  };

  const [open, setOpen] = useState(false);

  const handleOpenDialog = () => setOpen(true);
  const handleCloseDialog = () => setOpen(false);

  const [filter, setFilter] = useState("Todas");

  const isVisible = (group: string) => {
    return filter === "Todas" || filter === group;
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
              handleOnChange={handleOnChange}
              referenceText={referenceText}
              setReferenceText={setReferenceText}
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
                onClick={() => setOpen(true)}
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

        {/* <Transition appear show={showProductSearch} as={Fragment}>
          <Dialog
            as="div"
            className="relative z-50"
            onClose={() => setShowProductSearch(false)}
          >
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed inset-0 bg-black bg-opacity-25" />
            </Transition.Child>

            <div className="fixed inset-0 overflow-y-auto">
              <div className="flex min-h-full items-center justify-center p-4">
                <Transition.Child
                  as={Fragment}
                  enter="ease-out duration-300"
                  enterFrom="opacity-0 scale-95"
                  enterTo="opacity-100 scale-100"
                  leave="ease-in duration-200"
                  leaveFrom="opacity-100 scale-100"
                  leaveTo="opacity-0 scale-95"
                >
                  <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all">
                    <div className="flex items-center justify-between mb-6">
                      <Dialog.Title className="text-xl font-semibold text-gray-900">
                        Agregar Productos
                      </Dialog.Title>
                      <button
                        onClick={() => setShowProductSearch(false)}
                        className="text-gray-400 hover:text-gray-500"
                      >
                        <X className="w-6 h-6" />
                      </button>
                    </div>

                    <div className="mb-6">
                      <div className="flex gap-4 mb-4">
                        <div className="flex-1">
                          <div className="relative">
                            <input
                              type="text"
                              value={productSearchTerm}
                              onChange={(e) =>
                                setProductSearchTerm(e.target.value)
                              }
                              placeholder="Buscar productos..."
                              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                            />
                            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          </div>
                        </div>
                        <button className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg flex items-center gap-2 hover:bg-gray-200">
                          <Filter className="w-5 h-5" />
                          Filtros
                          <ChevronDown className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 max-h-[400px] overflow-y-auto">
                      {filteredProducts.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => handleSelectProduct(product)}
                          className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 cursor-pointer"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900">
                              {product.name}
                            </h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-sm text-gray-500">
                                SKU: {product.sku}
                              </span>
                              <span className="text-sm text-gray-500">•</span>
                              <span className="text-sm text-gray-500">
                                Stock: {product.stock}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-gray-900">
                              ${product.price}
                            </div>
                            <div className="text-sm text-gray-500">
                              {product.stock} disponibles
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Dialog.Panel>
                </Transition.Child>
              </div>
            </div>
          </Dialog>
        </Transition> */}

        {/* Modals */}
        {/* <PreviewModal
            isOpen={previewOpen}
            onClose={() => setPreviewOpen(false)}
            isGenerating={isGenerating}
          /> */}
        {/* 
        {configOpen && (
          <PromptConfiguration onClose={() => setConfigOpen(false)} />
        )} */}
        <GeneratedPreview
          open={open}
          collection={collection}
          handleCloseDialog={() => setOpen(false)}
          generatedCollection={generatedCollection}
          metaMutation={metaMutation}
          snippetMutation={snippetMutation}
          filter={filter}
          setFilter={setFilter}
        />
      </div>
    </div>
  );
}

{
  /* {activeTab === "prompts" && (
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-1/3 space-y-4">
                    {prompts.map((prompt) => (
                      <button
                        key={prompt.id}
                        onClick={() => setSelectedPromptId(prompt.id)}
                        className={`w-full p-4 rounded-lg border text-left transition-colors ${
                          selectedPromptId === prompt.id
                            ? "bg-indigo-50 border-indigo-200"
                            : "border-gray-200 hover:bg-gray-50"
                        }`}
                      >
                        <h3 className="font-medium text-gray-900">
                          {prompt.name}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {prompt.description}
                        </p>
                      </button>
                    ))}
                  </div>

                  {selectedPrompt && (
                    <div className="flex-1 space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nombre del Prompt
                        </label>
                        <input
                          type="text"
                          value={selectedPrompt.name}
                          onChange={(e) =>
                            handlePromptChange(
                              selectedPrompt.id,
                              "name",
                              e.target.value
                            )
                          }
                          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Descripción
                        </label>
                        <input
                          type="text"
                          value={selectedPrompt.description}
                          onChange={(e) =>
                            handlePromptChange(
                              selectedPrompt.id,
                              "description",
                              e.target.value
                            )
                          }
                          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Template
                        </label>
                        <textarea
                          value={selectedPrompt.template}
                          onChange={(e) =>
                            handlePromptChange(
                              selectedPrompt.id,
                              "template",
                              e.target.value
                            )
                          }
                          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20 min-h-[200px]"
                          placeholder="Escribe el template del prompt aquí..."
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-sm font-medium text-gray-700">
                            Variables
                          </h4>
                          <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="space-y-4">
                          {selectedPrompt.variables.map((variable) => (
                            <div
                              key={variable.id}
                              className="flex items-center gap-4"
                            >
                              <input
                                type="text"
                                value={variable.name}
                                onChange={(e) =>
                                  handleVariableChange(
                                    selectedPrompt.id,
                                    variable.id,
                                    e.target.value
                                  )
                                }
                                className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                              />
                              <input
                                type={variable.type}
                                value={variable.defaultValue}
                                onChange={(e) =>
                                  handleVariableChange(
                                    selectedPrompt.id,
                                    variable.id,
                                    variable.type === "number"
                                      ? Number(e.target.value)
                                      : e.target.value
                                  )
                                }
                                className="w-32 px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                              />
                              <button className="text-red-500 hover:text-red-600">
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )} */
}

{
  /* {activeTab === "llm" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Modelo
                  </label>
                  <select
                    value={llmConfig.model}
                    onChange={(e) =>
                      setLLMConfig({ ...llmConfig, model: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="gpt-4">GPT-4</option>
                    <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Temperatura
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={llmConfig.temperature}
                      onChange={(e) =>
                        setLLMConfig({
                          ...llmConfig,
                          temperature: Number(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                    <div className="text-sm text-gray-600 mt-1">
                      {llmConfig.temperature}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Máximo de Tokens
                    </label>
                    <input
                      type="number"
                      value={llmConfig.maxTokens}
                      onChange={(e) =>
                        setLLMConfig({
                          ...llmConfig,
                          maxTokens: Number(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Top P
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={llmConfig.topP}
                      onChange={(e) =>
                        setLLMConfig({
                          ...llmConfig,
                          topP: Number(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                    <div className="text-sm text-gray-600 mt-1">
                      {llmConfig.topP}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Penalización por Frecuencia
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="2"
                      step="0.1"
                      value={llmConfig.frequencyPenalty}
                      onChange={(e) =>
                        setLLMConfig({
                          ...llmConfig,
                          frequencyPenalty: Number(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                    <div className="text-sm text-gray-600 mt-1">
                      {llmConfig.frequencyPenalty}
                    </div>
                  </div>
                </div>
              </div>
            )} */
}
