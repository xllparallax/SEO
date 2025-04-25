// import { createFileRoute, redirect } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import {
  BarChart,
  Building,
  ChevronRight,
  Clock,
  CreditCard,
  Database,
  FileText,
  Mail,
  MoreHorizontal,
  Server,
  Shield,
  TrendingUp,
  UserPlus,
  Users,
  UsersIcon,
} from "lucide-react";
import { useState } from "react";
// import { userQueryOptions } from "../../../../../lib/api";

export const Route = createFileRoute("/_authenticated/(root)/admin/")({
  // beforeLoad: async ({ context }) => {
  //   const queryClient = context.queryClient;
  //   try {
  //     const data = await queryClient.fetchQuery(userQueryOptions);
  //     if (!data) {
  //       throw new Error("User not found");
  //     }

  //     if (data.user.role !== "admin") {
  //       throw redirect({ to: "/" });
  //     }
  //   } catch (error) {
  //     console.log({ error });
  //     throw redirect({ to: "/login" });
  //   }
  // },
  component: RouteComponent,
});

function RouteComponent() {
  // const [activeAdminTab, setActiveAdminTab] = useState("dashboard");
  // const [showOrgModal, setShowOrgModal] = useState(false);
  // const [showInviteModal, setShowInviteModal] = useState(false);

  // // Datos de ejemplo para usuarios
  // const [users] = useState([
  //   {
  //     id: 1,
  //     name: "Ana Martínez",
  //     email: "ana@example.com",
  //     role: "Admin",
  //     organization: "Marketing Digital SL",
  //     online: true,
  //     avatar: "AM",
  //   },
  //   {
  //     id: 2,
  //     name: "Carlos López",
  //     email: "carlos@example.com",
  //     role: "Editor",
  //     organization: "Marketing Digital SL",
  //     online: true,
  //     avatar: "CL",
  //   },
  //   {
  //     id: 3,
  //     name: "Elena Ruiz",
  //     email: "elena@example.com",
  //     role: "Viewer",
  //     organization: "E-commerce Solutions",
  //     online: false,
  //     avatar: "ER",
  //   },
  //   {
  //     id: 4,
  //     name: "Miguel Torres",
  //     email: "miguel@example.com",
  //     role: "Editor",
  //     organization: "E-commerce Solutions",
  //     online: false,
  //     avatar: "MT",
  //   },
  //   {
  //     id: 5,
  //     name: "Laura García",
  //     email: "laura@example.com",
  //     role: "Admin",
  //     organization: "Tech Innovations",
  //     online: true,
  //     avatar: "LG",
  //   },
  // ]);

  // // Datos de ejemplo para organizaciones
  // const [organizations] = useState([
  //   {
  //     id: 1,
  //     name: "Marketing Digital SL",
  //     members: 12,
  //     credits: 2500,
  //     projects: 8,
  //   },
  //   {
  //     id: 2,
  //     name: "E-commerce Solutions",
  //     members: 8,
  //     credits: 1200,
  //     projects: 5,
  //   },
  //   {
  //     id: 3,
  //     name: "Tech Innovations",
  //     members: 15,
  //     credits: 3000,
  //     projects: 12,
  //   },
  // ]);

  return (
    <div
      className="w-full h-full overflow-y-auto"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="h-full w-full flex flex-col gap-8 items-start justify-start p-10">
        <div className="flex flex-col items-start justify-between space-y-2 md:flex-row md:items-center md:space-y-0">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-gray-700">
              Panel de Administración
            </h1>
            <p className="text-xs text-neutral-500">
              Bienvenido al panel de administración. Aquí puedes gestionar
              usuarios, organizaciones y realizar un seguimiento de las métricas
              clave de tu sistema.
            </p>
          </div>
        </div>
      </div>
    </div>
    // <div className="mb-10">
    //   <div className="mb-4 flex items-center justify-between">
    //     <h2 className="text-xl font-bold text-gray-800 flex items-center">
    //       <Shield size={20} className="mr-2 text-indigo-600" />
    //       Panel de Administración
    //     </h2>

    //     <div className="bg-white rounded-lg shadow-sm border border-gray-200 flex overflow-hidden">
    //       <button
    //         onClick={() => setActiveAdminTab("dashboard")}
    //         className={`px-4 py-2 text-sm font-medium ${activeAdminTab === "dashboard" ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50"}`}
    //       >
    //         Dashboard
    //       </button>
    //       <button
    //         onClick={() => setActiveAdminTab("users")}
    //         className={`px-4 py-2 text-sm font-medium ${activeAdminTab === "users" ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50"}`}
    //       >
    //         Usuarios
    //       </button>
    //       <button
    //         onClick={() => setActiveAdminTab("organizations")}
    //         className={`px-4 py-2 text-sm font-medium ${activeAdminTab === "organizations" ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50"}`}
    //       >
    //         Organizaciones
    //       </button>
    //     </div>
    //   </div>

    //   {/* Dashboard Panel */}
    //   {activeAdminTab === "dashboard" && (
    //     <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
    //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
    //         <div className="border border-gray-100 rounded-lg p-4 hover:shadow-sm transition-shadow group">
    //           <div className="flex justify-between items-center mb-4">
    //             <h3 className="font-medium">Usuarios totales</h3>
    //             <span className="text-2xl font-bold group-hover:text-blue-600 transition-colors">
    //               247
    //             </span>
    //           </div>
    //           <div className="w-full bg-gray-100 h-2 mb-2 rounded-full overflow-hidden">
    //             <div className="bg-blue-500 h-2 w-3/4 group-hover:w-4/5 transition-all duration-500 rounded-full"></div>
    //           </div>
    //           <p className="text-sm text-gray-500 flex items-center">
    //             <TrendingUp size={14} className="mr-1 text-green-500" />
    //             +12% desde el mes pasado
    //           </p>
    //         </div>

    //         <div className="border border-gray-100 rounded-lg p-4 hover:shadow-sm transition-shadow group">
    //           <div className="flex justify-between items-center mb-4">
    //             <h3 className="font-medium">Créditos asignados</h3>
    //             <span className="text-2xl font-bold group-hover:text-green-600 transition-colors">
    //               12,540
    //             </span>
    //           </div>
    //           <div className="w-full bg-gray-100 h-2 mb-2 rounded-full overflow-hidden">
    //             <div className="bg-green-500 h-2 w-1/2 group-hover:w-3/5 transition-all duration-500 rounded-full"></div>
    //           </div>
    //           <p className="text-sm text-gray-500 flex items-center">
    //             <TrendingUp size={14} className="mr-1 text-green-500" />
    //             +5% desde el mes pasado
    //           </p>
    //         </div>

    //         <div className="border border-gray-100 rounded-lg p-4 hover:shadow-sm transition-shadow group">
    //           <div className="flex justify-between items-center mb-4">
    //             <h3 className="font-medium">Proyectos activos</h3>
    //             <span className="text-2xl font-bold group-hover:text-purple-600 transition-colors">
    //               89
    //             </span>
    //           </div>
    //           <div className="w-full bg-gray-100 h-2 mb-2 rounded-full overflow-hidden">
    //             <div className="bg-purple-500 h-2 w-2/3 group-hover:w-3/4 transition-all duration-500 rounded-full"></div>
    //           </div>
    //           <p className="text-sm text-gray-500 flex items-center">
    //             <TrendingUp size={14} className="mr-1 text-green-500" />
    //             +8% desde el mes pasado
    //           </p>
    //         </div>
    //       </div>

    //       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    //         <div className="border border-gray-100 rounded-lg p-4 hover:shadow-sm transition-shadow">
    //           <h3 className="font-medium mb-4 flex items-center">
    //             <Server size={18} className="mr-2 text-gray-600" />
    //             Acciones rápidas
    //           </h3>
    //           <div className="space-y-2">
    //             <button className="w-full py-2 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium text-left flex items-center justify-between group">
    //               <div className="flex items-center">
    //                 <Shield
    //                   size={16}
    //                   className="mr-2 group-hover:scale-110 transition-transform"
    //                 />
    //                 Gestionar permisos de usuarios
    //               </div>
    //               <ChevronRight
    //                 size={16}
    //                 className="text-indigo-400 group-hover:translate-x-1 transition-transform"
    //               />
    //             </button>
    //             <button className="w-full py-2 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium text-left flex items-center justify-between group">
    //               <div className="flex items-center">
    //                 <Database
    //                   size={16}
    //                   className="mr-2 group-hover:scale-110 transition-transform"
    //                 />
    //                 Ver registros del sistema
    //               </div>
    //               <ChevronRight
    //                 size={16}
    //                 className="text-indigo-400 group-hover:translate-x-1 transition-transform"
    //               />
    //             </button>
    //             <button className="w-full py-2 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium text-left flex items-center justify-between group">
    //               <div className="flex items-center">
    //                 <BarChart
    //                   size={16}
    //                   className="mr-2 group-hover:scale-110 transition-transform"
    //                 />
    //                 Descargar informes de uso
    //               </div>
    //               <ChevronRight
    //                 size={16}
    //                 className="text-indigo-400 group-hover:translate-x-1 transition-transform"
    //               />
    //             </button>
    //           </div>
    //         </div>

    //         <div className="border border-gray-100 rounded-lg p-4 hover:shadow-sm transition-shadow">
    //           <h3 className="font-medium mb-4 flex items-center">
    //             <Clock size={18} className="mr-2 text-gray-600" />
    //             Actividad reciente
    //           </h3>
    //           <div className="space-y-3">
    //             <div className="flex items-start group">
    //               <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0 group-hover:scale-105 transition-transform">
    //                 <UsersIcon size={14} />
    //               </div>
    //               <div className="ml-3">
    //                 <p className="text-sm font-medium group-hover:text-blue-600 transition-colors">
    //                   Nuevo usuario registrado
    //                 </p>
    //                 <p className="text-xs text-gray-500">Hace 3 horas</p>
    //               </div>
    //             </div>
    //             <div className="flex items-start group">
    //               <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0 group-hover:scale-105 transition-transform">
    //                 <CreditCard size={14} />
    //               </div>
    //               <div className="ml-3">
    //                 <p className="text-sm font-medium group-hover:text-green-600 transition-colors">
    //                   Compra de 500 créditos
    //                 </p>
    //                 <p className="text-xs text-gray-500">Hace 5 horas</p>
    //               </div>
    //             </div>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   )}

    //   {/* Users Panel */}
    //   {activeAdminTab === "users" && (
    //     <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
    //       <div className="flex justify-between items-center mb-6">
    //         <h3 className="text-lg font-medium">Gestión de Usuarios</h3>
    //         <button
    //           onClick={() => setShowInviteModal(true)}
    //           className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center"
    //         >
    //           <UserPlus size={16} className="mr-2" />
    //           Invitar Usuario
    //         </button>
    //       </div>

    //       <div className="border border-gray-200 rounded-lg overflow-hidden">
    //         <table className="min-w-full divide-y divide-gray-200">
    //           <thead className="bg-gray-50">
    //             <tr>
    //               <th
    //                 scope="col"
    //                 className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
    //               >
    //                 Usuario
    //               </th>
    //               <th
    //                 scope="col"
    //                 className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
    //               >
    //                 Organización
    //               </th>
    //               <th
    //                 scope="col"
    //                 className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
    //               >
    //                 Rol
    //               </th>
    //               <th
    //                 scope="col"
    //                 className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
    //               >
    //                 Estado
    //               </th>
    //               <th
    //                 scope="col"
    //                 className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
    //               >
    //                 Acciones
    //               </th>
    //             </tr>
    //           </thead>
    //           <tbody className="bg-white divide-y divide-gray-200">
    //             {users.map((user) => (
    //               <tr key={user.id} className="hover:bg-gray-50">
    //                 <td className="px-6 py-4 whitespace-nowrap">
    //                   <div className="flex items-center">
    //                     <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center font-medium text-indigo-600">
    //                       {user.avatar}
    //                     </div>
    //                     <div className="ml-4">
    //                       <div className="text-sm font-medium text-gray-900">
    //                         {user.name}
    //                       </div>
    //                       <div className="text-sm text-gray-500">
    //                         {user.email}
    //                       </div>
    //                     </div>
    //                   </div>
    //                 </td>
    //                 <td className="px-6 py-4 whitespace-nowrap">
    //                   <div className="text-sm text-gray-900">
    //                     {user.organization}
    //                   </div>
    //                 </td>
    //                 <td className="px-6 py-4 whitespace-nowrap">
    //                   <span
    //                     className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
    //                     ${
    //                       user.role === "Admin"
    //                         ? "bg-indigo-100 text-indigo-800"
    //                         : user.role === "Editor"
    //                           ? "bg-green-100 text-green-800"
    //                           : "bg-gray-100 text-gray-800"
    //                     }`}
    //                   >
    //                     {user.role}
    //                   </span>
    //                 </td>
    //                 <td className="px-6 py-4 whitespace-nowrap">
    //                   <div className="flex items-center">
    //                     <div
    //                       className={`flex-shrink-0 h-2 w-2 rounded-full ${user.online ? "bg-green-500" : "bg-gray-300"} mr-2`}
    //                     ></div>
    //                     <div className="text-sm text-gray-500">
    //                       {user.online ? "Online" : "Offline"}
    //                     </div>
    //                   </div>
    //                 </td>
    //                 <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
    //                   <button className="text-indigo-600 hover:text-indigo-900 mr-3">
    //                     Editar
    //                   </button>
    //                   <button className="text-red-600 hover:text-red-900">
    //                     Eliminar
    //                   </button>
    //                 </td>
    //               </tr>
    //             ))}
    //           </tbody>
    //         </table>
    //       </div>
    //     </div>
    //   )}

    //   {/* Organizations Panel */}
    //   {activeAdminTab === "organizations" && (
    //     <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
    //       <div className="flex justify-between items-center mb-6">
    //         <h3 className="text-lg font-medium">Gestión de Organizaciones</h3>
    //         <button
    //           onClick={() => setShowOrgModal(true)}
    //           className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center"
    //         >
    //           <Building size={16} className="mr-2" />
    //           Nueva Organización
    //         </button>
    //       </div>

    //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    //         {organizations.map((org) => (
    //           <div
    //             key={org.id}
    //             className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow"
    //           >
    //             <div className="flex justify-between items-start">
    //               <h4 className="font-medium text-lg mb-2">{org.name}</h4>
    //               <button className="text-gray-400 hover:text-gray-600">
    //                 <MoreHorizontal size={18} />
    //               </button>
    //             </div>
    //             <div className="space-y-3 mt-4">
    //               <div className="flex justify-between items-center text-sm">
    //                 <span className="text-gray-500 flex items-center">
    //                   <Users size={14} className="mr-2" />
    //                   Miembros
    //                 </span>
    //                 <span className="font-medium">{org.members}</span>
    //               </div>
    //               <div className="flex justify-between items-center text-sm">
    //                 <span className="text-gray-500 flex items-center">
    //                   <CreditCard size={14} className="mr-2" />
    //                   Créditos
    //                 </span>
    //                 <span className="font-medium">{org.credits}</span>
    //               </div>
    //               <div className="flex justify-between items-center text-sm">
    //                 <span className="text-gray-500 flex items-center">
    //                   <FileText size={14} className="mr-2" />
    //                   Proyectos
    //                 </span>
    //                 <span className="font-medium">{org.projects}</span>
    //               </div>
    //             </div>
    //             <div className="mt-5 space-x-2 flex">
    //               <button className="flex-1 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium">
    //                 Gestionar
    //               </button>
    //               <button className="px-2 py-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg">
    //                 <UserPlus size={16} />
    //               </button>
    //             </div>
    //           </div>
    //         ))}
    //       </div>
    //     </div>
    //   )}

    //   {/* Organization Creation Modal */}
    //   {showOrgModal && (
    //     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    //       <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl">
    //         <h3 className="text-lg font-bold mb-4">Crear Nueva Organización</h3>

    //         <div className="space-y-4">
    //           <div>
    //             <label className="block text-sm font-medium text-gray-700 mb-1">
    //               Nombre de la organización
    //             </label>
    //             <input
    //               type="text"
    //               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
    //               placeholder="Ej: Mi Empresa SL"
    //             />
    //           </div>

    //           <div>
    //             <label className="block text-sm font-medium text-gray-700 mb-1">
    //               Plan
    //             </label>
    //             <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
    //               <option>Plan Básico (500 créditos)</option>
    //               <option>Plan Pro (2500 créditos)</option>
    //               <option>Plan Enterprise (10000 créditos)</option>
    //             </select>
    //           </div>
    //         </div>

    //         <div className="flex justify-end space-x-3 mt-6">
    //           <button
    //             onClick={() => setShowOrgModal(false)}
    //             className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
    //           >
    //             Cancelar
    //           </button>
    //           <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
    //             Crear Organización
    //           </button>
    //         </div>
    //       </div>
    //     </div>
    //   )}

    //   {/* User Invitation Modal */}
    //   {showInviteModal && (
    //     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    //       <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl">
    //         <h3 className="text-lg font-bold mb-4">Invitar Usuario</h3>

    //         <div className="space-y-4">
    //           <div>
    //             <label className="block text-sm font-medium text-gray-700 mb-1">
    //               Correo electrónico
    //             </label>
    //             <input
    //               type="email"
    //               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
    //               placeholder="usuario@ejemplo.com"
    //             />
    //           </div>

    //           <div>
    //             <label className="block text-sm font-medium text-gray-700 mb-1">
    //               Organización
    //             </label>
    //             <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
    //               {organizations.map((org) => (
    //                 <option key={org.id}>{org.name}</option>
    //               ))}
    //             </select>
    //           </div>

    //           <div>
    //             <label className="block text-sm font-medium text-gray-700 mb-1">
    //               Rol
    //             </label>
    //             <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
    //               <option>Admin</option>
    //               <option>Editor</option>
    //               <option>Viewer</option>
    //             </select>
    //           </div>

    //           <div className="flex items-start">
    //             <input type="checkbox" className="mt-1 mr-2" />
    //             <label className="text-sm text-gray-600">
    //               Enviar correo de invitación con instrucciones
    //             </label>
    //           </div>
    //         </div>

    //         <div className="flex justify-end space-x-3 mt-6">
    //           <button
    //             onClick={() => setShowInviteModal(false)}
    //             className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
    //           >
    //             Cancelar
    //           </button>
    //           <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center">
    //             <Mail size={16} className="mr-2" />
    //             Enviar Invitación
    //           </button>
    //         </div>
    //       </div>
    //     </div>
    //   )}
    // </div>
  );
}
