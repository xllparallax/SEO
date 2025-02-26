import { createFileRoute, redirect } from "@tanstack/react-router";
import { userQueryOptions } from "../lib/api";
import { authClient } from "../../lib/auth-client";
// import { sendInvitation } from "../../lib/invitation";
import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "../components/button";

export const Route = createFileRoute("/")({
  component: RouteComponent,
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient;

    try {
      await queryClient.fetchQuery(userQueryOptions);
    } catch (error) {
      throw redirect({
        to: "/login",
      });
    }
  },
});

function RouteComponent() {
  return (
    <div className="w-full flex flex-col justify-between items-center">
      <SendInvitation />
      {/* <Dashboard />  */}
      <AutomationList />
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        onClick={async () => {
          await authClient.signOut({
            fetchOptions: {
              onSuccess: () => {
                window.location.href = "/login";
              },
            },
          });
        }}
      >
        sign out
      </button>
    </div>
  );
}

const fetchAutomations = async () => {
  const response = await fetch(
    "http://localhost:3000/automations/all-cms-integrations",
    {
      credentials: "include",
    }
  );
  if (!response.ok) throw new Error("Error al cargar las automatizaciones");
  return response.json();
};

const checkOrganizationAccess = async (automationId: string) => {
  const response = await fetch(
    `http://localhost:3000/automations/organization-has-access/${automationId}`,
    {
      credentials: "include",
    }
  );
  if (!response.ok) throw new Error("No tienes acceso a esta automatización");
  return response.json();
};

export default function AutomationList() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["automations"],
    queryFn: fetchAutomations,
  });

  const [checkingAccess, setCheckingAccess] = useState<string | null>(null);

  if (isLoading)
    return <div className="text-center">Cargando automatizaciones...</div>;
  if (error)
    return (
      <div className="text-center text-red-500">Error al cargar los datos</div>
    );

  const handleCardClick = async (automation: any) => {
    setCheckingAccess(automation.automationId);

    try {
      const accessResponse = await checkOrganizationAccess(
        automation.automationId
      );
      if (accessResponse.access) {
        window.location.href = `/automations/${automation.name}`;
      } else {
        alert("No tienes acceso a esta automatización");
      }
    } catch {
      alert("Error al verificar acceso");
    } finally {
      setCheckingAccess(null);
    }
  };

  return (
    <div className="p-6">
      {data.map((service: any) => (
        <div key={service.serviceId} className="mb-8">
          <h2 className="text-xl font-semibold mb-4">{service.serviceName}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.automations.map((automation: any) => (
              <div
                key={automation.automationId}
                className={`relative bg-white p-4 shadow-md rounded-lg border cursor-pointer hover:bg-gray-100 transition ${
                  checkingAccess === automation.automationId ? "opacity-75" : ""
                }`}
                onClick={() => handleCardClick(automation)}
              >
                {checkingAccess === automation.automationId && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-80 rounded-lg">
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <svg
                        className="animate-spin h-5 w-5 text-blue-500"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M12 6v6l3 3"></path>
                      </svg>
                      Verificando...
                    </div>
                  </div>
                )}

                <h3 className="text-lg font-semibold">
                  {automation.automationName}
                </h3>
                <p className="text-sm text-gray-600">
                  {automation.description}
                </p>
                <div className="mt-3">
                  <span className="font-semibold text-sm">Integrado con:</span>
                  <ul className="mt-1">
                    {automation.cmsIntegrations.length > 0 ? (
                      automation.cmsIntegrations.map((cms: any) => (
                        <li key={cms.cmsId} className="text-blue-500 text-sm">
                          ✅ {cms.cmsName}
                        </li>
                      ))
                    ) : (
                      <li className="text-gray-500 text-sm">
                        Sin integraciones
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Organizations({
  selectedOrganization,
  onSelectOrganization,
}: {
  selectedOrganization: string;
  onSelectOrganization: (orgId: string) => void;
}) {
  const { data: organizations } = useQuery({
    queryKey: ["organizations"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3000/organizations");
      if (!response.ok) throw new Error("Error al cargar las organizaciones");
      return response.json();
    },
  });

  return (
    <>
      <label className="block mb-2">Seleccionar Organización:</label>
      <select
        value={selectedOrganization}
        onChange={(e) => onSelectOrganization(e.target.value)}
        className="w-full border p-2 rounded mb-4"
        required
      >
        <option value="">Selecciona una organización</option>
        {organizations?.map((org) => (
          <option key={org.id} value={org.id}>
            {org.name}
          </option>
        ))}
      </select>
    </>
  );
}

function SendInvitation() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("collaborator");
  const [organizationId, setOrganizationId] = useState("");

  const { mutateAsync: inviteMember, isPending } = useMutation({
    mutationFn: async (data: {
      email: string;
      role: string;
      organizationId: string;
    }) => {
      return fetch("http://localhost:3000/invitations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
      }).then(() => {
        authClient.signIn.magicLink({
          email: data.email,
          callbackURL: "/",
        });
      });
    },
  });
  const [message, setMessage] = useState("");

  const handleSendInvitation = async (e: any) => {
    e.preventDefault();

    try {
      await inviteMember({ email, role, organizationId });
    } catch (error) {
      setMessage("❌ Error de conexión.");
    }
  };

  const handleSelectOrg = (orgId: string) => {
    setOrganizationId(orgId);
  };

  return (
    <div className="flex flex-col items-center justify-center  p-4">
      <h1 className="text-2xl font-bold mb-4">Enviar Invitación</h1>

      <form
        onSubmit={handleSendInvitation}
        className="bg-white p-6 rounded-lg shadow-md w-96"
      >
        <label className="block mb-2">Correo Electrónico:</label>
        <input
          type="email"
          placeholder="usuario@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded mb-4"
          required
        />

        <Organizations
          selectedOrganization={organizationId}
          onSelectOrganization={handleSelectOrg}
        />

        <label className="block mb-2">Asignar Rol:</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        >
          <option value="super_admin">Super Admin</option>
          <option value="admin">Admin</option>
          <option value="collaborator">Collaborator</option>
          <option value="viewer">Viewer</option>
        </select>

        <Button
          isLoading={isPending}
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Enviar Invitación
        </Button>

        {message && <p className="mt-4 text-center text-gray-700">{message}</p>}
      </form>
    </div>
  );
}

// function Dashboard() {
//   const [organizations, setOrganizations] = useState([]);
//   const [selectedOrg, setSelectedOrg] = useState(null);
//   const [users, setUsers] = useState([]);
//   const [loadingUsers, setLoadingUsers] = useState(false);

//   useEffect(() => {
//     // Cargar la lista de organizaciones
//     const fetchOrganizations = async () => {
//       try {
//         const response = await fetch("http://localhost:3000/organizations");
//         const data = await response.json();
//         setOrganizations(data);
//       } catch (error) {
//         console.error("Error al cargar organizaciones:", error);
//       }
//     };

//     fetchOrganizations();
//   }, []);

//   // Cargar los usuarios de una organización cuando se selecciona
//   const fetchUsers = async (organizationId) => {
//     setLoadingUsers(true);
//     try {
//       const response = await fetch(
//         `http://localhost:3000/organizations/${organizationId}/users`
//       );
//       const data = await response.json();
//       setUsers(data);
//     } catch (error) {
//       console.error("Error al cargar usuarios:", error);
//     }
//     setLoadingUsers(false);
//   };

//   const handleSelectOrg = (orgId) => {
//     setSelectedOrg(orgId);
//     fetchUsers(orgId);
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
//       <h1 className="text-3xl font-bold mb-6">Dashboard de Organizaciones</h1>

//       {/* Lista de Organizaciones */}
//       <div className="w-full max-w-4xl bg-white p-6 rounded-lg shadow-md">
//         <h2 className="text-xl font-semibold mb-4">Organizaciones</h2>
//         <ul>
//           {organizations?.map((org) => (
//             <li
//               key={org.id}
//               onClick={() => handleSelectOrg(org.id)}
//               className={`cursor-pointer p-2 mb-2 border rounded ${
//                 selectedOrg === org.id ? "bg-blue-200" : "bg-gray-50"
//               }`}
//             >
//               {org.name}
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Lista de Usuarios */}
//       {selectedOrg && (
//         <div className="w-full max-w-4xl bg-white p-6 rounded-lg shadow-md mt-6">
//           <h2 className="text-xl font-semibold mb-4">
//             Usuarios en {organizations.find((o) => o.id === selectedOrg)?.name}
//           </h2>
//           {loadingUsers ? (
//             <p>Cargando usuarios...</p>
//           ) : users.length === 0 ? (
//             <p>No hay usuarios en esta organización.</p>
//           ) : (
//             <ul>
//               {users?.map((user) => (
//                 <li
//                   key={user.userId}
//                   className="p-2 border-b flex justify-between"
//                 >
//                   <span>
//                     {user.name || user.email} -{" "}
//                     <span className="text-gray-600">{user.role}</span>
//                   </span>
//                   <span
//                     className={`px-2 py-1 text-sm font-semibold rounded ${
//                       user.isLoggedIn
//                         ? "bg-green-500 text-white"
//                         : "bg-red-500 text-white"
//                     }`}
//                   >
//                     {user.isLoggedIn ? "Online" : "Offline"}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }
