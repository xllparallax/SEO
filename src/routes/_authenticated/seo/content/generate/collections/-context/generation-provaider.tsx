import { useTranslation } from "react-i18next";
import { createContext, useContext, useState, ReactNode } from "react";
import type { Generation, GenerationData, GenerationStep } from "../-types";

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

  const createGeneration = (name?: string) => {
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

  const deleteGeneration = (id: string) => {
    setGenerations((prev) => prev.filter((g) => g.id !== id));
    if (currentGeneration?.id === id) {
      setCurrentGeneration(null);
    }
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
  };

  return (
    <GenerationContext.Provider value={value}>
      {children}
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
