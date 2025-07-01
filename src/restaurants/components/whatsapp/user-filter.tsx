import { useState, useMemo } from "react"
import { Search, Users, Filter, CheckCircle } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { InputText } from "../../../components/ui/input-text"
import Badge from "../../../components/restaurants/Bagde"
import { useWhatsTrigger } from "../../hooks/use-get-whatsTrigger"
import { User } from "../../../types"

interface UserFilterProps {
  organizationId: string
  onUsersSelected: (users: User[]) => void
  // onAssignTraining: (userIds: string[], trainingId: string) => void
}

export function UserFilter({ organizationId, onUsersSelected }: UserFilterProps) {

  const { useListParticipantQuery } = useWhatsTrigger(organizationId)
  const { data: participantsData, isLoading, error } = useListParticipantQuery

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUsers, setSelectedUsers] = useState<User[]>([])
  const [selectedRole, setSelectedRole] = useState("")

  const roleType = [
    { value: '', label: 'Todos los roles' },
    { value: 'gerente', label: 'Gerente' },
    { value: 'chef', label: 'Chef' },
    { value: 'cocinero', label: 'Cocinero' },
    { value: 'mesero', label: 'Mesero' },
    { value: 'bartender', label: 'Bartender' },
    { value: 'ayudante_cocina', label: 'Ayudante de Cocina' },
    { value: 'lavaplatos', label: 'Lavaplatos' },
    { value: 'anfitrion', label: 'Anfitrión/a' },
    { value: 'cajero', label: 'Cajero/a' },
    { value: 'personal_limpieza', label: 'Personal de Limpieza' }
  ]

  const users = useMemo(() => {
    if (!participantsData?.data) return []

    return participantsData.data.map((participant: any) => ({
      id: participant.id,
      name: participant.name || participant.fullName || 'Usuario sin nombre',
      numberPhone: participant.numberPhone,
      email: participant.email || '',
      role: participant.role || 'Usuario',
      status: participant.status || 'active',
      createdAt: participant.createdAt
    })) as User[]
  }, [participantsData])

  // Filtrar usuarios
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = searchTerm === "" ||
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesDepartment = selectedRole === "" || user.role === selectedRole

      return matchesSearch && matchesDepartment
    })
  }, [users, searchTerm, selectedRole])

  const handleUserToggle = (user: User) => {
    const isSelected = selectedUsers.find(u => u.id === user.id)
    let newSelectedUsers: User[]

    if (isSelected) {
      newSelectedUsers = selectedUsers.filter(u => u.id !== user.id)
    } else {
      newSelectedUsers = [...selectedUsers, user]
    }

    setSelectedUsers(newSelectedUsers)
    onUsersSelected?.(newSelectedUsers)
  }

  const handleSelectAll = () => {
    const allSelected = filteredUsers.length > 0 &&
      filteredUsers.every(user => selectedUsers.find(u => u.id === user.id))

    if (allSelected) {
      // Deseleccionar todos los usuarios filtrados
      const newSelectedUsers = selectedUsers.filter(selectedUser =>
        !filteredUsers.find(filteredUser => filteredUser.id === selectedUser.id)
      )
      setSelectedUsers(newSelectedUsers)
      onUsersSelected?.(newSelectedUsers)
    } else {
      // Seleccionar todos los usuarios filtrados
      const usersToAdd = filteredUsers.filter(user =>
        !selectedUsers.find(u => u.id === user.id)
      )
      const newSelectedUsers = [...selectedUsers, ...usersToAdd]
      setSelectedUsers(newSelectedUsers)
      onUsersSelected?.(newSelectedUsers)
    }
  }

  // const clearSelection = () => {
  //   setSelectedUsers([])
  //   onUsersSelected?.([])
  // }

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center gap-2 mb-6">
          <Users className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Participantes</h2>
        </div>
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <span className="ml-2 text-gray-600 dark:text-gray-300">Cargando participantes...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center gap-2 mb-6">
          <Users className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Participantes</h2>
        </div>
        <div className="text-center py-8">
          <p className="text-red-600 dark:text-red-400">Error al cargar participantes</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Por favor, intenta nuevamente</p>
        </div>
      </div>
    )
  }


  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Filtrar Usuarios</h2>
        </div>

      </div>

      {/* Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <InputText
            placeholder="Buscar por nombre o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />
        </div>

        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            {roleType.map((role) => (
              <option key={role.value} value={role.value}>
                {role.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Acciones masivas */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="outline"
          onClick={handleSelectAll}
          className="px-2 py-1.5 text-sm dark:bg-gray-700 dark:text-white dark:border-gray-600"
        >
          {selectedUsers.length === filteredUsers.length ? "Deseleccionar todo" : "Seleccionar todo"}
        </Button>

        {selectedUsers.length > 0 && (
          // <Button
          //   onClick={() => {
          //     /* Abrir modal de capacitaciones */
          //   }}
          //   className="text-sm"
          // >
          //   Asignar Capacitación ({selectedUsers.length})
          // </Button>
          <Badge variant={selectedUsers.length > 0 ? "success" : "default"}>{selectedUsers.length} seleccionados</Badge>
        )}
      </div>

      {/* Lista de usuarios */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className={`p-4 rounded-lg border cursor-pointer transition-all ${selectedUsers.some(selectedUser => selectedUser.id === user.id)
              ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
              : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500"
              }`}
            onClick={() => handleUserToggle(user)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-4 h-4 rounded border-2 flex items-center justify-center ${selectedUsers.some(selectedUser => selectedUser.id === user.id)
                    ? "border-indigo-500 bg-indigo-500"
                    : "border-gray-300 dark:border-gray-600"
                    }`}
                >
                  {selectedUsers.some(selectedUser => selectedUser.id === user.id) && <CheckCircle className="w-3 h-3 text-white" />}
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">{user.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                </div>
              </div>

              <div className="text-right">
                {/* <div className="flex items-center gap-2 mb-1">
                  <Badge variant={user.status === "active" ? "success" : "error"}>
                    {user.status === "active" ? "Activo" : "Inactivo"}
                  </Badge>
                </div> */}
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {user.numberPhone} • {user.role}
                </p>
                {user.createdAt && (
                  <p className="text-xs text-gray-400 dark:text-gray-500">Fecha de creación: {new Date(user.createdAt).toLocaleTimeString('es-ES', {
                    hour: '2-digit',
                    minute: '2-digit',
                    day: "2-digit",
                    month: "2-digit",
                    year: "2-digit",
                    hourCycle: "h12"
                  })}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-8">
          <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No se encontraron usuarios con los filtros aplicados</p>
        </div>
      )}
    </div>
  )
}
