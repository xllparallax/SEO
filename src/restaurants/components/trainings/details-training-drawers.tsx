import React from 'react'
import { Module, ModuleWithData, Training } from '../../../types'
import { Brain, ReceiptText, GraduationCap, Lightbulb, Box, PersonStanding, Book } from 'lucide-react'

interface DetailsTrainingDrawerProps {
  isOpen: boolean
  onClose: () => void
  training: Training | null
}

function isModuleWithData(module: Module): module is ModuleWithData {
  return 'content' in module;
}

const DetailsTrainingDrawer: React.FC<DetailsTrainingDrawerProps> = ({
  isOpen,
  onClose,
  training
}) => {
  if (!training) return null;
  const module = training.modules?.[0];
  const moduleContent = module && isModuleWithData(module)
    ? module.content.content
    : null;

  const totalModulos = moduleContent?.modulos
    ? Object.keys(moduleContent.modulos).length
    : 0;
  const preguntasPorModulo: Record<string, number> = {};

  if (moduleContent?.modulos) {
    for (const [moduloKey, modulo] of Object.entries(moduleContent.modulos)) {
      const preguntas = (modulo as any).evaluacion?.preguntas;
      preguntasPorModulo[moduloKey] = Array.isArray(preguntas) ? preguntas.length : 0;
    }
  }

  let totalPreguntas = 0;

  if (moduleContent?.modulos) {
    for (const modulo of Object.values(moduleContent.modulos)) {
      const preguntas = (modulo as any).evaluacion?.preguntas;
      if (Array.isArray(preguntas)) {
        totalPreguntas += preguntas.length;
      }
    }
  }



  return (
    <>
      {/* Overlay con fondo borroso */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/15 backdrop-blur-xs z-30"
        ></div>
      )}

      {/* Panel lateral */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`fixed inset-y-0 right-0 w-full md:w-[860px] bg-gray-50 shadow-lg transform transition-transform duration-300 z-40 overflow-y-auto ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Encabezado */}
        <div className="sticky top-0 bg-white shadow-sm z-10">
          <div className="flex p-4 items-center justify-start gap-2">
            <h2 className="flex text-[13px] text-gray-600 gap-2 items-center">
              <div className="flex items-center justify-center w-6 h-6 rounded-lg bg-purple-100">
                <ReceiptText size={14} className="text-purple-500" />
              </div>
              Detalles
            </h2>
          </div>
        </div>

        <div className='p-4'>
          {/* Contenido principal */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">

              {/* Información de la capacitación */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="rounded-md bg-indigo-600 px-3 py-1 text-[10px] font-medium text-white">
                    Capacitacion
                  </span>

                  <div className="flex items-center gap-2 text-[13px] font-medium text-gray-700">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100">
                      <Brain size={14} className="text-green-500" />
                    </div>
                    {moduleContent?.nivel || 'NaN'}
                  </div>
                </div>

                <h3 className="text-sm font-semibold text-gray-900 mb-2">
                  {moduleContent?.titulo_curso || 'Capacitación de recomendar bebidas especiales'}
                </h3>

                <p className="text-gray-600 mb-6 text-[13px]">
                  {moduleContent?.descripcion_general || 'Desarrolla la capacidad para recomendar una bebida puntual que acompañe su plato al comensal.'}
                </p>

                <div className="flex justify-between items-center text-gray-500 border-t pt-4">
                  <div>
                    <p className="text-xs font-medium text-gray-700">Duración estimada</p>
                    <p className='text-[12px]'>{moduleContent?.duracion_estimada || 'NaN'}</p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-gray-700">Creado por</p>
                    <p className='text-[12px]'>{training.createdBy || 'NaN'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className='bg-white rounded-xl shadow-sm overflow-hidden mb-6'>
              <div className='p-6'>
                <div className="flex items-center gap-2 text-[13px] font-medium text-gray-700">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-yellow-100">
                    <Lightbulb size={14} className="text-yellow-500" />
                  </div>
                  Sugerencia de mejora
                </div>

                <div className='mb-2 mt-2'>
                  <h6 className='text-[13px] font-light text-gray-900'>
                    <span className="text-indigo-500 font-bold mr-2">•</span>
                    {moduleContent?.sugerencias_mejora || 'NaN'}
                  </h6>
                </div>

                <div className='border-t mt-5'>
                  <div className="flex items-center gap-2 text-[13px] font-medium text-gray-700 mt-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-yellow-100">
                      <Book size={14} className="text-yellow-500" />
                    </div>
                    Modulos
                  </div>

                  <div className='mb-2 mt-2'>
                    <h6 className='text-[13px] font-light text-gray-900'>
                      <span className="text-indigo-500 font-bold mr-2">•</span>
                      Total de modulos: <span className='font-semibold'>{totalModulos}</span>
                    </h6>
                  </div>
                  <div className='mb-2 mt-2'>
                    {/* <ul className="list-disc ml-4">
                    {Object.entries(preguntasPorModulo).map(([moduloKey, count]) => (
                      <li key={moduloKey} className="text-sm text-gray-700">
                        {moduloKey}: {count} preguntas
                      </li>
                    ))}
                  </ul> */}
                    <h6 className='text-[13px] font-light text-gray-900'>
                      <span className="text-indigo-500 font-bold mr-2">•</span>
                      Total de preguntas: <span className='font-semibold'>{totalPreguntas}</span>
                    </h6>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Sección de mejoras/objetivos */}
          <div className='max-w-4xl mx-auto'>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="mb-4">

                  <div className='flex items-center gap-2 text-[13px] font-medium text-gray-700'>
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100">
                      {/* <Brain size={14} className="text-green-500" /> */}
                      <GraduationCap size={14} className="text-green-500" />
                    </div>
                    Obetivos de aprendizaje
                  </div>
                </div>

                <ul className="space-y-3 text-gray-600">
                  {moduleContent?.objetivos_aprendizaje?.length > 0 ? (
                    moduleContent?.objetivos_aprendizaje.map((objetivo: string, idx: number) => (
                      <li key={idx} className="flex items-center justify-start gap-2">
                        <span className="text-indigo-500 font-bold">•</span>
                        <span className='flex text-[13px]'>{objetivo}</span>
                      </li>
                    ))
                  ) : (
                    <>
                      <li>no data</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </div>

          <div className='max-w-4xl mx-auto mt-4'>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="py-2">
                  <div className='flex items-center gap-2 text-[13px] font-medium text-gray-700'>
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100">
                      {/* <Brain size={14} className="text-green-500" /> */}
                      <Box size={14} className="text-indigo-500" />
                    </div>
                    <span className='font-light'>Versión {' '}
                      <span>{moduleContent?.version}</span>
                    </span>
                  </div>
                </div>
                <div className="py-2">
                  <div className='flex items-center gap-2 text-[13px] font-medium text-gray-700'>
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100">
                      <PersonStanding size={14} className="text-indigo-500" />
                    </div>
                    <span className='font-light'>Dirigido a {' '}
                      <span>{moduleContent?.dirigido_a}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default DetailsTrainingDrawer