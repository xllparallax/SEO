import { useMutation } from "@tanstack/react-query";
import { http } from "../http";
import { AlertNotification, SuccessNotification } from "../../components/ui/alerts";

export function useTraining(organizationId: string, userId?: string) {

  const createParticipantToTraining = useMutation({
    mutationKey: ["create-participant-to-training", organizationId],
    mutationFn: async ({
      typeDocument,
      numberDocument,
      name,
      numberPhone,
      email,
      role
    }: {
      typeDocument: string;
      numberDocument: string;
      name: string;
      numberPhone: string;
      email: string;
      role: string;
    }) => {
      try {
        const response = await http(`/trainings/participant-create/${organizationId}`, {
          method: "POST",
          body: JSON.stringify({
            typeDocument,
            numberDocument,
            name,
            numberPhone,
            email,
            role
          })
        })
        return response;
      } catch (error) {
        console.error("Error al crear participante (fetch):", error);
        throw error;
      }
    },
    onSuccess: () => {
      SuccessNotification({ message: "Personal creado correctamente" })
    },
    onError: () => {
      AlertNotification({ message: "Error al crear personal" })
    }
  })

  const createTraining = useMutation({
    mutationKey: ["create-training", organizationId],
    mutationFn: async ({
      typeTraining,
      titleTraining,
      descriptionTraining,
      status,
      role,
      difficulty,
      keyPoints
    }: {
      typeTraining: string;
      titleTraining: string;
      descriptionTraining: string;
      status: string;
      role: string;
      difficulty: string;
      keyPoints: string[];
    }) => {
      try {
        const response = await http(`/trainings/training-create/${organizationId}/by-user/${userId}`, {
          method: "POST",
          body: JSON.stringify({
            typeTraining,
            titleTraining,
            descriptionTraining,
            status,
            role,
            difficulty,
            keyPoints
          })
        })
        return response;
      } catch (error) {
        console.error("Error al crear capacitación (fetch):", error);
        throw error;
      }
    },
    onSuccess: () => {
      SuccessNotification({ message: "Capacitación creada correctamente" })
    },
    onError: () => {
      AlertNotification({ message: "Error al crear capacitación" })
    }
  })

  return { createParticipantToTraining, createTraining }
}