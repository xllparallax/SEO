import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react';
import { InputText } from '../../../../../components/ui/input';
import { CircleX, Plus, QrCode, Smartphone, Trash2 } from 'lucide-react';
import { Button } from '../../../../../components/ui/button';
import Card, { CardContent, CardHeader, CardTitle } from '../../../../../components/restaurants/Card';
import { useAuth } from '../../../../../context/auth';
import { useSessionData } from '../../../../../restaurants/hooks/whatsapp/get-session';
import { QRModal } from '../../../../../restaurants/components/whatsapp/QRcode';
import Badge from '../../../../../components/restaurants/Bagde';
import { Modal } from '../../../../../components/ui/modal';
import { UserFilter } from '../../../../../restaurants/components/whatsapp/user-filter';
import { TrainingList } from '../../../../../restaurants/components/whatsapp/training-list';
import { TrainingDetailsModal } from '../../../../../restaurants/components/whatsapp/training-details-modal';
import {
  Training,
  User,
} from "../../../../../types"
import { assignTrainingToParticipant, useTrainingAssignment } from '../../../../../restaurants/hooks/use-trainigs';
import { AlertNotification, SuccessNotification } from '../../../../../components/ui/alerts';


export const Route = createFileRoute(
  '/_authenticated/(agents)/restaurants/whatsapp/',
)({
  component: RouteComponent,
})

interface WhatsAppConnection {
  id: string;
  name: string;
  status: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
  qr_code?: string;
  runtime_status?: {
    connected: boolean;
    hasQR: boolean;
    timestamp: number;
  };
}

function RouteComponent() {

  const { data: authData } = useAuth();
  const ORGANIZATION_ID = authData?.session?.activeOrganizationId

  const { sessionAuth } = useSessionData()
  // const { data: sessionData } = sessionAuth
  // console.log("Session: ", sessionData)

  const [createNewConnection, setCreateNewConnection] = useState(false)
  const [isOpenQR, setIsOpenQR] = useState(false)
  const [creating, setCreating] = useState(false);
  const [tokenSession, setTokenSession] = useState<string>()

  const [selectedUsers, setSelectedUsers] = useState<User[]>([])
  const [selectedTraining, setSelectedTraining] = useState<Training | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { assignTraining } = useTrainingAssignment();

  const handleOpenQR = () => setIsOpenQR(true);
  const handleCloseQR = () => setIsOpenQR(false);

  const setToken = () => {

  }

  const createConnection = () => {
    setCreateNewConnection(false)
  }

  const handleConnectionSuccess = (connectionData: any) => {
    console.log("Conectado:", connectionData);
  };

  const handleUsersSelected = (users: User[]) => {
    setSelectedUsers(users)
  }

  const handleSelectTraining = (training: Training) => {
    setSelectedTraining(training)
    setIsModalOpen(true)
  }

  const handleAssignTraining = async (trainingId: string, userIds: string[], scheduledDate?: string) => {
    try {
      if (!ORGANIZATION_ID) {
        throw new Error('No se encontró el ID de la organización');
      }

      // Usar el servicio de asignación
      const result = await assignTraining(
        ORGANIZATION_ID,
        trainingId,
        userIds,
        selectedUsers,
        scheduledDate
      );

      console.log("Resultado de la asignación:", result);

      // Cerrar el modal de detalles después de un breve delay
      setTimeout(() => {
        setIsModalOpen(false);
        setSelectedTraining(null);
      }, 2000);
      SuccessNotification({ message: "Capacitación asignada exitosamente" })
    } catch (error: any) {
      console.error("Error al asignar capacitación:", error);
      AlertNotification({ message: "Error al asignar capacitación" })
      throw error; // Re-lanzar para que el modal maneje el estado de error
    }
  }

  const renderConnectionNotFound = () => {
    return (
      <div className='bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 pg-60'>
        <div className='text-center'>
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 mt-4">
            <span className="text-2xl">
              <CircleX className='w-10 h-10 text-indigo-600' />
            </span>
          </div>
          <h3 className='text-md font-semibold text-gray-900 dark:text-gray-400 mb-2'>
            Sin conexión asignada
          </h3>
          <p className="text-gray-600 dark:text-gray-500 mb-6 max-w-md mx-auto">
            Crea una conexión para comenzar a enviar capacitaciones y gestionar usuarios
          </p>
        </div>
      </div>
    )
  }

  const renderAsyncConnection = () => {
    return (
      <div className='bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6'>
        <div className='mb-6'>
          <div className=''>
            <h1 className='text-sm font-semibold dark:text-white'>Tus conexiones</h1>
          </div>

          {/* Tabla de tus conexciones */}
          <div className='overflow-x-auto'>
            <table className='w-full text-xs'>
              <thead className='text-left text-gray-400 border-b'>
                <tr>
                  <th className='py-2'>Nombre de la conexion</th>
                  <th>Status</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className='py-3 text-sm font-medium dark:text-white'>Conecction Test</td>
                  <td className='py-3 text-sm font-medium dark:text-white'>
                    <Badge variant='error'>
                      DISCONNECTED
                    </Badge>
                  </td>
                  <td className='py-3 text-sm font-medium'>
                    <div className='flex flex-row gap-4'>
                      <span
                        onClick={handleOpenQR}
                        className='relative flex items-center cursor-pointer text-gray-600 dark:text-white dark:hover:text-gray-400 hover:text-gray-800 focus:outline-none'
                      >
                        <QrCode className='w-4 h-4' />
                      </span>
                      <span className='relative flex items-center cursor-pointer text-red-600 hover:text-red-700 focus:outline-none'>
                        <Trash2 className='w-4 h-4' />
                      </span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-black dark:text-white">WhatsTrigger</h1>
          <p className="text-light dark:text-gray-400 dark:dark:text-gray-200">
            Gestiona tus conexiones y envios de tus capacitaciones
          </p>
        </div>
        {/* <Button
          onClick={() => setCreateNewConnection(true)}
          className="flex items-center gap-2 px-2 py-1.5"
          icon={<Plus className="w-4 h-4" />}
        >
          Nueva Conexión
        </Button> */}
      </div>

      {/* <div className='flex-1 p-6'> */}
      {/* {renderConnectionNotFound()} */}
      {/* {renderAsyncConnection()} */}
      {/* </div> */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Filtro de usuarios */}
        <UserFilter
          organizationId={ORGANIZATION_ID || ''}
          onUsersSelected={handleUsersSelected}
        />

        {/* Lista de capacitaciones */}
        <TrainingList
          onSelectTraining={handleSelectTraining}
          organizationId={ORGANIZATION_ID || ''}
        />
      </div>

      {/* Crear nueva conexion */}
      {createNewConnection && (
        <>
          <Modal
            open={createNewConnection}
            onClose={() => setCreateNewConnection(false)}
            className='w-full max-w-md mx-4 dark:bg-gray-800'
          >
            <Card>
              <CardHeader>
                <h1 className='font-semibold text-[14px]'>Nueva conexión WhatsApp</h1>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Nombre de la conexión
                  </label>
                  <InputText
                    placeholder="WhatsApp Principal"
                    className='dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder-gray-400 sm:text-sm'
                  />
                </div>
                <div className='flex gap-2 justify-end'>
                  <Button
                    variant="outline"
                    onClick={() => setCreateNewConnection(false)}
                    className='px-2 py-1.5 text-[12px] dark:bg-indigo-600 dark:text-gray-300'
                  >
                    Cancelar
                  </Button>
                  <Button
                    onClick={createConnection}
                    disabled={creating}
                    className='px-2 py-1.5 text-[12px]'
                  >
                    {creating ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Creando..
                      </>
                    ) : (
                      'Crear'
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Modal>
        </>
      )}

      <QRModal
        isOpen={isOpenQR}
        onClose={handleCloseQR}
        onConnectionSuccess={handleConnectionSuccess}
      />

      {/* Modal de detalles de capacitación */}
      <TrainingDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        training={selectedTraining}
        selectedUsers={selectedUsers}
        onAssignTraining={handleAssignTraining}
      />

    </div>
  );
}