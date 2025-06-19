// generate/-components/content-generator.tsx
import { useState, useEffect, useRef } from "react";
import { Loader2, AlertCircle, Check } from "lucide-react";
import {
  getSiteDetails,
  // publishContent ya no se llama directamente aquí
  // PublishContentPayload ya no se importa aquí
  saveContentDraft,
  updateContentDraft,
} from "../-api";
import { ContentAsset, SiteIntegration, SiteProfile } from "../-types";
import KeywordAndIntentInput from "./keyword-and-intent";
// import { ContentStructureSelector } from "./content-structure-selector";
import { AIGeneratedContentDisplay } from "./ia-generated-content-display";
import { AssetManager } from "./assets-manager";
import { ContentSchedulerAndPublisher } from "./content-scheduler-and-publish";
import { ContentStepper } from "./content-stepper";
// import { useMutation, useQueryClient } from "@tanstack/react-query"; // Ya no necesario, la mutación se movió
// import { Button } from "../../../../../../components/ui/button"; // Ya no necesario, el botón se movió

export interface ContentData {
  id?: string;
  title?: string;
  type?: string;
  status?: "draft" | "published" | "scheduled";
  language?: string;
  structureKey?: string;
  content?: Record<string, any>;
  category?: string;
  siteId?: string;
  authorId?: string;

  tempKeyword?: string;
  aiIntentData?: {
    intent: string;
  };
  selectedStructure?: {
    key: string;
    definition: Record<string, any>;
  };
  generatedContentDraft?: {
    title: string;
    content: Record<string, any>;
    metaDescription?: string;
  };
  uploadedAssets?: ContentAsset[];
  schedule?: {
    scheduledFor: string;
    isRecurring: boolean;
    cronExpression?: string;
  };
  finalMetaTitle?: string;
  finalMetaDescription?: string;
  finalUrlSlug?: string;
}

const definition = {
  sections: [
    {
      id: "title",
      type: "heading",
      level: 1,
      content: "Main Heading",
    },
    {
      id: "introduction_paragraph",
      type: "paragraph",
      content: "Introduction paragraph.",
    },
    {
      id: "main_text_block_1",
      type: "paragraph",
      content: "Content for the first main block.",
    },
    {
      id: "key_takeaways",
      type: "paragraph",
      content: "CTA: Contact us!",
    },
  ],
};

export const LOCAL_STORAGE_KEY = "contentGeneratorData";

export const ContentGeneratorPage = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [contentData, setContentData] = useState<ContentData>(() => {
    try {
      const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedData) {
        console.log({ savedData: JSON.parse(savedData) });
        return JSON.parse(savedData);
      }
    } catch (error) {
      console.error("Failed to load state from localStorage:", error);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
    return {
      type: "blog_post",
      status: "draft",
      language: "en",
      authorId: "auth_user_123",
      uploadedAssets: [],
    };
  });
  const [currentSiteProfile, setCurrentSiteProfile] =
    useState<SiteProfile | null>(null);
  const [_, setCurrentSiteIntegration] = useState<SiteIntegration | null>(null);
  const [isLoadingApp, setIsLoadingApp] = useState(true);
  const [appError, setAppError] = useState<string | null>(null);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [draftSaveError, setDraftSaveError] = useState<string | null>(null);
  const debounceTimeoutRef = useRef<any>(null);

  // publishMutation ya no se define aquí, se ha movido a ContentSchedulerAndPublisher

  useEffect(() => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }
    debounceTimeoutRef.current = setTimeout(() => {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(contentData));
        console.log("Estado guardado en localStorage.");
      } catch (error) {
        console.error("Failed to save state to localStorage:", error);
      }
    }, 500);
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, [contentData]);

  // Efecto para sincronizar el contenido cuando se navega entre pasos
  useEffect(() => {
    // Si hay contenido generado en el estado, asegurar que esté disponible
    if (contentData.generatedContentDraft && activeStep >= 1) {
      console.log(
        "Contenido generado disponible:",
        contentData.generatedContentDraft
      );
    }
  }, [activeStep, contentData.generatedContentDraft]);

  useEffect(() => {
    const fetchActiveSiteDetails = async () => {
      setIsLoadingApp(true);
      setAppError(null);
      try {
        const data = await getSiteDetails();

        if (!data.siteProfile || !data.siteIntegration) {
          throw new Error("No se encontraron detalles del sitio activo.");
        }

        setCurrentSiteProfile(data.siteProfile);
        setCurrentSiteIntegration(data.siteIntegration);

        setContentData((prev) => ({
          ...prev,
          siteId: data.siteProfile.id,
          language: data.siteProfile.language,
          type:
            data.siteProfile.type === "blog" ? "blog_post" : "general_content",
        }));
      } catch (error: any) {
        setAppError(
          error.message ||
            "No se pudieron cargar los detalles del sitio activo."
        );
      } finally {
        setIsLoadingApp(false);
      }
    };
    fetchActiveSiteDetails();
  }, []);

  const handleNextStep = async () => {
    if (activeStep === 1) {
      if (!contentData.id && currentSiteProfile) {
        await createInitialContentDraft();
        if (draftSaveError) {
          return;
        }
      }
    }

    setAppError(null);
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handlePrevStep = () => {
    setAppError(null);

    // Asegurar que el contenido se guarde antes de navegar hacia atrás
    if (contentData.generatedContentDraft && contentData.id) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(contentData));
        console.log("Contenido guardado antes de navegar hacia atrás.");
      } catch (error) {
        console.error("Failed to save content before navigation:", error);
      }
    }

    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const createInitialContentDraft = async () => {
    setIsSavingDraft(true);
    setDraftSaveError(null);
    try {
      const payload: Parameters<typeof saveContentDraft>[0] = {
        siteId: contentData.siteId,
        authorId: contentData.authorId,
        title: contentData.tempKeyword
          ? `Borrador para: ${contentData.tempKeyword}`
          : "Nuevo Borrador de Contenido",
        language: contentData.language || "en",
        type: contentData.type || "blog_post",
        structureKey: contentData.selectedStructure?.key || "custom",
        content: { sections: [] },
      };
      const newDraft = await saveContentDraft(payload);
      setContentData((prev) => ({
        ...prev,
        id: newDraft.id,
        status: newDraft.status,
      }));
      console.log("Borrador inicial de contenido creado:", newDraft.id);
    } catch (err: any) {
      setDraftSaveError(
        err.message || "Error al crear el borrador inicial de contenido."
      );
      setAppError(
        "Error crítico: No se pudo crear el borrador inicial. " +
          (err.message || "Por favor, revise la consola.")
      );
    } finally {
      setIsSavingDraft(false);
    }
  };

  const handleUpdateContentDataState = (newData: Partial<ContentData>) => {
    setContentData((prevData) => {
      const updatedData = { ...prevData, ...newData };

      // Guardar inmediatamente en localStorage para evitar pérdida de datos
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedData));
        console.log("Estado actualizado y guardado en localStorage.");
      } catch (error) {
        console.error("Failed to save state to localStorage:", error);
      }

      return updatedData;
    });
  };

  const handleKeywordChange = (keyword: string) => {
    handleUpdateContentDataState({ tempKeyword: keyword });
  };

  const handleIntentConfirmed = (intent: string) => {
    handleUpdateContentDataState({ aiIntentData: { intent } });
    handleNextStep();
  };

  // const handleStructureSelected = (
  //   structureKey: string,
  //   definition: Record<string, any>
  // ) => {
  //   handleUpdateContentDataState({
  //     selectedStructure: { key: structureKey, definition: definition },
  //     structureKey: structureKey,
  //     generatedContentDraft: undefined,
  //     content: undefined,
  //   });
  //   handleNextStep();
  // };

  const handleContentGenerated = async (generatedResult: {
    title: string;
    content: Record<string, any>;
    metaDescription?: string;
  }) => {
    setIsSavingDraft(true);
    setDraftSaveError(null);
    try {
      if (!contentData.id) {
        console.warn(
          "contentId faltaba durante handleContentGenerated. Intentando crear borrador ahora."
        );
        const payload: Parameters<typeof saveContentDraft>[0] = {
          siteId: contentData.siteId,
          authorId: contentData.authorId,
          title: generatedResult.title,
          language: contentData.language || "en",
          type: contentData.type || "blog_post",
          structureKey: contentData.selectedStructure?.key || "custom",
          content: generatedResult.content,
          metaDescription: generatedResult.metaDescription,
        };
        const newDraft = await saveContentDraft(payload);
        handleUpdateContentDataState({
          id: newDraft.id,
          status: newDraft.status,
          generatedContentDraft: generatedResult,
        });
      } else {
        const updatedDraft = await updateContentDraft(contentData.id, {
          title: generatedResult.title,
          content: generatedResult.content,
          metaDescription: generatedResult.metaDescription,
        });

        // Actualizar el estado con el contenido regenerado
        handleUpdateContentDataState({
          status: updatedDraft.status,
          generatedContentDraft: generatedResult,
        });
      }
    } catch (err: any) {
      setDraftSaveError(
        err.message ||
          "Error al guardar el borrador de contenido generado por IA."
      );
      setAppError(
        "Error al guardar contenido de IA: " +
          (err.message || "Por favor, revise la consola.")
      );
    } finally {
      setIsSavingDraft(false);
    }
  };

  const handleContentUpdated = async (updatedEditorContent: {
    title: string;
    content: Record<string, any>;
    metaDescription?: string;
  }) => {
    if (!contentData.id) {
      console.warn(
        "No se puede auto-guardar: contentId no está establecido. El borrador inicial aún no se ha creado."
      );
      return;
    }
    setIsSavingDraft(true);
    setDraftSaveError(null);
    try {
      const dataToSave = {
        title: updatedEditorContent.title,
        content: updatedEditorContent.content,
        metaDescription: updatedEditorContent.metaDescription,
      };
      const updatedDraft = await updateContentDraft(contentData.id, dataToSave);

      // Actualizar el estado con el contenido editado
      handleUpdateContentDataState({
        status: updatedDraft.status,
        generatedContentDraft: updatedEditorContent,
      });

      console.log(`Borrador ${contentData.id} auto-guardado.`);
    } catch (err: any) {
      setDraftSaveError(
        err.message || "Error al auto-guardar el borrador de contenido."
      );
      setAppError(
        "Error al auto-guardar: " +
          (err.message || "Por favor, revise la consola.")
      );
    } finally {
      setIsSavingDraft(false);
    }
  };

  const handleAssetUploaded = (asset: ContentAsset) => {
    //@ts-ignore
    handleUpdateContentDataState((prev) => {
      const currentAssets = prev.uploadedAssets || [];
      const existingAssetIndex = currentAssets.findIndex(
        //@ts-ignore
        (a) => a.id === asset.id
      );

      let newAssets;
      if (existingAssetIndex > -1) {
        newAssets = [...currentAssets];
        newAssets[existingAssetIndex] = asset;
      } else {
        newAssets = [...currentAssets, asset];
      }
      return { ...prev, uploadedAssets: newAssets };
    });
  };

  const handleAssetDeleted = (assetId: string) => {
    //@ts-ignore
    handleUpdateContentDataState((prev) => ({
      ...prev,
      uploadedAssets: (prev.uploadedAssets || []).filter(
        //@ts-ignore
        (a) => a.id !== assetId
      ),
    }));
  };

  const getContentStructureSections = () => {
    return definition?.sections?.map((s: any) => s.id) || [];
  };

  const steps = [
    "Palabra Clave & Intención",
    "Generar & Refinar Contenido",
    "Administrar Recursos",
    "Revisar & Publicar",
  ];

  const getStepContent = (step: number) => {
    if (!currentSiteProfile) {
      return <p>Por favor espere mientras cargan los detalles del sitio...</p>;
    }

    switch (step) {
      case 0:
        return (
          <KeywordAndIntentInput
            siteId={currentSiteProfile.id}
            initialKeyword={contentData.tempKeyword}
            //@ts-ignore
            initialIntentData={contentData.aiIntentData}
            onKeywordChange={handleKeywordChange}
            onIntentConfirmed={handleIntentConfirmed}
          />
        );
      case 1:
        return (
          <AIGeneratedContentDisplay
            siteId={currentSiteProfile.id}
            keyword={contentData.tempKeyword || ""}
            intent={contentData.aiIntentData?.intent || ""}
            structureDefinition={{ definition }}
            //@ts-ignore
            initialContent={contentData.generatedContentDraft}
            onContentUpdated={handleContentUpdated}
            onContentGenerated={handleContentGenerated}
          />
        );
      case 2:
        if (!contentData.id) {
          return (
            <p className="text-red-500">
              Error: El borrador de contenido no se ha guardado. Por favor,
              complete el paso anterior (Generar Contenido) primero.
            </p>
          );
        }

        if (!contentData.generatedContentDraft) {
          return (
            <p className="text-red-500">
              Error: No hay contenido generado disponible. Por favor, regrese al
              paso anterior y genere el contenido primero.
            </p>
          );
        }

        return (
          <AssetManager
            siteId={currentSiteProfile.id}
            contentId={contentData.id}
            contentType={contentData.type || "blog_post"}
            contentStructureSections={getContentStructureSections()}
            //@ts-ignore
            currentAssets={contentData.uploadedAssets}
            //@ts-ignore
            onAssetUploaded={handleAssetUploaded}
            onAssetDeleted={handleAssetDeleted}
          />
        );
      case 3:
        if (!contentData.id || !contentData.generatedContentDraft) {
          return (
            <p className="text-red-500">
              Error: El contenido generado o el borrador no están disponibles.
              Por favor, complete los pasos anteriores.
            </p>
          );
        }
        return (
          <ContentSchedulerAndPublisher
            contentId={contentData.id}
            siteId={currentSiteProfile.id} // Se pasa siteId por si ContentSchedulerAndPublisher lo necesita
            initialTitle={contentData.generatedContentDraft.title || ""}
            initialContentText={
              contentData.generatedContentDraft.metaDescription ||
              (contentData.generatedContentDraft.content?.sections &&
                (
                  contentData.generatedContentDraft.content.sections.find(
                    (s: any) => s.type === "paragraph"
                  )?.content as string
                )?.substring(0, 150) + "...") ||
              ""
            }
            //@ts-ignore
            finalContentDraft={contentData.generatedContentDraft}
            finalUploadedAssets={contentData.uploadedAssets}
            onContentFinalized={(status, scheduleDetails) => {
              handleUpdateContentDataState({
                status,
                //@ts-ignore
                schedule: scheduleDetails,
              });

              // Limpiar toda la data local para una nueva sesión de creación
              localStorage.removeItem(LOCAL_STORAGE_KEY);
              setContentData({
                siteId: currentSiteProfile?.id,
                language: currentSiteProfile?.language || "en",
                type: "blog_post",
                status: "draft",
                authorId: "auth_user_123",
                uploadedAssets: [],
              });

              setActiveStep(steps.length); // Mueve al paso final de confirmación
            }}
          />
        );
      case 4:
        return (
          <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              {contentData.status === "published"
                ? "Contenido Publicado!"
                : "Contenido Programado!"}
            </h2>
            <p className="text-gray-600 mb-6">
              {contentData.status === "published"
                ? "Tu contenido ha sido publicado exitosamente en tu sitio web."
                : `Tu contenido ha sido programado para publicación el ${new Date(
                    contentData.schedule?.scheduledFor || ""
                  ).toLocaleString()}.`}
            </p>
            <div className="flex justify-center space-x-4">
              {/* <button
                type="button"
                onClick={() =>
                  window.open(
                    `https://abconcepts.design/${
                      contentData.title ||
                      contentData.title?.toLowerCase().replace(/\s+/g, "-")
                    }`,
                    "_blank"
                  )
                }
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Ver Contenido
              </button> */}
              <button
                type="button"
                onClick={() => {
                  setActiveStep(0);
                  // La data ya se limpió en handleContentFinalized
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              >
                Crear Nuevo Contenido
              </button>
            </div>
          </div>
        );

      default:
        return <div>Paso desconocido</div>;
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Crear Nuevo Contenido</h1>

      <div className="mb-8">
        <ContentStepper
          steps={steps}
          activeStep={activeStep}
          isLoading={isSavingDraft || isLoadingApp}
        />
      </div>

      {(appError || draftSaveError || isSavingDraft) && (
        <div
          className={`mb-4 p-3 rounded-md flex items-start ${
            appError || draftSaveError
              ? "bg-red-50 border border-red-200 text-red-700"
              : "bg-blue-50 border border-blue-200 text-blue-700"
          }`}
        >
          {isSavingDraft ? (
            <Loader2 className="h-5 w-5 mr-2 animate-spin flex-shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0" />
          )}
          <p className="text-sm">
            {isSavingDraft
              ? "Auto-guardando borrador..."
              : appError || draftSaveError}
          </p>
        </div>
      )}

      <div className="min-h-[500px] border border-gray-200 rounded-lg p-6">
        {getStepContent(activeStep)}
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={handlePrevStep}
          disabled={activeStep === 0 || isSavingDraft}
          className="px-4 py-2 bg-gray-200 rounded-md disabled:opacity-50"
        >
          Atrás
        </button>
        {activeStep < steps.length - 1 && activeStep !== 3 ? (
          <button
            onClick={handleNextStep}
            disabled={
              isSavingDraft ||
              isLoadingApp ||
              (activeStep === 0 &&
                (!contentData.tempKeyword || !contentData.aiIntentData?.intent))
            }
            className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:opacity-50"
          >
            Siguiente
          </button>
        ) : null}
      </div>
    </div>
  );
};
