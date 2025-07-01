import { useMutation, useQuery } from "@tanstack/react-query";
import { http } from "../http";

interface TrainingResult {
  trainingInfo: {
    trainingId: string;
    trainingTitle: string;
    totalModules: number;
  };
  summary: {
    totalParticipants: number;
    participantsApproved: number;
    participantsReprobated: number;
    participantsInProgress: number;
    overallAverageScore: number;
  };
  participants: Array<{
    participant: {
      id: string;
      typeDocument: string;
      numberDocument: string;
      name: string;
      numberPhone: string;
      email: string;
      role: string;
    };
    totalModules: number;
    completedModules: number;
    averageScore: number;
    overallStatus: 'APROBADO' | 'EN_PROGRESO' | 'REPROBADO';
    evaluations: Array<{
      id: string;
      moduleKey: string;
      moduleNumber: number;
      answers: Array<{
        isCorrect: boolean;
        explanation: string;
        questionText: string;
        correctAnswer: string | boolean;
        questionIndex: number;
        participantAnswer: string | boolean;
      }>;
      correctAnswers: number;
      totalQuestions: number;
      scorePercentage: number;
      isPassed: boolean;
      timeSpent: number | null;
      attempts: number;
      completedAt: string;
    }>;
  }>;
}

export function getAllTraining(organizationId: string) {

  return useQuery({
    queryKey: ["get-all-training", organizationId],
    queryFn: async () => {
      try {
        const response = await http(`/trainings/${organizationId}/all-trainings`, {
          method: 'GET'
        })
        return response
      } catch (error) {
        console.error("Error durante la peticion (fetch):", error);
        throw error;
      }
    }
  })
}

export function getListParticipantProgress(organizationId: string) {

  return useQuery({
    queryKey: ["get-all-list-participant-progress", organizationId],
    queryFn: async () => {
      try {
        const response = await http(`/trainings/participants/${organizationId}/progress`, {
          method: 'GET'
        })
        return response
      } catch (error) {
        console.error("Error durante la peticion (fetch):", error);
        throw error;
      }
    }
  })
}

export function useTrainingResults(organizationId: string, trainingId: string) {
  return useQuery({
    queryKey: ['training-results', organizationId, trainingId],
    queryFn: async () => {
      try {
        const response = await http(`/trainings/${organizationId}/module-evaluations/${trainingId}/results`, {
          method: 'GET',
        });
        return response.data
      } catch (error) {
        console.error('Error fetching training results:', error);
        throw error;
      }
    },
    enabled: !!organizationId && !!trainingId, // Solo ejecutar si ambos parámetros están presentes
    staleTime: 5 * 60 * 1000, // 5 minutos
    gcTime: 10 * 60 * 1000, // 10 minutos (reemplaza cacheTime en React Query v5)
    retry: (failureCount, error) => {
      // No reintentar en errores 404
      if (error.message.includes('404') || error.message.includes('no encontrada')) {
        return false;
      }
      return failureCount < 3;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}