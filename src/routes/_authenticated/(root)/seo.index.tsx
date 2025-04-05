/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { createFileRoute, useLoaderData } from '@tanstack/react-router'
import { CheckCircle, Search, Star } from 'lucide-react'
import { http } from '../../../http'

export const Route = createFileRoute('/_authenticated/(root)/seo/')({
  component: SEOPage,
  loader: async () => {
    const response = await http('/automations/seo')

    return response[0]
  },
})

function SEOPage() {
  return (
    <div className="h-full rounded-xl p-6">
      <div className="h-full flex flex-col justify-between bg-white rounded-lg p-6 shadow-sm">
        <div>
          <div>
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mr-4">
                <Search size={28} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">SEO</h2>
            </div>

            <p className="text-gray-600 mb-6">
              Utiliza nuestra tecnología de IA para mejorar el posicionamiento
              de tu sitio web en los motores de búsqueda. Obtén recomendaciones
              personalizadas basadas en análisis avanzados de datos.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
              <h3 className="font-medium text-lg mb-3 flex items-center">
                <CheckCircle size={18} className="mr-2 text-blue-600" />
                Análisis de palabras clave
              </h3>
              <p className="text-gray-600 text-sm">
                Identifica las palabras clave más relevantes para tu negocio y
                descubre oportunidades para mejorar tu posicionamiento.
              </p>
              <button className="mt-4 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">
                Iniciar análisis
              </button>
            </div>

            <div className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
              <h3 className="font-medium text-lg mb-3 flex items-center">
                <CheckCircle size={18} className="mr-2 text-blue-600" />
                Optimización de contenido
              </h3>
              <p className="text-gray-600 text-sm">
                Recibe sugerencias para mejorar tu contenido existente y crear
                nuevo contenido optimizado para SEO.
              </p>
              <button className="mt-4 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">
                Optimizar contenido
              </button>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-4 flex items-start">
          <div className="text-blue-600 mt-1 mr-3">
            <Star size={20} />
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-1">
              Consejo profesional
            </h4>
            <p className="text-sm text-blue-700">
              Para mejores resultados, comienza por optimizar las páginas con
              mayor potencial de conversión. Nuestra IA puede ayudarte a
              identificarlas.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// function Catalog() {
//   const service = useLoaderData({ from: "/_authenticated/_root/seo/" });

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
//                   <LayoutGrid className="w-4 h-4" />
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
