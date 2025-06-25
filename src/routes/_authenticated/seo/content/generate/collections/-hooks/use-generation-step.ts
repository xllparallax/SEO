/* eslint-disable react-hooks/exhaustive-deps */
import { useGeneration } from "../-context/generation-provaider";
import type { GenerationData } from "../-types";
import { useState, useEffect, useCallback } from "react";

export function useGenerationStep<T extends keyof GenerationData>(
  step: T,
  defaultData: GenerationData[T]
) {
  const { currentGeneration, updateStepData } = useGeneration();
  const [formData, setFormData] = useState<GenerationData[T]>(defaultData);
  const [currentGenerationId, setCurrentGenerationId] = useState<string | null>(
    null
  );

  useEffect(() => {
    const newGenerationId = currentGeneration?.id || null;

    if (newGenerationId === currentGenerationId) {
      return;
    }

    setCurrentGenerationId(newGenerationId);

    if (currentGeneration && currentGeneration.data[step]) {
      const existingData = currentGeneration.data[step];
      const hasRealData = Object.values(existingData).some((value) => {
        if (Array.isArray(value)) return value.length > 0;
        return value !== "" && value !== null && value !== undefined;
      });

      if (hasRealData) {
        setFormData(existingData);
      } else {
        setFormData(defaultData);
      }
    } else {
      setFormData(defaultData);
    }
  }, [currentGeneration?.id]);

  useEffect(() => {
    if (!currentGeneration || !currentGenerationId) return;

    const timeoutId = setTimeout(() => {
      updateStepData(step, formData);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [formData, currentGenerationId]);

  const updateFormData = useCallback((updates: Partial<GenerationData[T]>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  }, []);

  return {
    formData,
    updateFormData,
    setFormData,
    isInitialized: !!currentGenerationId,
  };
}
