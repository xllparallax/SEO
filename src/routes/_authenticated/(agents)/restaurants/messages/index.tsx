import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { RiFacebookCircleFill, RiWhatsappLine } from "react-icons/ri";
import {
  LuClock,
  LuEarth,
  LuInstagram,
  LuMessageCircle,
  LuSearch,
} from "react-icons/lu";
import { AlertCircle, CheckCircle, Clock, RefreshCw } from 'lucide-react';
import { Button } from "../../../../../components/ui/button";
import { useAuth } from "../../../../../auth";

export const Route = createFileRoute(
  "/_authenticated/(agents)/restaurants/messages/"
)({
  component: RouteComponent,
});

// Tipos de datos
interface Message {
  id: string;
  content: string;
  sender: "user" | "agent";
  timestamp: string;
  channelConfigId?: string;
}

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

interface TimestampChecker {
  (timestamp: string | null | undefined): boolean;
}

function RouteComponent() {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  const { data } = useAuth();

  const organizationId = data?.session?.activeOrganizationId;
  const agentId = data?.session?.activeAgentId;

  // Estados
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [channelFilter, setChannelFilter] = useState("all");

  // Referencias
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const conversationsRef = useRef<Conversation[]>([]);
  const agentIdRef = useRef<string | null>(null);

  // WebSockect
  const processedMessagesRef = useRef<Set<string>>(new Set());
  const selectedConversationRef = useRef<Conversation | null>(null);
  const [wsConnectionStatus, setWsConnectionStatus] = useState<"disconnected" | "connected" | "error">("disconnected");
  const channelConfigRef = useRef<{ id: string, senderId: string | null } | null>(null);
  const processedBroadcastIds = useRef<Set<string>>(new Set());

  const scrollToBottom = (smooth = true) => {
    if (messagesEndRef.current) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({
          behavior: smooth ? "smooth" : "auto",
          block: "end",
          inline: "nearest"
        });
      }, 50);
    }
  };

  // Funciones de utilidad
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-blue-100 text-blue-800";
      case "Resolved":
        return "bg-green-200 text-green-800";
      case "Transferred":
        return "bg-red-100 text-red-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColorNav = (value: string) => {
    switch (value) {
      case "Active":
        return "border-blue-500 shadow-blue-200 text-blue-800";
      case "Transferred":
        return "border-red-500 shadow-red-200 text-red-800";
      case "Pending":
        return "border-yellow-500 shadow-yellow-200 text-yellow-800";
      default:
        return "border-gray-500 shadow-gray-200 text-gray-800";
    }
  };

  const getStatusIcon = (value: string) => {
    switch (value) {
      case "Active":
        return <CheckCircle className="w-4 h-4 text-blue-500" />;
      case "Transferred":
        return <RefreshCw className="w-4 h-4 text-red-500" />;
      case "Pending":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case "WhatsApp":
        return <RiWhatsappLine />;
      case "Facebook":
        return <RiFacebookCircleFill />;
      case "Instagram":
        return <LuInstagram />;
      case "Web":
        return <LuEarth />;
      default:
        return <LuMessageCircle />;
    }
  };

  const formatMessageTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).replace('.', '').toLowerCase();
  };

  const playNotificationSound = () => {
    const audio = new Audio("/sound/confident-543.mp3");
    audio.volume = 0.5;
    audio.play().catch((err) => {
      console.warn("No se pudo reproducir el sonido:", err);
    });
  };

  // Actualizar refs
  useEffect(() => {
    conversationsRef.current = conversations;
  }, [conversations]);

  useEffect(() => {
    if (agentId) {
      agentIdRef.current = agentId;
    }
  }, [agentId]);

  // Scroll al último mensaje
  useEffect(() => {
    scrollToBottom();
  }, [selectedConversation?.messages.length]);

  useEffect(() => {
    selectedConversationRef.current = selectedConversation;
  }, [selectedConversation]);

  // Cargar conversaciones iniciales
  useEffect(() => {
    const fetchConversations = async () => {
      try {
        if (!agentId) return;

        const response = await fetch(`${URL}/agents/get/chat/context/${agentId}`);
        const dataContext = await response.json();

        const mappedConversations: Conversation[] = dataContext.map((conv: any) => {
          const messages: Message[] = conv.messages.map((msg: any) => ({
            id: msg.id,
            content: msg.message,
            sender: msg.sender,
            timestamp: msg.createdAt,
            channelConfigId: msg.channelConfigId,
          }));

          // Obtener el timestamp del último mensaje para ordenar
          const lastMessageTimestamp = messages.length > 0
            ? new Date(messages[messages.length - 1].timestamp).getTime()
            : 0;

          return {
            id: conv.conversationId,
            senderId: conv.senderId,
            username: conv.nameUser,
            avatar: "",
            lastMessage: messages[messages.length - 1]?.content || "",
            messageCount: messages.length,
            numberUser: conv.numberUser,
            topic: "Sin tema",
            status: conv.statu === "human"
              ? "Transferred"
              : conv.statu === "pending"
                ? "Pending"
                : "Active",
            statusConversation: conv.statu,
            conversationValue: conv.conversationValue,
            channel: "WhatsApp",
            channelConfigId: conv.channelConfigId || messages[0]?.channelConfigId,
            started: new Date(conv?.started || Date.now()).toLocaleString('es-CO', {
              hour: '2-digit',
              minute: '2-digit',
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour12: true,
            }),
            startTime: new Date(messages[0]?.timestamp || Date.now()).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true
            }).replace('.', '').toLowerCase(),
            lastUpdated: new Date(messages[messages.length - 1]?.timestamp || Date.now()).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true
            }).replace('.', '').toLowerCase(),
            messages,
            // Agregar el timestamp para ordenar
            lastMessageTimestamp
          };
        });

        // Ordenar las conversaciones por la hora del último mensaje (más reciente primero)
        const sortedConversations = mappedConversations.sort((a, b) =>
          b.lastMessageTimestamp - a.lastMessageTimestamp
        );

        setConversations(mappedConversations);
        conversationsRef.current = mappedConversations;
      } catch (error) {
        console.error("Error al obtener las conversaciones:", error);
      }
    };

    fetchConversations();
  }, [URL, agentId]);

  // Filtrar conversaciones según criterios
  const filteredConversations = conversations.filter((conv) => {
    const matchesSearch =
      conv.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase());

    let matchesStatus = true;
    if (statusFilter.startsWith("conversationValue:")) {
      const value = statusFilter.split(":")[1] as "resolved" | "pending";
      matchesStatus = conv.conversationValue === value;
    } else if (statusFilter !== "all") {
      matchesStatus = conv.status === statusFilter;
    }

    const matchesChannel = channelFilter === "all" || conv.channel === channelFilter;

    return matchesSearch && matchesStatus && matchesChannel;
  });

  const isMessageOlderThan24Hours: TimestampChecker = (timestamp) => {
    if (!timestamp) return false;

    const lastMessageTime = new Date(timestamp).getTime();
    const currentTime = new Date().getTime();

    // Calcular la diferencia en milisegundos
    const differenceMs = currentTime - lastMessageTime;

    // 24 horas en milisegundos = 24 * 60 * 60 * 1000 = 86400000
    return differenceMs > 86400000;
    // return differenceMs > 60000;
  };

  // Manejar envío de mensajes
  const handleSendMessage = async () => {
    if (!selectedConversation || newMessage.trim() === "") return;
  
    if (selectedConversation.statusConversation !== "human") {
      console.warn("No puedes enviar mensajes si no has tomado el control (Take Over)");
      return;
    }
  
    const lastMessage = selectedConversation.messages.at(-1);
    const lastMessageTimestamp = lastMessage ? lastMessage.timestamp : null;
  
    if (isMessageOlderThan24Hours(lastMessageTimestamp)) {
      console.warn("❌ No se pueden enviar mensajes a conversaciones inactivas por más de 24 horas");
      return;
    }
  
    try {
      const msgToSend = newMessage;
      setNewMessage("");
  
      // Generar un id único para este mensaje
      const messageId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  
      // Añadir mensaje optimista localmente
      const optimisticMessage: Message = {
        id: messageId,
        content: msgToSend,
        sender: "agent",
        timestamp: new Date().toISOString(),
        channelConfigId: selectedConversation.channelConfigId,
      };
  
      // Actualizar localmente primero (optimistic update)
      setSelectedConversation(prev => {
        if (!prev) return prev;
        
        return {
          ...prev,
          messages: [...prev.messages, optimisticMessage],
          lastMessage: msgToSend,
          messageCount: prev.messages.length + 1,
          lastUpdated: formatMessageTime(new Date().toISOString())
        };
      });
  
      // Actualizar también en la lista de conversaciones
      setConversations(prev => {
        return prev.map(conv => {
          if (conv.id === selectedConversation.id) {
            return {
              ...conv,
              messages: [...conv.messages, optimisticMessage],
              lastMessage: msgToSend,
              messageCount: conv.messages.length + 1,
              lastUpdated: formatMessageTime(new Date().toISOString()),
              lastMessageTimestamp: Date.now()
            };
          }
          return conv;
        }).sort((a, b) => b.lastMessageTimestamp - a.lastMessageTimestamp);
      });
  
      // Hacer scroll al fondo
      scrollToBottom();
  
      // Hacer la petición al servidor
      const res = await fetch(`${URL}/agents/message/client`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber: selectedConversation.numberUser,
          message: msgToSend,
          senderId: selectedConversation.senderId,
          channelConfigId: selectedConversation.channelConfigId,
          organzationId: organizationId,
          messageId // Incluir el ID para poder correlacionar la respuesta
        }),
      });
  
      if (!res.ok) {
        const err = await res.json();
        console.error("❌ Error al enviar mensaje:", err);
        
        return;
      }
  
    } catch (err) {
      console.error("❌ Error en fetch:", err);
    }
  };

  // Manejar cambio de estado (bot/human)
  const handleStatusChange = async () => {
    if (!selectedConversation) return;

    // Estado actual
    const currentStatu = selectedConversation.statusConversation;

    // Determinar nuevo valor
    let newValue: "bot" | "human" = "bot";
    if (currentStatu === "bot" || currentStatu === "pending") {
      newValue = "human";
    } else if (currentStatu === "human") {
      newValue = "bot";
    }

    try {
      const res = await fetch(`${URL}/agents/changed/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: true,
          value: newValue,
          userPhone: selectedConversation.numberUser,
          senderId: selectedConversation.senderId,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        const updatedStatus = newValue === "human" ? "Transferred" : "Active";

        // Actualizar la lista
        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === selectedConversation.id
              ? {
                ...conv,
                status: updatedStatus,
                statusConversation: newValue,
              }
              : conv
          )
        );

        // Actualizar la conversación seleccionada
        setSelectedConversation((prev) =>
          prev
            ? {
              ...prev,
              status: updatedStatus,
              statusConversation: newValue,
            }
            : prev
        );
      } else {
        console.error("Error desde el servidor:", data);
      }
    } catch (err) {
      console.error("Error al cambiar el estado:", err);
    }
  };

  // Manejar resolución de conversación
  const handleResolvedConversation: () => Promise<void> = async () => {
    if (!selectedConversation) return;

    try {
      const res = await fetch(`${URL}/agents/resolved/conversation/${selectedConversation.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" }
      });

      const data = await res.json();

      if (res.ok) {
        // Eliminar la conversación de la lista
        setConversations((prev) =>
          prev.filter((conv) => conv.id !== selectedConversation.id)
        );

        // Actualizar la referencia también
        conversationsRef.current = conversationsRef.current.filter(
          (conv) => conv.id !== selectedConversation.id
        );

        // Deseleccionar la conversación
        setSelectedConversation(null);
      } else {
        console.error("Error desde el servidor:", data);
      }
    } catch (error) {
      console.error("Error al cambiar el valor de la conversacion:", error);
    }
  };

  // Configurar WebSocket
  useEffect(() => {
    const protocol = window.location.protocol === "https:" ? "wss" : "ws";
    const wsUrl = `${protocol}://nebula-server-test-843813356799.us-central1.run.app`;
    // const wsUrl = `${URL}`; //TODO: Cambiar a servidor local
    // const ws = new WebSocket(`${protocol}://nebula-server-test-843813356799.us-central1.run.app`);

    let ws: WebSocket | null = null;
    let pingInterval: NodeJS.Timeout | null = null;
    let reconnectTimeout: NodeJS.Timeout | null = null;
    let reconnectAttempts = 0;
    const maxReconnectAttempts = 10;
    const baseReconnectDelay = 3000; // 3 seconds base delay

      // Mapa para rastrear mensajes por conversación
    const messageTracker = new Map<string, Set<string>>();

    const connectWebSocket = () => {
      if (pingInterval) clearInterval(pingInterval);
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
      
      ws = new WebSocket(wsUrl);
      
      ws.onopen = () => {
        console.log("Conectado al WebSocket");
        setWsConnectionStatus("connected");
        reconnectAttempts = 0;
        
        // La primera conversación cargada nos da la información de senderId que necesitamos
        const senderId = conversationsRef.current.length > 0 ? conversationsRef.current[0].senderId : null;
        
        // Solo registrarse cuando tengamos la información necesaria
        if (senderId && agentId) {
          try {
            const registrationMessage = {
              type: "register",
              agentId,
              organizationId,
              senderId
            };
            
            if (ws) {
              ws.send(JSON.stringify(registrationMessage));
            } else {
              console.warn("WebSocket is null, cannot send registration message.");
            }
            console.log("Registro enviado al WebSocket:", registrationMessage);
          } catch (error) {
            console.error("Error al enviar registro:", error);
          }
        } else {
          console.log("No se pudo registrar en WebSocket: falta información (senderId o agentId)");
        }
        
        // Ping para mantener la conexión activa
        pingInterval = setInterval(() => {
          if (ws && ws.readyState === WebSocket.OPEN) {
            try {
              ws.send(JSON.stringify({ type: "ping", timestamp: Date.now() }));
            } catch (error) {
              console.error("Error enviando ping:", error);
              if (ws) ws.close();
            }
          }
        }, 30000); // Ping cada 30 segundos
      };
      
      ws.onmessage = async (event) => {
        try {
          const data = JSON.parse(event.data);
          
          // Manejar mensaje de confirmación de registro
          if (data.type === "register_confirm") {
            console.log("Registro confirmado en salas:", data.rooms);
            return;
          }
          
          // Manejar respuesta a ping
          if (data.type === "pong") {
            // console.log("Pong recibido del servidor:", data.timestamp);
            return;
          }
          
          // Verificar broadcastId para evitar duplicados
          if (data.broadcastId && processedBroadcastIds.current.has(data.broadcastId)) {
            console.log(`Mensaje con broadcastId ${data.broadcastId} ya procesado, ignorando`);
            return;
          }
          
          // Si el mensaje tiene broadcastId, guardarlo
          if (data.broadcastId) {
            processedBroadcastIds.current.add(data.broadcastId);
            
            // Limpiar ids antiguos para evitar crecimiento infinito
            setTimeout(() => {
              processedBroadcastIds.current.delete(data.broadcastId);
            }, 60000); // Limpiar después de 1 minuto
          }
          
          // IMPORTANTE: Verificar si este mensaje es para nuestro senderId
          const currentSenderId = conversationsRef.current.length > 0 
            ? conversationsRef.current[0].senderId 
            : null;
            
          if (data.senderId && currentSenderId && data.senderId !== currentSenderId) {
            console.log(`Ignorando mensaje para otro senderId (${data.senderId} != ${currentSenderId})`);
            return;
          }
          
          // Si es una actualización de estado
          if (data.type === "status-update") {
            // Verificar si este status-update es para una de nuestras conversaciones
            const matchingConversation = conversationsRef.current.find(
              conv => conv.numberUser === data.numberUser
            );
            
            if (!matchingConversation) {
              console.log(`Ignorando actualización de estado para número desconocido: ${data.numberUser}`);
              return;
            }
            
            const newStatus = data.value === "human" 
              ? "Transferred" 
              : data.value === "pending" 
                ? "Pending" 
                : "Active";
            
            const statusMessages: Message[] = [];
            
            if (data.message?.trim()) {
              statusMessages.push({
                id: `${Date.now()}-user`,
                content: data.message,
                sender: "user",
                timestamp: new Date().toISOString(),
              });
            }
            
            if (data.messageBot?.trim()) {
              statusMessages.push({
                id: `${Date.now()}-agent`,
                content: data.messageBot,
                sender: "agent",
                timestamp: new Date().toISOString(),
              });
            }
            
            setConversations((prevConvs) => {
              let updatedConvs = prevConvs.map((conv) => {
                if (conv.numberUser === data.numberUser) {
                  const updatedMessages = [...conv.messages, ...statusMessages];
                  return {
                    ...conv,
                    messages: updatedMessages,
                    lastMessage: statusMessages.at(-1)?.content || conv.lastMessage,
                    messageCount: updatedMessages.length,
                    lastUpdated: new Date().toISOString(),
                    status: newStatus as Conversation["status"],
                    statusConversation: data.value,
                    isUnread: selectedConversation?.numberUser !== conv.numberUser,
                    lastMessageTimestamp: Date.now()
                  };
                }
                return conv;
              });
              
              // Ordenar las conversaciones por timestamp del último mensaje
              updatedConvs = updatedConvs.sort((a, b) => b.lastMessageTimestamp - a.lastMessageTimestamp);
              
              conversationsRef.current = updatedConvs;
              return updatedConvs;
            });
            
            // Actualizar conversación seleccionada si corresponde
            if (selectedConversation?.numberUser === data.numberUser) {
              setSelectedConversation((prev) =>
                prev
                  ? {
                    ...prev,
                    messages: [...prev.messages, ...statusMessages],
                    lastMessage: statusMessages.at(-1)?.content || prev.lastMessage,
                    messageCount: prev.messageCount + statusMessages.length,
                    lastUpdated: new Date().toISOString(),
                    status: newStatus,
                    statusConversation: data.value,
                  }
                  : prev
              );
              messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
            }
            
            return;
          }
          
          // Para mensajes de chat normales
          const conversationId = data.conversationId;
          
          // Si no tenemos id de conversación, no podemos procesar el mensaje
          if (!conversationId) {
            console.log("Mensaje sin conversationId, ignorando:", data);
            return;
          }
          
          // Verificar si la conversación existe en nuestro estado
          const targetConversation = conversationsRef.current.find(conv => conv.id === conversationId);
          if (!targetConversation) {
            console.log(`Ignorando mensaje para conversación desconocida: ${conversationId}`);
            return;
          }
          
          // Generar un ID único para el mensaje si no tiene uno
          const msgId = data.id || `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
          
          // Verificar si este mensaje ya existe en la conversación (duplicado)
          const existingMessage = targetConversation.messages.find(
            msg => msg.id === msgId || 
                 (msg.content === data.message && 
                  msg.sender === (data.sender === "agent" ? "agent" : "user") &&
                  Math.abs(new Date(msg.timestamp).getTime() - Date.now()) < 5000)
          );
          
          if (existingMessage) {
            console.log("Mensaje duplicado detectado, ignorando:", data.message?.substring(0, 20));
            return;
          }
          
          // Crear el nuevo mensaje
          const newMsg: Message = {
            id: msgId,
            content: data.message,
            sender: data.sender === "agent" ? "agent" : "user",
            timestamp: new Date().toISOString(),
            channelConfigId: data.channelConfigId,
          };
          
          // Si llega un mensaje del usuario y estamos viendo otra conversación, reproducir sonido
          if (data.sender === "user") {
            const isDifferentConversation = selectedConversation?.id !== conversationId;
            
            if ((targetConversation.statusConversation === "pending" || 
                 targetConversation.statusConversation === "human") && 
                isDifferentConversation) {
              playNotificationSound();
            }
          }
          
          // Actualizar el estado de conversaciones
          setConversations((prevConvs) => {
            const updatedConvs = prevConvs.map((conv) => {
              if (conv.id === conversationId) {
                const updatedMessages = [...conv.messages, newMsg];
                return {
                  ...conv,
                  messages: updatedMessages,
                  lastMessage: newMsg.content,
                  messageCount: updatedMessages.length,
                  lastUpdated: formatMessageTime(newMsg.timestamp),
                  isUnread: selectedConversation?.id !== conv.id,
                  lastMessageTimestamp: new Date(newMsg.timestamp).getTime()
                };
              }
              return conv;
            });
            
            // Ordenar por timestamp del último mensaje
            return updatedConvs.sort((a, b) => b.lastMessageTimestamp - a.lastMessageTimestamp);
          });
          
          // Actualizar la conversación seleccionada si corresponde
          if (selectedConversation?.id === conversationId) {
            setSelectedConversation((prev) => {
              if (!prev) return prev;
              
              const updatedMessages = [...prev.messages, newMsg];
              return {
                ...prev,
                messages: updatedMessages,
                lastMessage: newMsg.content,
                messageCount: updatedMessages.length,
                lastUpdated: formatMessageTime(newMsg.timestamp),
              };
            });
            
            // Scroll al fondo después de agregar mensaje
            scrollToBottom(true);
          }
        } catch (error) {
          console.error("Error procesando mensaje WebSocket:", error);
        }
      };
      
      ws.onerror = (error) => {
        console.error("Error en WebSocket:", error);
        setWsConnectionStatus("error");
      };
      
      ws.onclose = (event) => {
        console.log(`WebSocket cerrado con código: ${event.code}`);
        setWsConnectionStatus("disconnected");
        
        // Limpiar intervalos
        if (pingInterval) {
          clearInterval(pingInterval);
          pingInterval = null;
        }
        
        // Intentar reconectar con retroceso exponencial
        if (reconnectAttempts < maxReconnectAttempts) {
          reconnectAttempts++;
          const delay = Math.min(
            baseReconnectDelay * Math.pow(1.5, reconnectAttempts - 1),
            60000 
          );
          
          console.log(`🔄 Intentando reconectar (intento ${reconnectAttempts}/${maxReconnectAttempts}) en ${delay / 1000} segundos...`);
          
          reconnectTimeout = setTimeout(connectWebSocket, delay);
        } else {
          console.error("❌ Máximo de intentos de reconexión alcanzado.");
        }
      };
    };

    connectWebSocket();
    
    // Clean up function
    return () => {
      if (pingInterval) clearInterval(pingInterval);
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
      
      if (ws) {
        if (ws.readyState === WebSocket.OPEN) {
          try {
            const senderId = conversationsRef.current.length > 0 ? conversationsRef.current[0].senderId : null;
            
            ws.send(JSON.stringify({ 
              type: "unregister",
              agentId,
              senderId,
              organizationId
            }));
          } catch (err) {
            console.warn("Error al enviar mensaje de desconexión:", err);
          }
        }
        
        ws.close(1000, "Cierre normal");
        console.log("WebSocket cerrado por desmontaje del componente");
      }
    };
  }, [URL, selectedConversation?.id, agentId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedConversation(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Renderizado del componente principal
  return (
    <div className="flex flex-col p-6 gap-4 h-full">
      <div>
        <h1 className="text-2xl font-semibold text-text-dark">Conversaciones</h1>
        <p className="text-text-light">Gestionar y supervisar las interacciones con los clientes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 flex-1 h-[calc(100vh-10rem)]">
        {/* Lista de conversaciones */}
        <div className="lg:col-span-2 flex flex-col h-full">
          <div className="bg-white rounded-t-lg shadow-sm p-4 border-b border-gray-200">
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LuSearch size={16} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Buscar conversaciones..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light sm:text-sm"
              />
            </div>

            {/* <div className="space-y-2">
              <div className="flex flex-wrap gap-2"> */}
            <div className="space-y-2">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
                {[
                  { label: "Todos", value: "all", icon: <AlertCircle className="w-4 h-4" /> },
                  { label: "Activo", value: "Active", icon: <CheckCircle className="w-4 h-4" /> },
                  { label: "Pendiente", value: "Pending", icon: <Clock className="w-4 h-4" /> },
                  { label: "Transferido", value: "Transferred", icon: <RefreshCw className="w-4 h-4" /> },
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

              {/* <div className="flex items-center gap-2">
                <select
                  value={channelFilter}
                  onChange={(e) => setChannelFilter(e.target.value)}
                  className="appearance-none pl-3 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light sm:text-sm"
                >
                  <option value="all">All Channels</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Facebook">Facebook</option>
                  <option value="Web">Web</option>
                  <option value="Instagram">Instagram</option>
                </select>
                <LuFilter size={16} className="text-gray-400" />
              </div> */}
            </div>

          </div>

          <div className="flex-1 overflow-y-auto bg-white rounded-b-lg shadow-sm max-h-[calc(100vh-16rem)]">
            <h3 className="flex p-2 font-medium text-xs justify-center items-center text-gray-700 border-b shadow-xs border-gray-200">Conversaciones recientes</h3>

            {filteredConversations.length === 0 ? (
              <div className="p-4 text-center text-gray-500">No se encontraron conversaciones</div>
            ) : (
              <div>
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => {
                      setSelectedConversation(conversation);
                      setConversations((prev) =>
                        prev.map((conv) =>
                          conv.id === conversation.id ? { ...conv, isUnread: false } : conv
                        )
                      );
                    }}
                    className={`p-4 border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors
                      ${selectedConversation?.id === conversation.id ? "bg-gray-100" : ""}
                      ${conversation.isUnread ? "bg-blue-50" : ""}
                    `}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center">
                        <div className="relative mr-3">
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600">
                            {conversation.username.charAt(0)}
                          </div>
                          {conversation.isUnread && (
                            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-600 rounded-full border border-white shadow-sm"></span>
                          )}
                        </div>

                        <div>
                          <h4 className="font-medium text-sm">{conversation.username}</h4>
                          <div className="flex items-center text-sm text-gray-500">
                            <span className="mr-2 text-[13px]">{conversation.messageCount} mensajes</span>
                            <span>•</span>
                            <span className="ml-2">
                              {getChannelIcon(conversation.channel)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500 mt-2">{conversation.lastUpdated}</div>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center text-xs text-gray-500">
                        <LuClock size={12} className="mr-1" />
                        <span>Started {conversation.started}</span>
                      </div>
                      <div>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(conversation.status)}`}
                        >
                          {
                            conversation.status === "Active" ? "Activo"
                              : conversation.status === "Pending" ? "Pendiente" : "Transferido"
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Panel de chat */}
        <div className="lg:col-span-3 flex flex-col bg-white rounded-lg shadow-sm h-full overflow-hidden">
          {selectedConversation ? (
            <>
              {/* Cabecera del chat */}
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 mr-3">
                    {selectedConversation.username.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-medium text-md">{selectedConversation.username}</h3>
                    <div className="flex items-center text-xs text-gray-500">
                      <span className="flex items-center">
                        {getChannelIcon(selectedConversation.channel)}
                        <span className="ml-1">{selectedConversation.channel}</span>
                      </span>
                      <span className="mx-2">•</span>
                      <span>Started {selectedConversation.started}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {/* <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedConversation.status)}`}
                  >
                    {selectedConversation.status}
                  </span> */}
                  <Button variant="outline" size="sm" onClick={handleStatusChange}>
                    {
                      selectedConversation.statusConversation === "human"
                        ? "Abandonar chat"
                        : selectedConversation.statusConversation === "pending"
                          ? "Controlar chat"
                          : "Tomar el chat"
                    }
                  </Button>

                  {selectedConversation.statusConversation === "human" && (
                    <Button variant="outline" size="sm" className="bg-main text-white" onClick={handleResolvedConversation}>
                      Resuelto
                    </Button>
                  )}
                </div>
              </div>

              {/* Mensajes */}
              <div
                className="flex-1 overflow-y-auto bg-[#efeae2] p-4"
                style={{
                  backgroundImage: "url('https://wiftucmoxgpvkxbyhrmk.supabase.co/storage/v1/object/public/tucan-img/tucan-marketing-digital/bg-whatsapp.png')",
                  backgroundSize: "contain",
                  backgroundRepeat: "repeat",
                  backgroundPosition: "center",
                  position: "relative",
                  minHeight: "200px"
                }}
              >
                {selectedConversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`mb-4 flex ${message.sender === "agent" ? "justify-end" : "justify-start"}`}
                  >
                    {message.sender === "user" && (
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 mr-2">
                        {selectedConversation.username.charAt(0)}
                      </div>
                    )}

                    <div className={`max-w-[70%] ${message.sender === "agent" ? "order-1" : "order-2"}`}>
                      <div
                        className={`relative text-sm rounded-lg p-2 leading-snug ${message.sender === "agent"
                          ? "bg-[#d9fdd3] text-[#111821] rounded-br-none"
                          : "bg-white text-[#111821] rounded-tl-none shadow-sm"
                          }`}
                      >
                        <div className="pr-16 whitespace-pre-wrap break-words">
                          {message.content}
                        </div>

                        <span className="absolute bottom-1 right-2 text-[11px] text-gray-500 whitespace-nowrap">
                          {formatMessageTime(message.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Este div invisible marca el fondo para hacer scroll automático */}
                <div
                  ref={messagesEndRef}
                  style={{
                    height: "1px",
                    opacity: 0,
                  }}
                />
              </div>

              {/* Input para enviar mensajes */}
              <div className="p-4 border-t border-gray-200 mt-auto">
                {/* <div className="flex space-x-2">
                  <input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    disabled={selectedConversation.statusConversation !== "human"}
                    placeholder="Escribe un mensaje..."
                    className="flex-grow p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light disabled:opacity-50"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />

                  <Button onClick={handleSendMessage} disabled={selectedConversation.statusConversation !== "human"}>
                    Enviar
                  </Button>
                </div> */}

                <div className="flex flex-col space-y-2">
                  {/* Mensaje de advertencia si la conversación está inactiva por más de 24 horas */}
                  {selectedConversation && selectedConversation.messages.length > 0 &&
                    isMessageOlderThan24Hours(selectedConversation.messages[selectedConversation.messages.length - 1].timestamp) && (
                      <div className="bg-yellow-50 border border-yellow-200 rounded p-2 text-sm text-yellow-800">
                        <div className="flex items-center">
                          <AlertCircle className="w-4 h-4 mr-2" />
                          Esta conversación ha estado inactiva por más de 24 horas y no se pueden enviar nuevos mensajes.
                        </div>
                      </div>
                    )}

                  <div className="flex space-x-2">
                    <input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      disabled={
                        selectedConversation.statusConversation !== "human" ||
                        (selectedConversation.messages.length > 0 &&
                          isMessageOlderThan24Hours(selectedConversation.messages[selectedConversation.messages.length - 1].timestamp))
                      }
                      placeholder={
                        selectedConversation.statusConversation !== "human"
                          ? "Debes tomar el control para enviar mensajes..."
                          : (selectedConversation.messages.length > 0 &&
                            isMessageOlderThan24Hours(selectedConversation.messages[selectedConversation.messages.length - 1].timestamp))
                            ? "Conversación inactiva por más de 24h..."
                            : "Escribe un mensaje..."
                      }
                      className="flex-grow p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light disabled:opacity-50"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />

                    <Button
                      onClick={handleSendMessage}
                      disabled={
                        selectedConversation.statusConversation !== "human" ||
                        (selectedConversation.messages.length > 0 &&
                          isMessageOlderThan24Hours(selectedConversation.messages[selectedConversation.messages.length - 1].timestamp))
                      }
                    >
                      Enviar
                    </Button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-medium mb-2">No conversation selected</h3>
              <p className="text-center max-w-md">
                Select a conversation from the list to view the messages and interact with the customer.
              </p>
            </div>
          )}
        </div>
      </div>
    </div >
  );
}