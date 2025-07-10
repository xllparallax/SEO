import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { RiFacebookCircleFill, RiWhatsappLine } from "react-icons/ri";
import {
  LuEarth,
  LuInstagram,
  LuMessageCircle,
  LuSearch,
  LuArrowLeft,
  LuX
} from "react-icons/lu";
import { AlertCircle, CheckCircle, Clock, Loader2, RefreshCw } from 'lucide-react';
import { Button } from "../../../../../components/ui/button";
import { useAuth } from "../../../../../context/auth"
import { Section } from "../../../../../components/ui/section";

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

  // Estado para controlar la vista móvil
  const [isMobileView, setIsMobileView] = useState(false);
  const [showConversationList, setShowConversationList] = useState(true);

  // Referencias
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const conversationsRef = useRef<Conversation[]>([]);
  const agentIdRef = useRef<string | null>(null);

  // WebSocket
  const processedMessagesRef = useRef<Set<string>>(new Set());
  const sentMessageIdsRef = useRef<Set<string>>(new Set());
  const selectedConversationRef = useRef<Conversation | null>(null);
  const [wsConnectionStatus, setWsConnectionStatus] = useState<"disconnected" | "connected" | "error">("disconnected");
  const channelConfigRef = useRef<{ id: string, senderId: string | null } | null>(null);
  const processedBroadcastIds = useRef<Set<string>>(new Set());

  const [isLoading, setIsLoading] = useState(true);

  // Detectar si es vista móvil
  useEffect(() => {
    const checkMobileView = () => {
      const isMobile = window.innerWidth < 1024; // lg breakpoint
      setIsMobileView(isMobile);

      // En móvil, mostrar lista por defecto si no hay conversación seleccionada
      if (isMobile && !selectedConversation) {
        setShowConversationList(true);
      }
    };

    checkMobileView();
    window.addEventListener('resize', checkMobileView);
    return () => window.removeEventListener('resize', checkMobileView);
  }, [selectedConversation]);

  // Función para manejar selección de conversación en móvil
  const handleConversationSelect = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === conversation.id ? { ...conv, isUnread: false } : conv
      )
    );

    // En móvil, ocultar la lista y mostrar el chat
    if (isMobileView) {
      setShowConversationList(false);
    }
  };

  // Función para volver a la lista en móvil
  const handleBackToList = () => {
    if (isMobileView) {
      setShowConversationList(true);
      setSelectedConversation(null);
    }
  };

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
        return "border-blue-500 shadow-blue-200 text-blue-800 dark:text-blue-400";
      case "Transferred":
        return "border-red-500 shadow-red-200 text-red-800 dark:text-red-400";
      case "Pending":
        return "border-yellow-500 shadow-yellow-200 text-yellow-800 dark:text-yellow-400";
      default:
        return "border-gray-500 shadow-gray-200 text-gray-800 dark:text-gray-400";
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
  const fetchConversations = async () => {
    setIsLoading(true);

    try {
      if (!agentId) return;

      const response = await fetch(`${URL}/agents/get/chat/context/${agentId}/v2`);
      const dataContext = await response.json();

      const mappedConversations: Conversation[] = dataContext.map((conv: any) => {
        const messages: Message[] = conv.messages.map((msg: any) => ({
          id: msg.id,
          content: msg.message,
          sender: msg.sender,
          timestamp: msg.createdAt,
          channelConfigId: msg.channelConfigId,
        }));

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
          lastMessageTimestamp
        };
      });

      const sortedConversations = mappedConversations.sort((a, b) =>
        b.lastMessageTimestamp - a.lastMessageTimestamp
      );

      setConversations(sortedConversations);
      conversationsRef.current = sortedConversations;
    } catch (error) {
      console.error("Error al obtener las conversaciones:", error);
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    }
  };

  useEffect(() => {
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
    const differenceMs = currentTime - lastMessageTime;
    return differenceMs > 86400000;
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

      const messageId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
      sentMessageIdsRef.current.add(messageId);

      const optimisticMessage: Message = {
        id: messageId,
        content: msgToSend,
        sender: "agent",
        timestamp: new Date().toISOString(),
        channelConfigId: selectedConversation.channelConfigId,
      };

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

      scrollToBottom();

      const res = await fetch(`${URL}/agents/message/client`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber: selectedConversation.numberUser,
          message: msgToSend,
          senderId: selectedConversation.senderId,
          channelConfigId: selectedConversation.channelConfigId,
          organzationId: organizationId,
          messageId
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

    const currentStatu = selectedConversation.statusConversation;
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
          agentId: agentId
        }),
      });

      const data = await res.json();

      if (res.ok) {
        const updatedStatus = newValue === "human" ? "Transferred" : "Active";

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
        setConversations((prev) =>
          prev.filter((conv) => conv.id !== selectedConversation.id)
        );

        conversationsRef.current = conversationsRef.current.filter(
          (conv) => conv.id !== selectedConversation.id
        );

        setSelectedConversation(null);

        // En móvil, volver a la lista
        if (isMobileView) {
          setShowConversationList(true);
        }
      } else {
        console.error("Error desde el servidor:", data);
      }
    } catch (error) {
      console.error("Error al cambiar el valor de la conversacion:", error);
    }
  };

  // WebSocket effect (manteniendo la lógica original)
  useEffect(() => {
    const protocol = window.location.protocol === "https:" ? "wss" : "ws";
    const ws = new WebSocket(`${protocol}://nebula-server-test-843813356799.us-central1.run.app`);
    // const ws = new WebSocket(`${URL}`);

    // Añadir ping para mantener la conexión activa
    let pingInterval: number | null = null;

    ws.onopen = () => {
      console.log("Conectado al WebSocket");

      // Configurar ping cada 30 segundos para mantener la conexión viva
      pingInterval = window.setInterval(() => {
        if (ws && ws.readyState === WebSocket.OPEN) {
          try {
            ws.send(JSON.stringify({ type: "ping", timestamp: Date.now() }));
          } catch (error) {
            console.error("Error enviando ping:", error);
          }
        }
      }, 30000); // Ping cada 30 segundos

      // Opcional: Registrarse con el agentId si está disponible
      if (agentId) {
        try {
          const senderId = conversationsRef.current.length > 0 ? conversationsRef.current[0].senderId : null;

          const registrationMessage = {
            type: "register",
            agentId,
            organizationId,
            senderId
          };

          ws.send(JSON.stringify(registrationMessage));
          console.log("Registro enviado al WebSocket:", registrationMessage);
        } catch (error) {
          console.error("Error al enviar registro:", error);
        }
      }
    };

    ws.onmessage = async (event) => {
      const data = JSON.parse(event.data);

      // Manejar respuesta a ping
      if (data.type === "pong") {
        // console.log("Pong recibido:", data.timestamp);
        return;
      }

      // Manejar mensaje de confirmación de registro
      if (data.type === "register_confirm") {
        console.log("Registro confirmado en salas:", data.rooms);
        return;
      }

      const timestamp = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).replace(".", "").toLowerCase();

      // Verificar primero si se trata de una conversación resuelta
      const isResolvedConversation = conversationsRef.current.some(
        conv => conv.id === data.conversationId && conv.conversationValue === "resolved"
      );

      // Si es una conversación resuelta y no es una actualización específica de estado, ignoramos
      if (isResolvedConversation && data.type !== "status-update") {
        console.log("Ignorando mensaje de conversación resuelta:", data.conversationId);
        return;
      }

      // Verificar si es un nuevo usuario
      const conversationExists = conversationsRef.current.some(
        (conv) => conv.id === data.conversationId
      );

      if (!conversationExists) {
        try {
          const agentId = agentIdRef.current;

          if (!agentId) {
            console.warn("Agent ID aún no disponible en WebSocket");
            return;
          }

          // Recargar conversaciones
          const response = await fetch(`${URL}/agents/get/chat/context/${agentId}/v2`);
          const dataContext = await response.json();

          // Filtrar conversaciones resueltas antes de procesarlas
          const filteredDataContext = dataContext.filter(
            (conv: any) => conv.conversationValue !== "resolved"
          );

          const mappedConversations: Conversation[] = filteredDataContext.map((conv: any) => {
            const messages: Message[] = conv.messages.map((msg: any) => ({
              id: msg.id,
              content: msg.message,
              sender: msg.sender,
              timestamp: msg.createdAt,
              channelConfigId: msg.channelConfigId,
            }));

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
              lastMessageTimestamp: messages.length > 0
                ? new Date(messages[messages.length - 1].timestamp).getTime()
                : 0
            };
          });

          setConversations(mappedConversations);
          conversationsRef.current = mappedConversations;
          // playNotificationSound();
        } catch (error) {
          console.error("Error recargando conversaciones:", error);
        }
        return;
      }

      // Manejar actualizaciones de estado
      if (data.type === "status-update") {
        // Si la conversación se está marcando como resuelta, la ignoramos
        if (data.conversationValue === "resolved") {
          return;
        }

        const newStatus =
          data.value === "human"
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
                lastUpdated: timestamp,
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
                lastUpdated: timestamp,
                status: newStatus,
                statusConversation: data.value,
              }
              : prev
          );
          messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      // Manejar nuevos mensajes
      // Verificar si la conversación existe y no está resuelta
      const targetConversation = conversationsRef.current.find(conv => conv.id === data.conversationId);
      if (!targetConversation || targetConversation.conversationValue === "resolved") {
        return; // Ignorar mensajes para conversaciones resueltas
      }

      if (data.messageId && sentMessageIdsRef.current.has(data.messageId)) {
        return;
      }

      const messageUniqueKey = data.broadcastId || data.messageId || `${data.conversationId}-${data.message}-${data.sender}-${data.timestamp}`;
      if (processedMessagesRef.current.has(messageUniqueKey)) return;
      processedMessagesRef.current.add(messageUniqueKey);

      if (processedMessagesRef.current.size > 1000) {
        processedMessagesRef.current = new Set(Array.from(processedMessagesRef.current).slice(-500));
      }
      // if (data.sender === "user") {
      //   const isDifferentConversation = selectedConversation?.id !== data.conversationId;

      //   if (
      //     (targetConversation.statusConversation === "pending" || targetConversation.statusConversation === "human") &&
      //     isDifferentConversation
      //   ) {
      //     playNotificationSound();
      //   }
      // }

      const newMsg: Message = {
        id: Date.now().toString(),
        content: data.message,
        sender: data.sender === "agent" ? "agent" : "user",
        timestamp: new Date().toISOString(),
      };

      setConversations((prevConvs) => {
        // Ignorar mensajes para conversaciones que ya no están en la lista
        if (!prevConvs.some(conv => conv.id === data.conversationId)) {
          return prevConvs;
        }

        let updatedConvs = prevConvs.map((conv) => {
          if (conv.id === data.conversationId) {
            const updatedMessages = [...conv.messages, newMsg];
            return {
              ...conv,
              messages: updatedMessages,
              lastMessage: newMsg.content,
              messageCount: updatedMessages.length,
              lastUpdated: timestamp,
              isUnread: selectedConversation?.id !== conv.id,
              lastMessageTimestamp: new Date(newMsg.timestamp).getTime()
            };
          }
          return conv;
        });

        updatedConvs = updatedConvs.sort((a, b) => b.lastMessageTimestamp - a.lastMessageTimestamp);
        conversationsRef.current = updatedConvs;
        return updatedConvs;
      });

      // Actualizar conversación seleccionada si corresponde
      if (selectedConversation?.id === data.conversationId) {
        setConversations(prev => prev.map(conv =>
          conv.id === data.conversationId ? { ...conv, isUnread: false } : conv
        ));

        setSelectedConversation((prev) => {
          if (!prev) return prev;
          const updatedMessages = [...prev.messages, newMsg];

          return {
            ...prev,
            messages: updatedMessages,
            lastMessage: newMsg.content,
            messageCount: updatedMessages.length,
            lastUpdated: timestamp,
          };
        });
        scrollToBottom(true);
      }
    };

    ws.onerror = (error) => {
      console.error("Error en WebSocket:", error);
    };

    ws.onclose = () => {
      console.log("Conexión cerrada");

      // Limpiar ping interval
      if (pingInterval) {
        clearInterval(pingInterval);
        pingInterval = null;
      }
    };

    // Limpieza al desmontar
    return () => {
      // Limpiar ping interval
      if (pingInterval) {
        clearInterval(pingInterval);
      }

      // Enviar mensaje de desregistro antes de cerrar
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

      ws.close();
    };
  }, [URL, selectedConversation?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isMobileView) {
          setShowConversationList(true);
          setSelectedConversation(null);
        } else {
          setSelectedConversation(null);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileView]);

  // Componente de skeleton para una conversación
  const ConversationSkeleton = () => (
    <div className="p-4 border-b border-gray-200 animate-pulse">
      <div className="flex justify-between items-start mb-1">
        <div className="flex items-center">
          <div className="relative mr-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
          </div>
          <div>
            <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
            <div className="h-3 bg-gray-200 rounded w-32"></div>
          </div>
        </div>
        <div className="h-3 bg-gray-200 rounded w-16"></div>
      </div>
      <div className="flex justify-between items-center mt-2">
        <div className="h-3 bg-gray-200 rounded w-20"></div>
        <div className="h-5 bg-gray-200 rounded-full w-16"></div>
      </div>
    </div>
  );

  // Renderizado del componente principal
  return (
    <Section>
      <div className="flex flex-col h-screen lg:p-2 lg:gap-4">
        {/* Header - Siempre visible */}
        <div className="p-4 lg:p-0">
          <h1 className="text-xl lg:text-2xl font-semibold text-dark dark:text-white">Conversaciones</h1>
          <p className="text-sm lg:text-base text-light dark:text-gray-400">Gestionar y supervisar las interacciones con los clientes</p>
        </div>

        {/* Container principal */}
        <div className="flex-1 flex flex-col lg:grid lg:grid-cols-5 lg:gap-6 min-h-0">

          {/* Lista de conversaciones */}
          <div className={`
          lg:col-span-2 flex flex-col h-full overflow-y-auto
          ${isMobileView ? (showConversationList ? 'flex' : 'hidden') : 'flex'}
        `}>
            <div className="bg-white dark:bg-gray-800 lg:rounded-t-lg shadow-sm p-4 border-b border-gray-200">
              {/* Buscador */}
              <div className="relative mb-4">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LuSearch size={16} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Buscar conversaciones..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              {/* Filtros */}
              <div className="space-y-2">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-1">
                  {[
                    { label: "Todos", value: "all", icon: <AlertCircle className="w-3 h-3 lg:w-4 lg:h-4" /> },
                    { label: "Activo", value: "Active", icon: <CheckCircle className="w-3 h-3 lg:w-4 lg:h-4" /> },
                    { label: "Pendiente", value: "Pending", icon: <Clock className="w-3 h-3 lg:w-4 lg:h-4" /> },
                    { label: "Transferido", value: "Transferred", icon: <RefreshCw className="w-3 h-3 lg:w-4 lg:h-4" /> },
                  ].map((item) => (
                    <div key={item.value} className="relative flex justify-center">
                      <button
                        onClick={() => setStatusFilter(item.value)}
                        className={`flex items-center gap-1 py-2 px-1 lg:px-2 border-b-2 font-medium text-xs transition-all duration-200 ease-in-out w-full justify-center ${statusFilter === item.value
                          ? `shadow-sm ${getStatusColorNav(item.value)}`
                          : 'border-transparent text-gray-500 hover:text-gray-300 hover:border-gray-300'
                          }`}
                        aria-label={item.label}
                      >
                        <span className="flex items-center justify-center">
                          {getStatusIcon(item.value)}
                        </span>
                        <span className="">{item.label}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Lista de conversaciones */}
            <div className="flex-1 overflow-y-auto bg-white dark:bg-gray-800 lg:rounded-b-lg shadow-sm">
              <h3 className="flex p-2 font-medium text-xs justify-center items-center text-gray-700 dark:text-gray-400 border-b shadow-xs border-gray-200">
                Conversaciones recientes
              </h3>

              {isLoading ? (
                <div>
                  <div className="flex items-center justify-center p-4 border-b border-gray-200">
                    <Loader2 className="w-5 h-5 text-blue-600 animate-spin mr-2" />
                    <span className="text-sm text-gray-500 dark:text-gray-200">Cargando...</span>
                  </div>
                  {Array.from({ length: 3 }).map((_, index) => (
                    <ConversationSkeleton key={index} />
                  ))}
                </div>
              ) : filteredConversations.length === 0 ? (
                <div className="p-4 text-center text-gray-500 dark:text-gray-200">
                  No se encontraron conversaciones
                </div>
              ) : (
                <div>
                  {filteredConversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      onClick={() => handleConversationSelect(conversation)}
                      className={`p-3 lg:p-4 border-b border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 cursor-pointer transition-colors
                      ${selectedConversation?.id === conversation.id ? "bg-gray-100 dark:bg-gray-700" : ""}
                      ${conversation.isUnread ? "bg-blue-50 dark:bg-gray-700" : ""}
                    `}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <div className="flex items-center">
                          <div className="relative mr-3">
                            <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 text-sm lg:text-base">
                              {conversation.username.charAt(0)}
                            </div>
                            {conversation.isUnread && (
                              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-600 rounded-full border border-white shadow-sm"></span>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm lg:text-base dark:text-gray-100 truncate">
                              {conversation.username}
                            </h4>
                            <div className="flex items-center text-xs lg:text-sm text-gray-500 dark:text-gray-300">
                              <span className="mr-2">{conversation.messageCount} mensajes</span>
                              <span>•</span>
                              <span className="ml-2">
                                {getChannelIcon(conversation.channel)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-300">
                          {conversation.lastUpdated}
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center text-xs text-gray-500 dark:text-gray-300">
                          <Clock size={12} className="mr-1" />
                          <span className="truncate">Started {conversation.started}</span>
                        </div>
                        <div>
                          <span
                            className={`inline-flex items-center px-2 lg:px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(conversation.status)}`}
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
          <div className={`
          lg:col-span-3 flex flex-col bg-white dark:bg-gray-800 lg:rounded-lg shadow-sm h-full overflow-hidden
          ${isMobileView ? (showConversationList ? 'hidden' : 'flex') : 'flex'}
        `}>
            {selectedConversation ? (
              <>
                {/* Cabecera del chat */}
                <div className="p-3 lg:p-4 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
                  <div className="flex items-center w-full sm:w-auto">
                    {/* Botón de volver en móvil */}
                    {isMobileView && (
                      <button
                        onClick={handleBackToList}
                        className="mr-3 p-2 hover:bg-gray-900 rounded-full transition-colors"
                      >
                        <LuArrowLeft className="w-5 h-5 dark:text-white text-black" />
                      </button>
                    )}

                    <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 mr-3">
                      {selectedConversation.username.charAt(0)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm lg:text-base dark:text-gray-200 truncate">
                        {selectedConversation.username}
                      </h3>
                      <div className="flex flex-wrap items-center text-xs text-gray-500 dark:text-gray-300">
                        <span className="flex items-center">
                          {getChannelIcon(selectedConversation.channel)}
                          <span className="ml-1">{selectedConversation.channel}</span>
                        </span>
                        <span className="mx-2">•</span>
                        <span className="truncate">Started {selectedConversation.started}</span>
                      </div>
                    </div>
                  </div>

                  {/* Botones de acción */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-1 w-full sm:w-auto">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleStatusChange}
                      className="flex justify-center items-center px-2 py-1.5 text-xs lg:text-sm dark:bg-indigo-600 dark:text-gray-300 w-full sm:w-auto text-center"
                    >
                      <span className="block w-full text-center leading-none">
                        {
                          selectedConversation.statusConversation === "human"
                            ? "Abandonar"
                            : selectedConversation.statusConversation === "pending"
                              ? "Controlar"
                              : "Tomar"
                        }
                      </span>
                    </Button>

                    {selectedConversation.statusConversation === "human" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleResolvedConversation}
                        className="flex justify-center items-center bg-main text-white px-2 py-1.5 text-xs lg:text-sm dark:bg-indigo-600 dark:text-gray-300 w-full sm:w-auto text-center"
                      >
                        <span className="block w-full text-center leading-none">
                          Resuelto
                        </span>
                      </Button>
                    )}
                  </div>
                </div>

                {/* Mensajes */}
                <div
                  className="flex-1 overflow-y-auto bg-[#efeae2] p-3 lg:p-4 dark:bg-[#161717]"
                  style={{
                    backgroundImage: "url('https://wiftucmoxgpvkxbyhrmk.supabase.co/storage/v1/object/public/tucan-img/tucan-marketing-digital/bg-whatsapp.png')",
                    backgroundSize: "contain",
                    backgroundRepeat: "repeat",
                    backgroundPosition: "center",
                    position: "relative",
                    minHeight: "200px",
                  }}
                >
                  {selectedConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`mb-3 lg:mb-4 flex ${message.sender === "agent" ? "justify-end" : "justify-start"}`}
                    >
                      {message.sender === "user" && (
                        <div className="w-6 h-6 lg:w-8 lg:h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 mr-2 text-xs lg:text-sm flex-shrink-0">
                          {selectedConversation.username.charAt(0)}
                        </div>
                      )}

                      <div className={`max-w-[85%] lg:max-w-[70%] ${message.sender === "agent" ? "order-1" : "order-2"}`}>
                        <div
                          className={`relative text-sm lg:text-base rounded-lg p-2 lg:p-3 leading-snug ${message.sender === "agent"
                            ? "bg-[#d9fdd3] text-[#111821] dark:bg-[#144d37] dark:text-white rounded-br-none"
                            : "bg-white text-[#111821] dark:bg-[#242626] dark:text-white rounded-tl-none shadow-sm"
                            }`}
                        >
                          <div className="pr-12 lg:pr-16 whitespace-pre-wrap break-words">
                            {message.content}
                          </div>

                          <span className="absolute bottom-1 right-2 text-[10px] lg:text-[11px] text-gray-500 dark:text-gray-200 whitespace-nowrap">
                            {formatMessageTime(message.timestamp)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div
                    ref={messagesEndRef}
                    style={{
                      height: "1px",
                      opacity: 0,
                    }}
                  />
                </div>

                {/* Input para enviar mensajes */}
                <div className="p-3 lg:p-4 border-t border-gray-200 mt-auto">
                  <div className="flex flex-col space-y-2">
                    {/* Mensaje de advertencia si la conversación está inactiva por más de 24 horas */}
                    {selectedConversation && selectedConversation.messages.length > 0 &&
                      isMessageOlderThan24Hours(selectedConversation.messages[selectedConversation.messages.length - 1].timestamp) && (
                        <div className="bg-yellow-50 border border-yellow-200 dark:border-yellow-400 rounded p-2 text-xs lg:text-sm text-yellow-800">
                          <div className="flex items-center">
                            <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                            <span>Esta conversación ha estado inactiva por más de 24 horas y no se pueden enviar nuevos mensajes.</span>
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
                        className="flex-grow p-2 lg:p-3 bg-gray-100 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:opacity-50"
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
                        className="px-3 lg:px-4 py-2 lg:py-3 text-sm"
                      >
                        Enviar
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-500 p-4">
                {isMobileView && (
                  <button
                    onClick={handleBackToList}
                    className="absolute top-4 left-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <LuArrowLeft className="w-5 h-5 " />
                  </button>
                )}

                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 lg:h-10 lg:w-10 text-gray-400"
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
                <h3 className="text-lg lg:text-xl font-medium mb-2">No conversation selected</h3>
                <p className="text-center max-w-md text-sm lg:text-base">
                  Select a conversation from the list to view the messages and interact with the customer.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}