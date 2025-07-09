import { createFileRoute } from '@tanstack/react-router'
import Card, {
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../../components/restaurants/Card";
import { useState, useEffect, useRef } from 'react';
import Badge from '../../../../../components/restaurants/Bagde';
import { Button } from '../../../../../components/ui/button';
import {
  Search,
  Calendar,
  Phone,
  MessageSquare,
  X,
  AlertCircle,
  CheckCircle,
  Clock,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Download,
} from 'lucide-react';
import { useAuth } from "../../../../../context/auth"
import restLoading from '../../../../../../public/restaurants-loading.svg'
import {
  useQuery,
} from '@tanstack/react-query';
import { Section } from '../../../../../components/ui/section';

export const Route = createFileRoute(
  '/_authenticated/(agents)/restaurants/contacts/',
)({
  component: RouteComponent,
})

// Tipos de datos para TypeScript
interface Conversation {
  id: string;
  senderId: string;
  username: string;
  avatar: string;
  lastMessage: string;
  messageCount: number;
  numberUser: string;
  topic: string;
  status: "Active" | "Resolved" | "Transferred" | "Pending";
  conversationValue: "pending" | "resolved";
  statusConversation: "bot" | "pending" | "human";
  channel: "WhatsApp" | "Facebook" | "Web" | "Instagram";
  startTime: string;
  started: string;
  lastUpdated: string;
  channelConfigId?: string;
  messages: Message[];
  isUnread?: boolean;
  lastMessageTimestamp: number;
}

interface Message {
  id: string;
  conversationId: string;
  channelConfigId: string;
  message: string;
  sender: "user" | "agent";
  createdAt: string;
}

interface ConversationWithMessages {
  conversationId: string;
  senderId: string;
  nameUser?: string;
  numberUser?: string;
  conversationValue: string;
  statu: string;
  started: string;
  channelConfigId: string;
  messages: Message[];
}

// Hook personalizado para obtener conversaciones
function useConversationsQuery(agentId: string | undefined) {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  return useQuery<ConversationWithMessages[]>({
    queryKey: ['conversations', agentId],
    queryFn: async () => {
      if (!agentId) throw new Error("No hay agentId disponible");

      const response = await fetch(`${URL}/agents/conversation/get/all/${agentId}/v2`);

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      const data = await response.json();
      return data;
    },
    enabled: !!agentId,
  });
}

function RouteComponent() {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
  const { data: authData } = useAuth();

  // Este ID debería venir de algún contexto de autenticación o de parámetros de ruta
  const AGENT_ID = authData?.session?.activeAgentId || undefined;

  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedConversation, setSelectedConversation] = useState<ConversationWithMessages | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Estados para paginación
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Usar Tanstack Query en lugar del useEffect para obtener las conversaciones
  const {
    data: conversations = [],
    isLoading,
    isError,
    error,
    refetch
  } = useConversationsQuery(AGENT_ID);

  // Hook para detectar tecla Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Hook para scroll al final del chat cuando se carga o cambia la conversación
  useEffect(() => {
    if (isOpen && chatContainerRef.current) {
      // Esperar un momento para que el contenido se renderice completamente
      setTimeout(() => {
        if (chatContainerRef.current) {
          chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
      }, 100);
    }
  }, [isOpen, selectedConversation]);

  // Resetear a la primera página cuando cambian los filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  // Resetear a la primera página cuando cambian los filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  const openModal = (conversation: ConversationWithMessages) => {
    setSelectedConversation(conversation);
    setIsOpen(true);
  }

  const closeModal = () => {
    setIsOpen(false);
  }

  // Filtrar conversaciones
  const filteredConversations = conversations.filter((conversation) => {
    const matchesSearch =
      (conversation.nameUser?.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
      (conversation.numberUser?.includes(searchTerm) || false);

    const matchesStatus = statusFilter === 'all' || conversation.statu === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Ordenar por fecha más reciente
  const sortedConversations = [...filteredConversations].sort((a, b) => {
    return new Date(b.started).getTime() - new Date(a.started).getTime();
  });

  // Calcular paginación
  const totalItems = sortedConversations.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentConversations = sortedConversations.slice(startIndex, endIndex);

  // Funciones de paginación
  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Generar números de página para mostrar
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      // Mostrar todas las páginas si son pocas
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Lógica para mostrar páginas con puntos suspensivos
      if (currentPage <= 3) {
        // Mostrar las primeras páginas
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        // Mostrar las últimas páginas
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Mostrar páginas alrededor de la actual
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  // Formatear fecha
  const formatDate = (dateString: string | undefined): string => {
    if (!dateString || dateString === 'N/A') return 'Sin fecha';

    try {
      const date: Date = new Date(dateString);
      return date.toLocaleString('es-CO', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
    } catch (e) {
      return 'Fecha inválida';
    }
  };

  // Obtener badge de estado
  interface StatusBadgeProps {
    status: 'pending' | 'resolved' | 'bot' | 'human' | string;
  }

  const getStatusBadge = (status: StatusBadgeProps['status']): JSX.Element => {
    switch (status) {
      case 'pending':
        return <Badge className='bg-yellow-100 text-yellow-800'>Pendiente</Badge>;
      case 'resolved':
        return <Badge className='bg-gray-100 text-gray-800'>Resuelto</Badge>;
      case 'bot':
        return <Badge className='bg-blue-100 text-blue-800'>Activo</Badge>;
      case 'human':
        return <Badge className='bg-red-100 text-red-800'>Transferido</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getStatusColorNav = (value: string) => {
    switch (value) {
      case "bot":
        return "border-blue-500 shadow-blue-200 text-blue-800 dark:text-blue-400";
      case "human":
        return "border-red-500 shadow-red-200 text-red-800 dark:text-red-400";
      case "pending":
        return "border-yellow-500 shadow-yellow-200 text-yellow-800 dark:text-yellow-400";
      default:
        return "border-gray-500 shadow-gray-200 text-gray-800 dark:text-gray-400";
    }
  };

  const getStatusIcon = (value: string) => {
    switch (value) {
      case "bot":
        return <CheckCircle className="w-4 h-4 text-blue-500" />;
      case "human":
        return <RefreshCw className="w-4 h-4 text-red-500" />;
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  // Ver detalle de conversación
  const handleViewConversation = (conversation: ConversationWithMessages) => {
    openModal(conversation);

    // Programar el scroll al final del chat después de que se abra el modal
    setTimeout(() => {
      if (chatContainerRef.current) {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
      }
    }, 300); // Un poco más de tiempo para asegurar que todo se haya renderizado
  };

  if (isLoading) {
    return (
      <div className="p-6 flex-1 flex flex-col items-center justify-center h-full">
        <img
          src={restLoading}
          alt="Cargando menú..."
          className="w-36 h-36 animate-spin"
          style={{ animationDuration: '3s' }}
          draggable="false"
        />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 flex-1 flex flex-col items-center justify-center h-full">
        <div className="text-error mb-2">
          <X size={40} />
        </div>
        <p className="text-error font-medium">Error al cargar los datos</p>
        <p className="text-sm text-gray-500 mt-1">{error instanceof Error ? error.message : 'Error desconocido'}</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => refetch()}
        >
          Reintentar
        </Button>
      </div>
    );
  }

  return (
    <Section>
      <div className="p-6 flex-1 flex flex-col h-full overflow-y-auto gap-4">
        <div className="mb-6 flex flex-col items-center sm:items-start text-center sm:text-left">
          <h1 className="text-2xl font-semibold text-black dark:text-white">Gestión de contactos</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Visor de conversaciones y gestión de contactos para restaurante
          </p>
          <div className="flex mt-4 w-full sm:w-auto justify-center sm:justify-start">
            <Button
              className="flex justify-center items-center px-2 py-1.5 text-xs lg:text-sm dark:bg-indigo-600 dark:text-gray-300 w-full sm:w-auto text-center"
              icon={<Download size={12} />}
              disabled={sortedConversations.length === 0}
              title={sortedConversations.length === 0 ? "No hay datos para descargar" : "Descargar datos"}
            >
              Descargar datos
            </Button>
          </div>
        </div>


        {/* Filtros */}
        <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              className="bg-white dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 block w-full pl-10 p-2.5"
              placeholder="Buscar por nombre o número"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <span className="text-sm text-gray-500">Estado:</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
              {[
                { label: "Todos", value: "all", icon: <AlertCircle className="w-4 h-4" /> },
                { label: "Activo", value: "bot", icon: <CheckCircle className="w-4 h-4" /> },
                { label: "Pendiente", value: "pending", icon: <Clock className="w-4 h-4" /> },
                { label: "Transferido", value: "human", icon: <RefreshCw className="w-4 h-4" /> },
              ].map((item) => (
                <div key={item.value} className="relative flex justify-center">
                  <button
                    onClick={() => setStatusFilter(item.value)}
                    className={`flex items-center gap-1 py-2 px-2 border-b-2 font-medium text-xs transition-all duration-200 ease-in-out w-full justify-center ${statusFilter === item.value
                      ? `shadow-sm ${getStatusColorNav(item.value)}`
                      : 'border-transparent text-gray-500 hover:text-gray-300 hover:border-gray-300'
                      }`}
                    aria-label={item.label}
                  >
                    <span className="flex items-center justify-center">
                      {getStatusIcon(item.value)}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Contactos</CardTitle>
            <div className="text-xs sm:text-sm text-gray-500 text-center sm:text-right w-full sm:w-auto">
              Mostrando {startIndex + 1}-{Math.min(endIndex, totalItems)} de {totalItems} contactos
            </div>
          </CardHeader>
          <CardContent>
            {currentConversations.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-gray-500">No se encontraron conversaciones</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
                    <thead className="bg-gray-50 dark:bg-gray-800">
                      <tr>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-[11px] sm:text-xs font-medium text-text-light uppercase tracking-wider">
                          Nombre
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-light uppercase tracking-wider">
                          Número
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-light uppercase tracking-wider">
                          Estado
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-light uppercase tracking-wider">
                          Mensajes
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-light uppercase tracking-wider">
                          Conversación Iniciada
                        </th>
                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-text-light uppercase tracking-wider">
                          Acción
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800">
                      {currentConversations.map((conversation) => (
                        <tr key={conversation.conversationId} className="hover:bg-gray-50 dark:hover:bg-gray-600">
                          <td className="px-3 sm:px-6 py-2 sm:py-4 whitespace-normal text-sm sm:text-base">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-black font-bold">
                                  {conversation.nameUser ? conversation.nameUser.charAt(0).toUpperCase() : '?'}
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="grid grid-col text-sm font-medium text-text-dark">
                                  {conversation.nameUser || 'Sin nombre'}
                                  {/* <span className='text-xs text-gray-500'>
                                  example@tucanmarketingdigital.com
                                </span> */}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center text-sm text-text-dark">
                              <Phone size={14} className="mr-1 text-gray-400" />
                              <span>{conversation.numberUser || 'Sin número'}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {getStatusBadge(conversation.statu)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-text-light">
                            <div className="flex items-center">
                              <MessageSquare size={14} className="mr-1 text-gray-400" />
                              <span>{conversation.messages?.length || 0}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-text-light">
                            <div className="flex items-center">
                              <Calendar size={14} className="mr-1 text-gray-400" />
                              <span>{formatDate(conversation.started)}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end space-x-2">
                              <Button
                                variant="outline"
                                className='px-2 py-1.5 text-xs dark:bg-indigo-600 dark:text-gray-300'
                                onClick={() => handleViewConversation(conversation)}
                              >
                                Ver
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Componente de Paginación */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
                    <div className="text-sm text-gray-500">
                      Página {currentPage} de {totalPages}
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* Botón Anterior */}
                      <button
                        onClick={goToPreviousPage}
                        disabled={currentPage === 1}
                        className="px-2 py-1 text-gray-600 hover:text-black disabled:text-gray-300"
                      // icon={<ChevronLeft size={16} /> }
                      >
                        {/* Anterior */}
                        <ChevronLeft size={16} />
                      </button>

                      {/* Números de página */}
                      <div className="hidden sm:flex space-x-1">
                        {getPageNumbers().map((page, index) => (
                          <div key={index}>
                            {page === '...' ? (
                              <span className="px-3 py-2 text-gray-400">...</span>
                            ) : (
                              <button
                                onClick={() => goToPage(page as number)}
                                // variant={currentPage === page ? "default" : "outline"}
                                className={`w-8 h-8 rounded-full text-sm font-medium ${currentPage === page
                                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                                  : 'hover:bg-gray-50'
                                  }`}
                              >
                                {page}
                              </button>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Selector de página en móvil */}
                      <div className="sm:hidden">
                        <select
                          value={currentPage}
                          onChange={(e) => goToPage(parseInt(e.target.value))}
                          className="border border-gray-300 rounded px-2 py-1 text-sm"
                        >
                          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <option key={page} value={page}>
                              {page}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Botón Siguiente */}
                      <button
                        onClick={goToNextPage}
                        disabled={currentPage === totalPages}
                        className="px-2 py-1 text-gray-600 hover:text-black disabled:text-gray-300"
                      // icon={<ChevronRight size={16} /> }
                      >
                        <ChevronRight size={16} />
                        {/* Siguiente */}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>

        {/* Modal de Chat estilo WhatsApp */}
        {isOpen && selectedConversation && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-3xl h-[80vh] flex flex-col">
              {/* Cabecera del chat */}
              <div className="p-3 border-b border-gray-200 flex w-full justify-between items-center bg-white dark:bg-gray-800 text-[#111821] rounded-t-lg">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10 mr-3">
                    <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-[#111821] font-bold">
                      {selectedConversation.nameUser ? selectedConversation.nameUser.charAt(0).toUpperCase() : '?'}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium text-[#111821] dark:text-gray-200">{selectedConversation.nameUser || 'Sin nombre'}</h3>
                    <div className="flex items-center text-xs text-[#111821] dark:text-gray-400">
                      <Phone size={12} className="mr-1" />
                      <span>{selectedConversation.numberUser || 'Sin número'}</span>
                      <span className="mx-2">•</span>
                      {getStatusBadge(selectedConversation.statu)}
                    </div>
                  </div>
                </div>

                <div className='flex items-center'>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mr-2 dark:bg-indigo-600 dark:text-gray-300"
                    onClick={closeModal}
                  >
                    <X size={20} />
                  </Button>
                </div>
              </div>

              {/* Contenido del chat */}
              <div
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto bg-[#efeae2] p-4 dark:bg-[#161717]"
                style={{
                  backgroundImage: "url('https://wiftucmoxgpvkxbyhrmk.supabase.co/storage/v1/object/public/tucan-img/tucan-marketing-digital/bg-whatsapp.png')",
                  backgroundSize: "contain",
                  backgroundRepeat: "repeat",
                  backgroundPosition: "center",
                  position: "relative",
                  minHeight: "200px",
                }}
              >
                <div className="px-4 py-6 space-y-3">
                  {selectedConversation.messages && selectedConversation.messages.length > 0 ? (
                    [...selectedConversation.messages]
                      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
                      .map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.sender === 'user' ? 'justify-start' : 'justify-end'}`}
                        >
                          {message.sender === 'user' && (
                            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-black mr-2">
                              {selectedConversation.nameUser?.charAt(0) || "?"}
                            </div>
                          )}

                          <div className={`max-w-[70%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                            <div
                              className={`relative text-sm rounded-lg p-2 leading-snug ${message.sender === 'user'
                                ? 'bg-white text-[#111821] dark:bg-[#242626] dark:text-white rounded-br-none shadow-sm'
                                : 'bg-[#d9fdd3] text-[#111821] dark:bg-[#144d37] dark:text-white rounded-tl-none shadow-sm'
                                }`}
                            >
                              <div className="pr-16 whitespace-pre-wrap break-words">{message.message}</div>
                              <span className="absolute bottom-1 right-2 text-[11px] text-gray-500 dark:text-gray-300 whitespace-nowrap">
                                {formatDate(message.createdAt).split(',')[1]}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                  ) : (
                    <div className="flex items-center justify-center h-40">
                      <p className="text-gray-500 bg-white/80 px-4 py-2 rounded-lg shadow-sm">No hay mensajes en esta conversación</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Pie de chat (modo solo visualización) */}
              <div className="p-3 border-t bg-gray-50 dark:bg-gray-800 rounded-b-lg flex justify-center items-center text-gray-500 dark:text-gray-300 text-sm">
                <MessageSquare size={16} className="mr-2" />
                Modo visualización - No se pueden enviar mensajes
              </div>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}

export default RouteComponent;