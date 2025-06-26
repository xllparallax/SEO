import { Button } from "../../../../../../../components/ui/button";
import { Trash } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  AlertNotification,
  SuccessNotification,
} from "../../../../../../../components/ui/alerts";
import { createContext, useContext, useState, ReactNode } from "react";
import type { Generation, GenerationData, GenerationStep } from "../-types";
import {
  Modal,
  AlertDialogTitle,
  AlertDialogFooter,
  AlertDialogDescription,
} from "../../../../../../../components/ui/modal";

interface GenerationContextType {
  currentGeneration: Generation | null;
  generations: Generation[];

  createGeneration: (name?: string) => void;
  selectGeneration: (id: string) => void;
  deleteGeneration: (id: string) => void;

  currentStep: GenerationStep;
  goToStep: (step: GenerationStep) => void;
  nextStep: () => void;
  prevStep: () => void;
  canGoNext: boolean;
  canGoPrev: boolean;

  isGenerationEmpty: (generation: Generation) => boolean;
  canCreateMore: boolean;
  remainingGenerations: number;

  updateStepData: <T extends keyof GenerationData>(
    step: T,
    data: Partial<GenerationData[T]>
  ) => void;
}

const GenerationContext = createContext<GenerationContextType | undefined>(
  undefined
);

const STEPS: GenerationStep[] = [
  "information",
  "products",
  "banner",
  "preview",
];

export function GenerationProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation();

  const [generations, setGenerations] = useState<Generation[]>([]);
  const [currentGeneration, setCurrentGeneration] = useState<Generation | null>(
    null
  );

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [generationToDelete, setGenerationToDelete] = useState<string | null>(
    null
  );

  const createGeneration = (name?: string) => {
    if (generations.length >= 10) {
      AlertNotification({
        message:
          "Has alcanzado el límite máximo de 10 generaciones. Elimina alguna para crear una nueva.",
      });

      return;
    }

    const newGeneration: Generation = {
      id: crypto.randomUUID(),
      name: name || t("seo:generate.collections.chats.NoContent"),
      currentStep: "information",
      data: {},
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setGenerations((prev) => [...prev, newGeneration]);
    setCurrentGeneration(newGeneration);
  };

  const selectGeneration = (id: string) => {
    const generation = generations.find((g) => g.id === id);
    if (generation) {
      setCurrentGeneration(generation);
    }
  };

  const isGenerationEmpty = (generation: Generation): boolean => {
    const { information, products, banner, preview } = generation.data;

    const hasInformation =
      information?.title ||
      information?.url ||
      information?.searchQuery ||
      information?.textReference ||
      (information?.keywords_content &&
        information.keywords_content.length > 0) ||
      (information?.keywords_meta_content &&
        information.keywords_meta_content.length > 0) ||
      (information?.tree_categories &&
        information.tree_categories.length > 0) ||
      (information?.links && information.links.length > 0) ||
      (information?.hyperlinks && information.hyperlinks.length > 0);

    const hasProducts =
      products?.selectedProducts && products.selectedProducts.length > 0;

    const hasBanner = banner?.desktop || banner?.mobile;

    const hasPreview = preview?.generatedContent;

    return !hasInformation && !hasProducts && !hasBanner && !hasPreview;
  };

  const confirmDelete = () => {
    if (!generationToDelete) return;

    setGenerations((prev) => prev.filter((g) => g.id !== generationToDelete));
    if (currentGeneration?.id === generationToDelete) {
      setCurrentGeneration(null);
    }

    SuccessNotification({
      message: "Generación eliminada correctamente",
    });

    setShowDeleteModal(false);
    setGenerationToDelete(null);
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setGenerationToDelete(null);
  };

  const deleteGeneration = (id: string) => {
    const generation = generations.find((g) => g.id === id);

    if (!generation) return;

    if (isGenerationEmpty(generation)) {
      setGenerations((prev) => prev.filter((g) => g.id !== id));
      if (currentGeneration?.id === id) {
        setCurrentGeneration(null);
      }

      SuccessNotification({
        message: "Generación eliminada correctamente",
      });
      return;
    }

    setGenerationToDelete(id);
    setShowDeleteModal(true);
  };

  const currentStep = currentGeneration?.currentStep || "information";
  const currentStepIndex = STEPS.indexOf(currentStep);

  const goToStep = (step: GenerationStep) => {
    if (!currentGeneration) return;

    const updatedGeneration = {
      ...currentGeneration,
      currentStep: step,
      updatedAt: new Date(),
    };

    setCurrentGeneration(updatedGeneration);
    setGenerations((prev) =>
      prev.map((g) => (g.id === updatedGeneration.id ? updatedGeneration : g))
    );
  };

  const nextStep = () => {
    const nextIndex = Math.min(currentStepIndex + 1, STEPS.length - 1);
    goToStep(STEPS[nextIndex]);
  };

  const prevStep = () => {
    const prevIndex = Math.max(currentStepIndex - 1, 0);
    goToStep(STEPS[prevIndex]);
  };

  const canGoNext = currentStepIndex < STEPS.length - 1;
  const canGoPrev = currentStepIndex > 0;

  const updateStepData = <T extends keyof GenerationData>(
    step: T,
    data: Partial<GenerationData[T]>
  ) => {
    if (!currentGeneration) return;

    let updatedName = currentGeneration.name;

    if (step === "information" && data && "title" in data && data.title) {
      updatedName = data.title as string;
    }

    const updatedGeneration = {
      ...currentGeneration,
      name: updatedName,
      data: {
        ...currentGeneration.data,
        [step]: {
          ...currentGeneration.data[step],
          ...data,
        },
      },
      updatedAt: new Date(),
    };

    setGenerations((prev) =>
      prev.map((g) => (g.id === updatedGeneration.id ? updatedGeneration : g))
    );

    setCurrentGeneration(updatedGeneration);
  };

  const value: GenerationContextType = {
    currentGeneration,
    generations,
    createGeneration,
    selectGeneration,
    deleteGeneration,
    currentStep,
    goToStep,
    nextStep,
    prevStep,
    canGoNext,
    canGoPrev,
    updateStepData,
    isGenerationEmpty,
    canCreateMore: generations.length < 10,
    remainingGenerations: Math.max(0, 10 - generations.length),
  };

  return (
    <GenerationContext.Provider value={value}>
      {children}
      <Modal
        open={showDeleteModal}
        onClose={cancelDelete}
        className="max-w-sm dark:bg-gray-800 dark:border-gray-700"
      >
        <div className="p-6">
          <AlertDialogTitle>{t("common:modals.delete.title")}</AlertDialogTitle>

          <AlertDialogDescription>
            {t("common:modals.delete.description")}
          </AlertDialogDescription>

          <AlertDialogFooter>
            <div className="flex gap-3 justify-end">
              <Button
                onClick={cancelDelete}
                className="text-xs bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 font-semibold dark:text-white"
              >
                {t("common:buttons.cancel")}
              </Button>
              <Button
                onClick={confirmDelete}
                icon={<Trash size={16} />}
                className="text-xs bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white"
              >
                {t("common:buttons.delete")}
              </Button>
            </div>
          </AlertDialogFooter>
        </div>
      </Modal>
    </GenerationContext.Provider>
  );
}

export function useGeneration() {
  const context = useContext(GenerationContext);
  if (context === undefined) {
    throw new Error("useGeneration must be used within a GenerationProvider");
  }
  return context;
}
