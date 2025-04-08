import { createFileRoute } from "@tanstack/react-router";
import { authClient } from "../../../../../../lib/auth-client";
import { useEffect, useRef, useState } from "react";
import { RiFacebookCircleFill, RiWhatsappLine } from "react-icons/ri";
import {
  LuClock,
  LuEarth,
  LuFilter,
  LuInstagram,
  LuMessageCircle,
  LuSearch,
} from "react-icons/lu";
import { Button } from "../../../../../components/ui/button";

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
  statusConversation: "bot" | "pending" | "human";
  channel: "WhatsApp" | "Facebook" | "Web" | "Instagram";
  startTime: string;
  started: string;
  lastUpdated: string;
  channelConfigId?: string;
  messages: Message[];
  isUnread?: boolean;
}

function RouteComponent() {
  // const { data: userData, isLoading } = useQuery(userQueryOptions);
  const { data: sessionData } = authClient.useSession();
  const agentId = sessionData?.user?.agentId;
  console.log("Id del agente: ", agentId);

  // const organizationId = sessionData?.organizationId || undef

  const [messages, setMessages] = useState<
    { username: string; message: string }[]
  >([]);
  const [input, setInput] = useState("");
  const [socket, setSocket] = useState<WebSocket | null>(null);

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [channelFilter, setChannelFilter] = useState("all");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const conversationsRef = useRef<Conversation[]>([]);
  const agentIdRef = useRef<string | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const playNotificationSound = () => {
    const audio = new Audio("/sound/confident-543.mp3");
    audio.volume = 0.5; // opcional
    audio.play().catch((err) => {
      console.warn("No se pudo reproducir el sonido:", err);
    });
  };

  const sendMessage = async () => {
    const organizationId = sessionData?.user?.organizationId || undefined;
    // console.log(organizationId)

    if (!selectedConversation) return;

    // No permitir enviar si no está en estado "human"
    if (selectedConversation.statusConversation !== "human") {
      console.warn(
        "❌ No puedes enviar mensajes si no has tomado el control (Take Over)"
      );
      return;
    }

    console.log(selectedConversation.senderId);

    if (newMessage.trim() === "") return;

    try {
      const msgToSend = newMessage;
      setNewMessage("");

      const res = await fetch("http://localhost:3000/agents/message/client", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber: selectedConversation.numberUser,
          message: msgToSend,
          senderId: selectedConversation.senderId,
          channelConfigId: selectedConversation.channelConfigId,
          organzationId: organizationId,
        }),
      });
      console.log(res);

      if (!res.ok) {
        const err = await res.json();
        console.error("❌ Error al enviar mensaje:", err);
        return;
      }
    } catch (err) {
      console.error("❌ Error en fetch:", err);
    }
  };

  useEffect(() => {
    if (sessionData?.user?.agentId) {
      agentIdRef.current = sessionData.user.agentId;
      console.log("✅ Agent ID guardado en ref:", agentIdRef.current);
    }
  }, [sessionData]);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        // const agentId = "ee3c08f8-50e3-4c9d-bac7-64014ac65bda"
        // const agentId = data?.user?.agentId || undefined

        // console.log(agentId)
        if (!agentId) return;

        const response = await fetch(
          `http://localhost:3000/agents/get/chat/context?agentId=${agentId}`
        );
        const dataContext = await response.json();

        const mappedConversations: Conversation[] = dataContext.map(
          (conv: any) => {
            const messages: Message[] = conv.messages.map((msg: any) => ({
              id: msg.id,
              content: msg.message,
              sender: msg.sender,
              // timestamp: new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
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
              status:
                conv.statu === "human"
                  ? "Transferred"
                  : conv.statu === "pending"
                    ? "Pending"
                    : "Active",
              statusConversation: conv.statu,
              channel: "WhatsApp",
              channelConfigId:
                conv.channelConfigId || messages[0]?.channelConfigId,
              started: new Date(conv?.started || Date.now()).toLocaleString(
                "es-CO",
                {
                  hour: "2-digit",
                  minute: "2-digit",
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour12: false,
                }
              ), //.replace(',', ' •'),
              startTime: new Date(
                messages[0]?.timestamp || Date.now()
              ).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              lastUpdated: new Date(
                messages[messages.length - 1]?.timestamp || Date.now()
              ).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              messages,
            };
          }
        );

        setConversations(mappedConversations);
        conversationsRef.current = mappedConversations;
      } catch (error) {
        console.error("Error al obtener las conversaciones:", error);
      }
    };

    fetchConversations();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [selectedConversation?.messages.length]);

  const filteredConversations = conversations.filter((conv) => {
    const matchesSearch =
      conv.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || conv.status === statusFilter;
    const matchesChannel =
      channelFilter === "all" || conv.channel === channelFilter;

    return matchesSearch && matchesStatus && matchesChannel;
  });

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
      const res = await fetch("http://localhost:3000/agents/changed/status", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: true,
          value: newValue,
          userPhone: selectedConversation.numberUser,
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
        console.error("❌ Error desde el servidor:", data);
      }
    } catch (err) {
      console.error("❌ Error al cambiar el estado:", err);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        // return "bg-blue-100 text-blue-800"
        return "bg-green-100 text-green-800";
      case "Resolved":
        return "bg-green-200 text-green-800";
      case "Transferred":
        return "bg-red-100 text-red-800";
      default:
        return "bg-yellow-100 text-yellow-800";
      // return "bg-gray-100 text-gray-800"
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

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3000");

    ws.onopen = () => {
      console.log("Conectado al WebSocket");
    };

    ws.onmessage = async (event) => {
      const data = JSON.parse(event.data);
      const timestamp = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      //* Capturar un mensaje de entrada de un usuario nuevo
      const exists = conversationsRef.current.some(
        (conv) => conv.id === data.conversationId
      );

      if (!exists) {
        try {
          // const agentId = data?.user?.agentId || undefined
          // console.log(agentId)
          const agentId = agentIdRef.current;

          if (!agentId) {
            console.warn("Agent ID aún no disponible en WebSocket");
            return;
          }

          const response = await fetch(
            `http://localhost:3000/agents/get/chat/context?agentId=${agentId}`
          );
          const dataContext = await response.json();

          const mappedConversations: Conversation[] = dataContext.map(
            (conv: any) => {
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
                status:
                  conv.statu === "human"
                    ? "Transferred"
                    : conv.statu === "pending"
                      ? "Pending"
                      : "Active",
                statusConversation: conv.statu,
                channel: "WhatsApp",
                channelConfigId:
                  conv.channelConfigId || messages[0]?.channelConfigId,
                started: new Date(conv?.started || Date.now()).toLocaleString(
                  "es-CO",
                  {
                    hour: "2-digit",
                    minute: "2-digit",
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour12: false,
                  }
                ),
                startTime: new Date(
                  messages[0]?.timestamp || Date.now()
                ).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
                lastUpdated: new Date(
                  messages[messages.length - 1]?.timestamp || Date.now()
                ).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
                messages,
              };
            }
          );

          setConversations(mappedConversations);
          conversationsRef.current = mappedConversations;
          playNotificationSound();
        } catch (error) {
          console.error("Error recargando conversaciones:", error);
        }

        return;
      }

      if (data.type === "status-update") {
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
              };
            }
            return conv;
          });

          const movedConv = updatedConvs.find(
            (c) => c.numberUser === data.numberUser
          );
          updatedConvs = updatedConvs.filter(
            (c) => c.numberUser !== data.numberUser
          );
          if (movedConv) updatedConvs.unshift(movedConv);

          conversationsRef.current = updatedConvs;
          return updatedConvs;
        });

        if (selectedConversation?.numberUser === data.numberUser) {
          setSelectedConversation((prev) =>
            prev
              ? {
                  ...prev,
                  messages: [...prev.messages, ...statusMessages],
                  lastMessage:
                    statusMessages.at(-1)?.content || prev.lastMessage,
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

      // Mensaje normal
      if (data.sender === "user") {
        const found = conversationsRef.current.find(
          (conv) => conv.id === data.conversationId
        );

        //Solo reproducir si no estamos viendo esa conversación (opcional)
        const isDifferentConversation =
          selectedConversation?.id !== data.conversationId;

        if (
          (found?.statusConversation === "pending" ||
            found?.statusConversation === "human") &&
          isDifferentConversation // Opcional: evitar sonido si ya la tienes abierta
        ) {
          playNotificationSound();
        }
      }

      const newMsg: Message = {
        id: Date.now().toString(),
        content: data.message,
        sender: data.sender === "agent" ? "agent" : "user",
        timestamp: new Date().toISOString(),
      };

      setConversations((prevConvs) => {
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
            };
          }
          return conv;
        });

        const movedConv = updatedConvs.find(
          (c) => c.id === data.conversationId
        );
        updatedConvs = updatedConvs.filter((c) => c.id !== data.conversationId);
        if (movedConv) updatedConvs.unshift(movedConv);

        conversationsRef.current = updatedConvs;
        return updatedConvs;
      });

      if (selectedConversation?.id === data.conversationId) {
        setSelectedConversation((prev) =>
          prev
            ? {
                ...prev,
                messages: [...prev.messages, newMsg],
                lastMessage: newMsg.content,
                messageCount: prev.messageCount + 1,
                lastUpdated: timestamp,
              }
            : prev
        );
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    };

    ws.onerror = (error) => {
      console.error("Error en WebSocket:", error);
    };

    ws.onclose = () => {
      console.log("Conexión cerrada");
    };

    setSocket(ws);

    return () => {
      ws.close();
    };
  }, [selectedConversation]);

  return (
    <>
      <div className="p-6 flex-1 flex flex-col h-full overflow-y-auto gap-4">
        <div className="">
          <h1 className="text-2xl font-semibold text-text-dark bg-">
            Conversaciones
          </h1>
          <p className="text-text-light">
            Gestionar y supervisar las interacciones con los clientes
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
          {/* Lista de conversaciones */}
          <div className="lg:col-span-1 flex flex-col">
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

              <div className="flex space-x-2">
                <div className="relative flex-1">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="appearance-none block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light sm:text-sm"
                  >
                    <option value="all">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Resolved">Pending</option>
                    <option value="Transferred">Transferred</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <LuFilter size={16} className="text-gray-400" />
                  </div>
                </div>

                <div className="relative flex-1">
                  <select
                    value={channelFilter}
                    onChange={(e) => setChannelFilter(e.target.value)}
                    className="appearance-none block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light sm:text-sm"
                  >
                    <option value="all">All Channels</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Web">Web</option>
                    <option value="Instagram">Instagram</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <LuFilter size={16} className="text-gray-400" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-white rounded-b-lg shadow-sm max-h-[calc(100vh-16rem)]">
              <h3 className="p-4 font-medium text-gray-700 border-b border-gray-200">
                Recent Conversations
              </h3>

              {filteredConversations.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  No conversations found
                </div>
              ) : (
                <div>
                  {filteredConversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      onClick={() => {
                        setSelectedConversation(conversation);
                        setConversations((prev) =>
                          prev.map((conv) =>
                            conv.id === conversation.id
                              ? { ...conv, isUnread: false }
                              : conv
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
                              {/* <img src="https://wiftucmoxgpvkxbyhrmk.supabase.co/storage/v1/object/public/tucan-img/tucan-marketing-digital/avatar-whatsapp-user.avif"
                                alt="avatar-whatsapp"
                              /> */}
                            </div>
                            {conversation.isUnread && (
                              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-600 rounded-full border border-white shadow-sm"></span>
                            )}
                          </div>

                          <div>
                            <h4 className="font-medium">
                              {conversation.username}
                            </h4>
                            <div className="flex items-center text-sm text-gray-500">
                              <span className="mr-2">
                                {conversation.messageCount} messages
                              </span>
                              <span>•</span>
                              <span className="ml-2">
                                {/* {conversation.topic} */}
                                {getChannelIcon(conversation.channel)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          {conversation.lastUpdated}
                        </div>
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
                            {conversation.status}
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
          <div className="lg:col-span-2 flex flex-col bg-white rounded-lg shadow-sm h-[calc(100vh-8rem)] overflow-hidden">
            {selectedConversation ? (
              <>
                {/* Cabecera del chat */}
                <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 mr-3">
                      {selectedConversation.username.charAt(0)}
                      {/* <img src="https://wiftucmoxgpvkxbyhrmk.supabase.co/storage/v1/object/public/tucan-img/tucan-marketing-digital/avatar-whatsapp-user.avif"
                        alt="avatar-whatsapp"
                      /> */}
                    </div>
                    <div>
                      <h3 className="font-medium text-lg">
                        {selectedConversation.username}
                      </h3>
                      <div className="flex items-center text-sm text-gray-500">
                        <span className="flex items-center">
                          {getChannelIcon(selectedConversation.channel)}
                          <span className="ml-1">
                            {selectedConversation.channel}
                          </span>
                        </span>
                        <span className="mx-2">•</span>
                        <span className="ml-1">
                          Started {selectedConversation.started}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedConversation.status)}`}
                    >
                      {selectedConversation.status}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleStatusChange}
                    >
                      {selectedConversation.statusConversation === "human"
                        ? "Give Up"
                        : selectedConversation.statusConversation === "pending"
                          ? "Over Control"
                          : "Take Over"}
                    </Button>
                  </div>
                </div>

                {/* Mensajes */}
                <div className="flex-1 overflow-y-auto p-4 bg-[#e5ddd5] h-[calc(100vh-24rem)]">
                  {selectedConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`mb-4 flex ${message.sender === "agent" ? "justify-end" : "justify-start"}`}
                    >
                      {message.sender === "user" && (
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 mr-2">
                          {selectedConversation.username.charAt(0)}
                          {/* <img src="https://wiftucmoxgpvkxbyhrmk.supabase.co/storage/v1/object/public/tucan-img/tucan-marketing-digital/avatar-whatsapp-user.avif"
                            alt="avatar-whatsapp"
                          /> */}
                        </div>
                      )}
                      <div
                        className={`max-w-[70%] ${message.sender === "agent" ? "order-1" : "order-2"}`}
                      >
                        <div
                          className={`p-3 rounded-lg ${
                            message.sender === "agent"
                              ? "bg-main text-white rounded-br-none"
                              : "bg-white text-gray-800 rounded-bl-none shadow-sm"
                          }`}
                        >
                          {message.content}
                        </div>
                        <div
                          className={`text-xs text-gray-500 mt-1 ${message.sender === "agent" ? "text-right" : "text-left"}`}
                        >
                          {new Date(message.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false,
                          })}
                        </div>
                      </div>
                      {message.sender === "agent" && (
                        <div className="w-8 h-8 bg-main-light text-white rounded-full flex items-center justify-center ml-2 mr-1">
                          A
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Este div invisible marca el fondo para hacer scroll automático */}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input para enviar mensajes */}
                <div className="p-4 border-t border-gray-200 mt-auto">
                  <div className="flex space-x-2">
                    <input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      disabled={
                        selectedConversation?.statusConversation !== "human"
                      }
                      placeholder="Escribe un mensaje..."
                      className="flex-grow p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light disabled:opacity-50"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          sendMessage();
                        }
                      }}
                    />

                    <Button
                      onClick={sendMessage}
                      disabled={
                        selectedConversation?.statusConversation !== "human"
                      }
                    >
                      Enviar
                    </Button>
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
                <h3 className="text-xl font-medium mb-2">
                  No conversation selected
                </h3>
                <p className="text-center max-w-md">
                  Select a conversation from the list to view the messages and
                  interact with the customer.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
