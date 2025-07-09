import { http } from "../http";

export interface AssignTrainingError {
  message: string;
  error?: string;
}

export interface AssignTrainingResponse {
  message: string;
  data: {
    assignments: Array<{
      participantId: string;
      success: boolean;
      data?: any;
      error?: string;
    }>;
    webhook: {
      success: boolean;
      data?: any;
      error?: string;
    };
    summary: {
      total: number;
      successful: number;
      failed: number;
      phoneNumbersSent: number;
    };
  };
}

export interface AssignmentResult {
  participantId: string;
  participantName: string;
  success: boolean;
  data?: any;
  error?: string;
}

// export async function assignTrainingToParticipant(
//   organizationId: string,
//   trainingId: string,
//   participantId: string
// ): Promise<AssignTrainingResponse> {
//   try {
//     const response = await http(
//       `/trainings/${organizationId}/training/${trainingId}/assign-participant/${participantId}`,
//       {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         }
//       }
//     );

//     return response as AssignTrainingResponse;
//   } catch (error: any) {
//     console.error(`Error asignando capacitación a participante ${participantId}:`, error);
//     throw new Error(error.message || 'Error al asignar capacitación');
//   }
// }

export async function assignTrainingToMultipleParticipants(
  organizationId: string,
  trainingId: string,
  participants: Array<{ id: string; name: string }>
): Promise<{
  results: AssignmentResult[];
  summary: {
    total: number;
    successful: number;
    failed: number;
    successRate: number;
    phoneNumbersSent: number;
  };
  webhook: {
    success: boolean;
    error?: string;
  };
}> {
  try {
    const participantIds = participants.map(p => p.id);
    
    const response = await http(
      `/trainings/${organizationId}/training/${trainingId}/assign-multiple-participants`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          participantIds
        })
      }
    ) as AssignTrainingResponse;

    // Mapear resultados del backend a formato del frontend
    const results: AssignmentResult[] = response.data.assignments.map(assignment => {
      const participant = participants.find(p => p.id === assignment.participantId);
      return {
        participantId: assignment.participantId,
        participantName: participant?.name || 'Usuario desconocido',
        success: assignment.success,
        data: assignment.data,
        error: assignment.error
      };
    });

    const successful = response.data.summary.successful;
    const total = response.data.summary.total;
    const successRate = total > 0 ? Math.round((successful / total) * 100) : 0;

    return {
      results,
      summary: {
        total: response.data.summary.total,
        successful: response.data.summary.successful,
        failed: response.data.summary.failed,
        successRate,
        phoneNumbersSent: response.data.summary.phoneNumbersSent
      },
      webhook: {
        success: response.data.webhook.success,
        error: response.data.webhook.error
      }
    };
  } catch (error: any) {
    console.error('Error en asignación múltiple:', error);
    throw new Error(error.message || 'Error al asignar capacitaciones');
  }
}

/**
 * Hook personalizado para manejar asignaciones de capacitaciones
 */
export function useTrainingAssignment() {
  const assignTraining = async (
    organizationId: string,
    trainingId: string,
    userIds: string[],
    users: Array<{ id: string; name: string }>,
    scheduledDate?: string
  ) => {
    // Filtrar usuarios seleccionados
    const selectedParticipants = users.filter(user => userIds.includes(user.id));

    if (selectedParticipants.length === 0) {
      throw new Error('No se han seleccionado participantes');
    }

    // TODO: Si hay scheduledDate, aquí podrías implementar lógica de programación
    if (scheduledDate) {
      console.log(`Capacitación programada para: ${scheduledDate}`);
      // Implementar lógica de programación si es necesario
    }

    // Usar el nuevo endpoint para múltiples participantes
    const assignment = await assignTrainingToMultipleParticipants(
      organizationId,
      trainingId,
      selectedParticipants
    );

    return assignment;
  };

  return { assignTraining };
}