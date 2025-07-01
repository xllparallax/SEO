import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Modal } from '../../components/ui/modal';
import { Eye, Users, Award, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useTrainingResults } from '../hooks/use-get-training';

interface Participant {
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
  evaluations: Evaluation[];
}

interface Evaluation {
  id: string;
  moduleKey: string;
  moduleNumber: number;
  answers: Answer[];
  correctAnswers: number;
  totalQuestions: number;
  scorePercentage: number;
  isPassed: boolean;
  timeSpent: number | null;
  attempts: number;
  completedAt: string;
}

interface Answer {
  isCorrect: boolean;
  explanation: string;
  questionText: string;
  correctAnswer: string | boolean;
  questionIndex: number;
  participantAnswer: string | boolean;
}

interface Training {
  id: string;
  titleTraining: string;
  typeTraining: string;
  descriptionTraining: string;
  status: string;
  createdAt: string;
}

interface RenderResultsTrainingProps {
  organizationId: string;
  trainingsData?: Training[];
}

export function RenderResultsTraining({ organizationId, trainingsData }: RenderResultsTrainingProps) {
  const [selectedTrainingId, setSelectedTrainingId] = useState<string>('');
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: resultsData, isLoading, error } = useTrainingResults(organizationId, selectedTrainingId)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APROBADO':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'REPROBADO':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'EN_PROGRESO':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const getStatusParse = (status: string) => {
    switch (status) {
      case 'APROBADO':
        return 'Aprobado';
      case 'REPROBADO':
        return 'Reprobado';
      case 'EN_PROGRESO':
        return 'En progreso';
      default:
        return 'Sin estado';
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'APROBADO':
        return <CheckCircle className="w-4 h-4" />;
      case 'REPROBADO':
        return <XCircle className="w-4 h-4" />;
      case 'EN_PROGRESO':
        return <Clock className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const openParticipantModal = (participant: Participant) => {
    setSelectedParticipant(participant);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedParticipant(null);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Selector de capacitación */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4 dark:text-white">Seleccionar Capacitación</h3>
        <select
          value={selectedTrainingId}
          onChange={(e) => setSelectedTrainingId(e.target.value)}
          className="w-full md:w-1/2 px-3 py-2 border border-gray-300 rounded-md text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        >
          <option value="">Seleccione una capacitación...</option>
          {trainingsData?.map((training) => (
            <option key={training.id} value={training.id}>
              {training.titleTraining} - {training.typeTraining}
            </option>
          ))}
        </select>
      </div>

      {/* Información de la capacitación y resumen */}
      {resultsData && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <div className="flex items-center">
              <Users className="w-8 h-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-[13px] font-medium text-gray-600 dark:text-gray-400">Total Participantes</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{resultsData.summary.totalParticipants}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <div className="flex items-center">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <div className="ml-4">
                <p className="text-[13px] font-medium text-gray-600 dark:text-gray-400">Aprobados</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{resultsData.summary.participantsApproved}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <div className="flex items-center">
              <Clock className="w-8 h-8 text-yellow-500" />
              <div className="ml-4">
                <p className="text-[13px] font-medium text-gray-600 dark:text-gray-400">En Progreso</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{resultsData.summary.participantsInProgress}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <div className="flex items-center">
              <TrendingUp className="w-8 h-8 text-purple-500" />
              <div className="ml-4">
                <p className="text-[13px] font-medium text-gray-600 dark:text-gray-400">Promedio General</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{resultsData.summary.overallAverageScore}%</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Información de la capacitación */}
      {resultsData && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-2 dark:text-white">{resultsData.trainingInfo.trainingTitle}</h3>
          <p className="text-[13px] text-gray-600 dark:text-gray-400">
            Total de módulos: {resultsData.trainingInfo.totalModules}
          </p>
        </div>
      )}

      {/* Tabla de participantes */}
      {isLoading && (
        <div className="text-center py-8 dark:text-white">Cargando resultados...</div>
      )}

      {error && (
        <div className="text-center py-8 text-red-500 dark:text-red-400">
          Error al cargar los resultados
        </div>
      )}

      {resultsData && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold dark:text-white">Resultados por Participante</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300  tracking-wider">
                    Participante
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300  tracking-wider">
                    Rol
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300  tracking-wider">
                    Progreso
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300  tracking-wider">
                    Promedio
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300  tracking-wider">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300  tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {resultsData.participants.map((participantData: Participant) => (
                  <tr key={participantData.participant.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-[13px] font-medium text-gray-900 dark:text-white">
                          {participantData.participant.name}
                        </div>
                        <div className="text-[13px] text-gray-500 dark:text-gray-400">
                          {participantData.participant.email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[13px] text-gray-900 dark:text-white">
                      {participantData.participant.role}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-[13px] text-gray-900 dark:text-white">
                        {participantData.completedModules}/{participantData.totalModules} módulos
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${(participantData.completedModules / participantData.totalModules) * 100}%`
                          }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Award className="w-4 h-4 text-yellow-500 mr-1" />
                        <span className="text-[13px] font-medium text-gray-900 dark:text-white">
                          {participantData.averageScore}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(participantData.overallStatus)}`}>
                        {getStatusIcon(participantData.overallStatus)}
                        <span className="ml-1">{getStatusParse(participantData.overallStatus)}</span>
                      </span>
                    </td>
                    <td className="whitespace-nowrap text-right">
                      <Button
                        variant="outline"
                        onClick={() => openParticipantModal(participantData)}
                        className="flex items-center px-2 py-1.5 text-[13px] dark:bg-indigo-600 dark:text-gray-300"
                        icon={<Eye className="w-4 h-4" /> }
                      >
                        Ver detalles
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal de detalles del participante */}
      {selectedParticipant && (
        <Modal
          open={isModalOpen}
          onClose={closeModal}
          className="max-w-4xl max-h-[90vh] overflow-y-auto dark:bg-gray-900"
        >
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold dark:text-white">
                Detalles de {selectedParticipant.participant.name}
              </h3>
            </div>

            {/* Información del participante */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-[13px] font-medium text-gray-600 dark:text-gray-400">Email</p>
                  <p className="text-[13px] text-gray-900 dark:text-white">{selectedParticipant.participant.email}</p>
                </div>
                <div>
                  <p className="text-[13px] font-medium text-gray-600 dark:text-gray-400">Rol</p>
                  <p className="text-[13px] text-gray-900 dark:text-white">{selectedParticipant.participant.role}</p>
                </div>
                <div>
                  <p className="text-[13px] font-medium text-gray-600 dark:text-gray-400">Documento</p>
                  <p className="text-[13px] text-gray-900 dark:text-white">
                    {selectedParticipant.participant.typeDocument}: {selectedParticipant.participant.numberDocument}
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-medium text-gray-600 dark:text-gray-400">Teléfono</p>
                  <p className="text-[13px] text-gray-900 dark:text-white">{selectedParticipant.participant.numberPhone}</p>
                </div>
              </div>
            </div>

            {/* Evaluaciones del participante */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold dark:text-white">Evaluaciones Completadas</h4>
              {selectedParticipant.evaluations.map((evaluation) => (
                <div key={evaluation.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h5 className="font-medium dark:text-white">
                      Módulo {evaluation.moduleNumber}
                    </h5>
                    <div className="flex items-center gap-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        evaluation.isPassed 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                          : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                      }`}>
                        {evaluation.isPassed ? 'Aprobado' : 'Reprobado'}
                      </span>
                      <span className="text-[13px] font-medium dark:text-white">
                        {evaluation.scorePercentage}%
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-[13px]">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">Respuestas correctas</p>
                      <p className="font-medium dark:text-white">{evaluation.correctAnswers}/{evaluation.totalQuestions}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">Intentos</p>
                      <p className="font-medium dark:text-white">{evaluation.attempts}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">Tiempo dedicado</p>
                      <p className="font-medium dark:text-white">{evaluation.timeSpent ? `${evaluation.timeSpent} min` : 'N/A'}</p>
                    </div>
                  </div>

                  {/* Respuestas detalladas */}
                  <div className="space-y-3">
                    <h6 className="font-medium text-[13px] dark:text-white">Respuestas:</h6>
                    {evaluation.answers.map((answer, index) => (
                      <div key={index} className={`p-3 rounded border-l-4 ${
                        answer.isCorrect 
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                          : 'border-red-500 bg-red-50 dark:bg-red-900/20'
                      }`}>
                        <p className="font-medium text-[13px] dark:text-white mb-1">
                          Pregunta {answer.questionIndex + 1}: {answer.questionText}
                        </p>
                        <div className="text-xs space-y-1">
                          <p className="dark:text-gray-300">
                            <span className="font-medium">Respuesta correcta:</span> {String(answer.correctAnswer)}
                          </p>
                          <p className="dark:text-gray-300">
                            <span className="font-medium">Respuesta del participante:</span> {String(answer.participantAnswer)}
                          </p>
                          <p className="dark:text-gray-300">
                            <span className="font-medium">Explicación:</span> {answer.explanation}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}