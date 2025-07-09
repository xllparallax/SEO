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
import { useTrainingAssignment } from '../../../../../restaurants/hooks/use-trainigs';
import { AlertNotification, SuccessNotification } from '../../../../../components/ui/alerts';
import { Section } from '../../../../../components/ui/section';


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
  const [isMobileView, setIsMobileView] = useState(false)

  const [selectedUsers, setSelectedUsers] = useState<User[]>([])
  const [selectedTraining, setSelectedTraining] = useState<Training | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { assignTraining } = useTrainingAssignment();

  const handleOpenQR = () => setIsOpenQR(true);
  const handleCloseQR = () => setIsOpenQR(false);

  useEffect(() => {
    const checkMobileView = () => {
      setIsMobileView(window.innerWidth < 1024)
    }

    checkMobileView()
    window.addEventListener('resize', checkMobileView)
    return () => window.removeEventListener('resize', checkMobileView)
  }, [])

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
      <div className='bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 lg:p-12'>
        <div className='text-center'>
          <div className="w-12 h-12 lg:w-16 lg:h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <CircleX className='w-6 h-6 lg:w-10 lg:h-10 text-indigo-600 dark:text-indigo-400' />
          </div>
          <h3 className='text-base lg:text-lg font-semibold text-gray-900 dark:text-white mb-2'>
            Sin conexión asignada
          </h3>
          <p className="text-sm lg:text-base text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
            Crea una conexión para comenzar a enviar capacitaciones y gestionar usuarios
          </p>
        </div>
      </div>
    )
  }

  const renderAsyncConnection = () => {
    return (
      <div className='bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 lg:p-6 border border-gray-200 dark:border-gray-700'>
        <div className='mb-6'>
          <h1 className='text-base lg:text-lg font-semibold dark:text-white mb-4'>Tus conexiones</h1>

          {/* Tabla responsive */}
          <div className='overflow-x-auto'>
            <table className='w-full text-sm'>
              <thead className='text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-600'>
                <tr>
                  <th className='py-3 font-medium'>Nombre de la conexión</th>
                  <th className='py-3 font-medium'>Estado</th>
                  <th className='py-3 font-medium'>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr className='border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'>
                  <td className='py-4 text-sm font-medium dark:text-white'>Connection Test</td>
                  <td className='py-4'>
                    <Badge variant='error'>
                      DISCONNECTED
                    </Badge>
                  </td>
                  <td className='py-4'>
                    <div className='flex flex-row gap-3'>
                      <button
                        onClick={handleOpenQR}
                        className='p-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white focus:outline-none rounded-md hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors'
                        title="Ver código QR"
                      >
                        <QrCode className='w-4 h-4' />
                      </button>
                      <button
                        className='p-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 focus:outline-none rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors'
                        title="Eliminar conexión"
                      >
                        <Trash2 className='w-4 h-4' />
                      </button>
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
    <Section>
      <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-xl lg:text-2xl font-semibold text-black dark:text-white">WhatsTrigger</h1>
            <p className="text-sm lg:text-base text-gray-600 dark:text-gray-400">
              Gestiona tus conexiones y envíos de capacitaciones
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

        <div className={`grid grid-cols-1 ${isMobileView ? 'gap-4' : 'lg:grid-cols-2 gap-6 min-h-[600px] items-stretch'}`}>
          {/* Filtro de usuarios */}
          <div className={`${isMobileView ? 'order-1' : ''}`}>
            <UserFilter
              organizationId={ORGANIZATION_ID || ''}
              onUsersSelected={handleUsersSelected}
            />
          </div>

          {/* Lista de capacitaciones */}
          <div className={`${isMobileView ? 'order-2' : ''}`}>
            <TrainingList
              onSelectTraining={handleSelectTraining}
              organizationId={ORGANIZATION_ID || ''}
            />
          </div>
        </div>

        {/* Resumen de selección en móvil */}
        {isMobileView && (selectedUsers.length > 0 || selectedTraining) && (
          <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4 border border-indigo-200 dark:border-indigo-700">
            <h3 className="font-medium text-indigo-900 dark:text-indigo-300 mb-2">Resumen de Selección</h3>
            <div className="text-sm text-indigo-800 dark:text-indigo-200 space-y-1">
              <p>Usuarios seleccionados: {selectedUsers.length}</p>
              {selectedTraining && <p>Capacitación: {selectedTraining.title}</p>}
            </div>
          </div>
        )}

        {/* Crear nueva conexion */}
        {createNewConnection && (
          <Modal
            open={createNewConnection}
            onClose={() => setCreateNewConnection(false)}
            className='w-full max-w-md mx-4 dark:bg-gray-800'
          >
            <Card>
              <CardHeader>
                <h1 className='font-semibold text-sm lg:text-base'>Nueva conexión WhatsApp</h1>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                    Nombre de la conexión
                  </label>
                  <InputText
                    placeholder="WhatsApp Principal"
                    className='dark:bg-gray-700 dark:text-white dark:border-gray-600 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder-gray-400'
                  />
                </div>
                <div className='flex gap-2 justify-end'>
                  <Button
                    variant="outline"
                    onClick={() => setCreateNewConnection(false)}
                    className='px-3 py-2 text-sm dark:bg-gray-600 dark:text-white dark:border-gray-500'
                  >
                    Cancelar
                  </Button>
                  <Button
                    onClick={createConnection}
                    disabled={creating}
                    className='px-3 py-2 text-sm'
                  >
                    {creating ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Creando...
                      </>
                    ) : (
                      'Crear'
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Modal>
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
    </Section>
  );
}