/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
// import { Link } from "@tanstack/react-router";
// import { ChevronRight } from "lucide-react";
// import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from '@tanstack/react-router'
import { CheckCircle, Star, Users } from 'lucide-react'
import { http } from '../../../http'

export const Route = createFileRoute('/_authenticated/(root)/agents/')({
  component: AgentesPage,

  loader: async () => {
    const response = await http('/automations/agents')

    return response[0]
  },
})

function AgentesPage() {
  return (
    <div className="h-full rounded-xl p-6">
      <div className="h-full flex flex-col justify-between bg-white rounded-lg p-6 shadow-sm">
        <div>
          <div>
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600 mr-4">
                <Users size={28} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Agentes</h2>
            </div>

            <p className="text-gray-600 mb-6">
              Crea asistentes virtuales inteligentes que puedan interactuar con
              tus clientes de manera natural y eficiente. Automatiza tareas
              repetitivas y mejora la experiencia de tus usuarios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
              <h3 className="font-medium text-lg mb-3 flex items-center">
                <CheckCircle size={18} className="mr-2 text-purple-600" />
                Chatbots personalizados
              </h3>
              <p className="text-gray-600 text-sm">
                Diseña chatbots que respondan a las necesidades específicas de
                tu negocio, con personalidad y conocimientos adaptados.
              </p>
              <button className="mt-4 px-4 py-2 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-100 transition-colors">
                Crear chatbot
              </button>
            </div>

            <div className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
              <h3 className="font-medium text-lg mb-3 flex items-center">
                <CheckCircle size={18} className="mr-2 text-purple-600" />
                Asistentes de venta
              </h3>
              <p className="text-gray-600 text-sm">
                Aumenta tus conversiones con asistentes que guían a los usuarios
                a través del proceso de compra y resuelven sus dudas.
              </p>
              <button className="mt-4 px-4 py-2 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-100 transition-colors">
                Configurar asistente
              </button>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 rounded-lg p-4 flex items-start">
          <div className="text-purple-600 mt-1 mr-3">
            <Star size={20} />
          </div>
          <div>
            <h4 className="font-medium text-purple-800 mb-1">
              Consejo profesional
            </h4>
            <p className="text-sm text-purple-700">
              Entrena a tus agentes con preguntas frecuentes reales de tus
              clientes para mejorar la precisión y relevancia de sus respuestas.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// function Catalog() {
//   const service = useLoaderData({ from: "/_authenticated/_root/agents/" });

//   return (
//     <div className="p-6">
//       <div className="space-y-10">
//         <div className="mb-5 flex flex-col">
//           <div className="flex">
//             <span className="flex items-center justify-center w-8 h-8 rounded-full mr-3 bg-blue-50 text-blue-600">
//               <Search />
//             </span>
//             <h2 className="text-xl font-medium text-gray-800">
//               {service?.serviceName.toLowerCase()}
//             </h2>
//           </div>
//           <p>
//             Optimiza tu contenido y mejora el posicionamiento de tu negocio en
//             los buscadores.
//           </p>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {service?.automations?.map((automation: any) => (
//             <Link
//               key={automation.id}
//               //@ts-ignore
//               to={`/${automation.slug}`}
//               className="flex flex-col justify-evenly border-2 bg-white border-gray-200 p-4 hover:border-gray-300 transition-colors rounded-xl"
//             >
//               <div className="flex items-center mb-2">
//                 <span className="text-blue-600 mr-2 p-2 rounded bg-blue-50">
//                   <LineChart className="w-4 h-4" />
//                 </span>
//                 <h3 className="font-medium text-gray-800">{automation.name}</h3>
//               </div>
//               <p className="text-xs text-gray-600 mb-3">
//                 {automation.description}
//               </p>
//               <div className="flex justify-between items-center">
//                 <span className="text-xs text-gray-500">{automation.name}</span>
//                 <span className="text-xs text-blue-600 hover:text-blue-800 flex items-center">
//                   Usar <ChevronRight className="w-3 h-3 ml-1" />
//                 </span>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
