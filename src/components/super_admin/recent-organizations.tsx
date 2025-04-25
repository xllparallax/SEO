import { MoreHorizontal, ExternalLink } from "lucide-react";

const organizations = [
  {
    id: "1",
    name: "Tech Solutions",
    logo: "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=256",
    industry: "Tecnología",
    users: 128,
    created: "2023-05-12T09:45:00Z",
    status: "active",
  },
  {
    id: "2",
    name: "IA Labs",
    logo: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=256",
    industry: "Investigación",
    users: 86,
    created: "2023-05-18T14:30:00Z",
    status: "active",
  },
  {
    id: "3",
    name: "Fintech Global",
    logo: "https://images.pexels.com/photos/8370752/pexels-photo-8370752.jpeg?auto=compress&cs=tinysrgb&w=256",
    industry: "Finanzas",
    users: 72,
    created: "2023-05-20T11:20:00Z",
    status: "inactive",
  },
  {
    id: "4",
    name: "EduTech Academy",
    logo: "https://images.pexels.com/photos/301926/pexels-photo-301926.jpeg?auto=compress&cs=tinysrgb&w=256",
    industry: "Educación",
    users: 93,
    created: "2023-05-25T08:15:00Z",
    status: "pending",
  },
  {
    id: "5",
    name: "Healthcare Plus",
    logo: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=256",
    industry: "Salud",
    users: 64,
    created: "2023-05-30T16:45:00Z",
    status: "active",
  },
];

export function RecentOrganizations() {
  // Format date helper
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("es", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  };

  // Status badge helper
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <span className="badge badge-success">Activa</span>;
      case "inactive":
        return <span className="badge badge-error">Inactiva</span>;
      case "pending":
        return <span className="badge badge-warning">Pendiente</span>;
      default:
        return null;
    }
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full table-auto">
        <thead className="border-b border-neutral-200 text-left text-sm font-medium uppercase text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
          <tr>
            <th className="px-4 py-3">Organización</th>
            {/* <th className="px-4 py-3">Industria</th> */}
            <th className="px-4 py-3">Usuarios</th>
            <th className="px-4 py-3">Creada</th>
            <th className="px-4 py-3">Estado</th>
            <th className="px-4 py-3 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200">
          {organizations.map((org) => (
            <tr key={org.id} className="transition-colors hover:bg-neutral-50">
              <td className="whitespace-nowrap px-4 py-4">
                <div className="flex items-center">
                  <img
                    src={org.logo}
                    alt={org.name}
                    className="h-8 w-8 flex-shrink-0 rounded-md object-cover"
                  />
                  <span className="ml-3 font-medium text-neutral-900">
                    {org.name}
                  </span>
                </div>
              </td>
              <td className="whitespace-nowrap px-4 py-4 text-neutral-600">
                {org.users}
              </td>
              <td className="whitespace-nowrap px-4 py-4 text-neutral-600">
                {formatDate(org.created)}
              </td>
              <td className="whitespace-nowrap px-4 py-4">
                {getStatusBadge(org.status)}
              </td>
              <td className="whitespace-nowrap px-4 py-4 text-right">
                <div className="flex justify-end space-x-2">
                  <button
                    // onClick={() => navigate(`/organizations/${org.id}`)}
                    className="rounded-md p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700"
                  >
                    <ExternalLink size={18} />
                  </button>
                  <button className="rounded-md p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700">
                    <MoreHorizontal size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
