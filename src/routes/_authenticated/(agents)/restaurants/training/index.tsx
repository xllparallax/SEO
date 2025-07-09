import { createFileRoute } from '@tanstack/react-router'
// import restLoading from '../../../../../../public/restaurants-loading.svg'
import { useState } from 'react';
import { useAuth } from "../../../../../context/auth"
import { Button } from '../../../../../components/ui/button';
import { Modal } from '../../../../../components/ui/modal';
import { ParticipantForm } from '../../../../../components/restaurants/FormsParticipant';
import { TrainingForm } from '../../../../../components/restaurants/FormsTraining';
import { Training } from '../../../../../types';
import { getAllTraining } from '../../../../../restaurants/hooks/use-get-training';
import DetailsTrainingDrawer from '../../../../../restaurants/components/trainings/details-training-drawers';
import { FilterByDate } from '../../../../../restaurants/components/trainings/filter-by-date';
import { FilterByDatetime } from '../../../../../restaurants/components/trainings/filter-by-datetime';
import { FilterByTitle } from '../../../../../restaurants/components/trainings/filter-by-tiltle';
import { FilePlus2, UserPlus2, Loader2 } from 'lucide-react';
import { RenderPersonalTraining } from '../../../../../restaurants/trainings/renderPersonalTraining';
import { RenderModuleTraining } from '../../../../../restaurants/trainings/renderModuleTraining';
import { RenderResultsTraining } from '../../../../../restaurants/trainings/renderResultTraining';
import { Section } from '../../../../../components/ui/section';

export const Route = createFileRoute(
  '/_authenticated/(agents)/restaurants/training/',
)({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: authData } = useAuth()
  const ORGANIZATION_ID = authData?.session?.activeOrganizationId || undefined;
  const USER_ID = authData?.session?.userId || undefined;

  const [modalType, setModalType] = useState<'participant' | 'training' | null>(null);
  const { data: trainingsData, isLoading, error } = getAllTraining(ORGANIZATION_ID || '')
  const [isDetailTrainingOpen, setIsDetailTrainingOpen] = useState<boolean>(false)
  const [selectedTraining, setSelectedTraining] = useState<Training | null>(null)
  const [activeTab, setActiveTab] = useState<'trainings' | 'personal' | 'questionnaires' | 'results'>('trainings')
  const [filterType, setFilterType] = useState('') // <typeof filterTypes[0] | null>(null)

  const getStatusName = (value: string) => {
    switch (value) {
      case 'draft':
        return 'Sin publicar'
      case 'active':
        return 'Publicado'
      case 'completed':
        return 'Finalizado'
      default:
        return 'Vacio'
    }
  }

  const openModal = (type: 'participant' | 'training') => {
    setModalType(type);
  }

  const filterTypes = [
    { value: 'date', label: 'Fecha' },
    { value: 'datetime', label: 'Fecha y hora' },
    { value: 'title_training', label: 'Nombre de la capacitación' },
  ];

  const closeModal = () => {
    setModalType(null);
  }

  const handleDetailTraining = (training: Training) => {
    // const hasNoDataModule = !training.modules?.[0] || Object.keys(training.modules[0]).length === 0;
    setSelectedTraining(training)
    setIsDetailTrainingOpen(true)
  }

  const isTrainingModuleInvalid = (training: Training) => {
    return (
      training.modules?.length === 1 &&
      typeof training.modules[0] === 'object' &&
      'notFound' in training.modules[0]
    );
  };

  const renderTrainings = () => {
    if (isLoading) {
      return <div className="text-center py-8 dark:text-white">Cargando capacitaciones...</div>
    }

    if (error) {
      return <div className="text-center py-8 text-red-500 dark:text-red-200">Error al cargar capacitaciones</div>
    }

    if (!trainingsData || trainingsData.length === 0) {
      return (
        <div className="text-center py-8 text-gray-500">
          No hay capacitaciones disponibles
        </div>
      )
    }

    return (
      <div>
        <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-4 px-4 py-2'>
          <h4 className='text-lg font-semibold dark:text-white'>Lista de capacitaciones</h4>

          <div className='flex flex-col sm:flex-row gap-2 w-full sm:w-auto'>
            <select
              value={filterType}
              onChange={(c) => setFilterType(c.target.value)}
              className='w-full sm:w-[200px] bg-white text-sm text-gray-800 rounded-2xl px-3 py-2 pr-10 shadow-sm dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
            >
              <option value="">Selecciona un filtro</option>
              {filterTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>

            <div className='w-full sm:w-auto'>
              {filterType === 'date' && <FilterByDate />}
              {filterType === 'datetime' && <FilterByDatetime />}
              {filterType === 'title_training' && <FilterByTitle />}
            </div>

            <Button
              variant='outline'
              className="flex justify-center items-center px-2 py-1.5 text-xs lg:text-sm dark:bg-indigo-600 dark:text-gray-300 w-full sm:w-auto text-center"
              disabled={!filterType}
            >
              Aplicar filtros
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trainingsData.data.map((training: Training) => {
            const isInvalid = isTrainingModuleInvalid(training);

            return (
              <div key={training.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 hover:shadow-md dark:shadow-gray-600 transition-shadow">
                <h3 className="font-semibold mb-2 dark:text-white">{training.titleTraining}</h3>
                <p className="text-[12px] text-gray-600 dark:text-gray-300 mb-2">{training.typeTraining}</p>
                <p className="text-[13px] dark:text-gray-300">{training.descriptionTraining}</p>
                <div className="mt-4 flex justify-between items-end">
                  <div className='flex flex-row justify-between items-center gap-8'>
                    <div className='flex flex-col gap-2'>
                      <h6 className='text-xs font-semibold dark:text-white'>Publicado en</h6>
                      <span className='flex text-xs py-1 dark:text-white'>{new Date(training.createdAt).toLocaleDateString([], { day: '2-digit', month: '2-digit', year: 'numeric' })}</span>
                    </div>
                    {/* <div className='flex flex-col gap-2'>
                  <h6 className='text-xs font-semibold'>Creado por</h6>
                  <span className='flex text-xs py-1'>{training.createdBy}</span>
                </div> */}
                    <div className='flex flex-col gap-2'>
                      <h6 className='text-xs font-semibold dark:text-white'>Estado</h6>
                      <span className={`text-xs px-2 py-1 rounded ${training.status === 'active' ? 'bg-green-100 text-green-800' :
                        training.status === 'draft' ? 'bg-gray-100 text-gray-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                        {getStatusName(training.status)}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="px-2 py-1.5 text-xs flex items-center gap-2 dark:bg-indigo-600 dark:text-white "
                    onClick={() => handleDetailTraining(training)}
                    disabled={isInvalid}
                  >
                    {isInvalid ? (
                      <>
                        <div className='flex flex-row gap-2'>
                          <Loader2 className="animate-spin w-4 h-4" />
                          Generando...
                        </div>
                      </>
                    ) : (
                      'Detalles'
                    )}
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <Section>
      <div className='p-6 flex-1 flex flex-col h-full overflow-y-auto gap-4'>
        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6'>
          <div>
            <h1 className='text-2xl font-semibold text-black dark:text-white'>Capacitaciones</h1>
            <p className="text-light dark:text-gray-400">Gestiona y crea tus propias capacitaciones</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              icon={<UserPlus2 size={14} />}
              onClick={() => openModal('participant')}
              className='w-full sm:w-auto px-2 py-1.5 dark:bg-indigo-600 dark:text-white'
            >
              Agregar personal
            </Button>
            <Button
              variant="default"
              icon={<FilePlus2 size={14} />}
              onClick={() => openModal('training')}
              className='w-full sm:w-auto px-2 py-1.5'
            >
              Crear capacitación
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="w-full mb-6">
          {/* Tabs para desktop */}
          <div className="hidden sm:flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
            {[
              { key: 'trainings', label: 'Capacitaciones' },
              { key: 'personal', label: 'Personal' },
              { key: 'questionnaires', label: 'Cuestionarios' },
              { key: 'results', label: 'Resultados' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`py-2 px-4 lg:px-6 text-sm font-medium flex-1 rounded-lg transition-all duration-200
                  ${activeTab === tab.key
                    ? 'bg-white dark:bg-gray-700 shadow-sm text-indigo-600 dark:text-indigo-400'
                    : 'text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-100'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tabs para móvil - dropdown */}
          <div className="sm:hidden">
            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value as typeof activeTab)}
              className={`
                w-full rounded-lg px-4 py-3 text-sm border transition-all duration-200 focus:outline-none focus:ring-2
                ${activeTab === 'trainings' && 'bg-white dark:bg-gray-700 text-black dark:text-gray-300 border-gray-300 dark:border-gray-600 focus:ring-indigo-500'}
                ${activeTab === 'personal' && 'bg-white dark:bg-gray-700 text-black dark:text-gray-300 border-gray-300 dark:border-gray-600 focus:ring-indigo-500'}
                ${activeTab === 'questionnaires' && 'bg-white dark:bg-gray-700 text-black dark:text-gray-300 border-gray-300 dark:border-gray-600 focus:ring-indigo-500'}
                ${activeTab === 'results' && 'bg-white dark:bg-gray-700 text-black dark:text-gray-300 border-gray-300 dark:border-gray-600 focus:ring-indigo-500'}
              `}
            >
              <option value="trainings">Capacitaciones</option>
              <option value="personal">Personal</option>
              <option value="questionnaires">Cuestionarios</option>
              <option value="results">Resultados</option>
            </select>
          </div>

        </div>

        {/* Contenido de las pestañas */}
        <div className="flex-1">
          {activeTab === 'trainings' && renderTrainings()}
          {activeTab === 'personal' && <RenderPersonalTraining organizationId={ORGANIZATION_ID || ''} />}
          {activeTab === 'questionnaires' && <RenderModuleTraining trainingData={trainingsData?.data} />}
          {activeTab === 'results' && <RenderResultsTraining organizationId={ORGANIZATION_ID || ''} trainingsData={trainingsData?.data} />}
        </div>

        {/* Modal - Agregar personal */}
        {modalType === 'participant' && ORGANIZATION_ID && (
          <Modal
            open={true}
            onClose={closeModal}
            className='max-w-3xl p-6 dark:bg-gray-900'
          >
            <div className='pt-6'>
              <h3 className='text-lg font-medium text-black mb-4 dark:text-white'>Agregar personal</h3>
            </div>
            <ParticipantForm
              organizationId={ORGANIZATION_ID}
              onSuccess={closeModal}
            />
          </Modal>
        )}

        {/* Modal - Crear capacitación */}
        {modalType === 'training' && ORGANIZATION_ID && (
          <Modal
            open={true}
            onClose={closeModal}
            className='max-w-3xl p-6 dark:bg-gray-900'
          >
            <div className='pt-6'>
              <h3 className='text-lg font-medium text-black mb-4 dark:text-white'>Crea una nueva capacitación</h3>
            </div>

            <TrainingForm
              organizationId={ORGANIZATION_ID}
              userId={USER_ID || ''}
              onSuccess={closeModal}
            />
          </Modal>
        )}

        <DetailsTrainingDrawer
          isOpen={isDetailTrainingOpen}
          onClose={() => setIsDetailTrainingOpen(false)}
          training={selectedTraining}
        />
      </div>
    </Section>
  )
}