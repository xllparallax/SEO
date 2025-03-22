import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from "react";
import { LuClock, LuEarth, LuFilter, LuInstagram, LuMessageCircle, LuSearch } from 'react-icons/lu';
import { Button } from '../../../components/ui/button';
import { RiFacebookCircleFill, RiWhatsappLine } from 'react-icons/ri';

export const Route = createFileRoute(
  '/_restaurants/(messages)/restaurants/messages',
)({
  component: RouteComponent,
})

// Tipos de datos
interface Message {
  id: string
  content: string
  sender: "user" | "agent"
  timestamp: string
}

interface Conversation {
  id: string
  username: string
  avatar: string
  lastMessage: string
  messageCount: number
  topic: string
  status: "Active" | "Resolved" | "Transferred"
  channel: "WhatsApp" | "Facebook" | "Web" | "Instagram"
  startTime: string
  lastUpdated: string
  messages: Message[]
}

function RouteComponent() {
  const [messages, setMessages] = useState<{ username: string; message: string }[]>([]);
  const [input, setInput] = useState("");
  const [socket, setSocket] = useState<WebSocket | null>(null);

  const [conversations, setConversations] = useState<Conversation[]>(sampleConversations)
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [newMessage, setNewMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [channelFilter, setChannelFilter] = useState("all")

  useEffect(() => {
    // Conectarse al WebSocket
    try {
      const ws = new WebSocket("ws://localhost:3000")

      ws.onopen = () => {
        console.log("✅ Conectado al WebSocket")
      }

      ws.onmessage = (event) => {
        const receivedMessage = JSON.parse(event.data)
        console.log("📩 Mensaje recibido del WebSocket:", receivedMessage)

        // Actualizar mensajes si pertenecen a la conversación seleccionada
        if (selectedConversation && receivedMessage.conversationId === selectedConversation.id) {
          const newMsg: Message = {
            id: Date.now().toString(),
            content: receivedMessage.message,
            sender: "user",
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          }

          setConversations((prev) =>
            prev.map((conv) =>
              conv.id === selectedConversation.id
                ? {
                  ...conv,
                  messages: [...conv.messages, newMsg],
                  lastMessage: newMsg.content,
                  lastUpdated: newMsg.timestamp,
                }
                : conv,
            ),
          )
        }
      }

      ws.onerror = (error) => {
        console.error("❌ Error en WebSocket:", error)
      }

      ws.onclose = () => {
        console.log("🔌 Conexión cerrada")
      }

      setSocket(ws)

      return () => {
        ws.close()
      }
    } catch (error) {
      console.error("Error al conectar con WebSocket:", error)
    }
  }, [selectedConversation])

  const sendMessage = () => {
    if (newMessage.trim() === "" || !selectedConversation) return

    const newMsg: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: "agent",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    // Actualizar la conversación con el nuevo mensaje
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === selectedConversation.id
          ? {
            ...conv,
            messages: [...conv.messages, newMsg],
            lastMessage: newMsg.content,
            lastUpdated: newMsg.timestamp,
          }
          : conv,
      ),
    )

    // Enviar mensaje por WebSocket
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(
        JSON.stringify({
          conversationId: selectedConversation.id,
          message: newMessage,
        }),
      )
    }

    setNewMessage("")
  }

  const filteredConversations = conversations.filter((conv) => {
    const matchesSearch =
      conv.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || conv.status === statusFilter
    const matchesChannel = channelFilter === "all" || conv.channel === channelFilter

    return matchesSearch && matchesStatus && matchesChannel
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-blue-100 text-blue-800"
      case "Resolved":
        return "bg-green-100 text-green-800"
      case "Transferred":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case "WhatsApp":
        return <RiWhatsappLine />
      case "Facebook":
        return <RiFacebookCircleFill />
      case "Instagram":
        return <LuInstagram />
      case "Web":
        return <LuEarth />
      default:
        return <LuMessageCircle />
    }
  }

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-text-dark">Conversaciones</h1>
        <p className="text-text-light">Gestionar y supervisar las interacciones con los clientes</p>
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
                  <option value="Resolved">Resolved</option>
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
            <h3 className="p-4 font-medium text-gray-700 border-b border-gray-200">Recent Conversations</h3>

            {filteredConversations.length === 0 ? (
              <div className="p-4 text-center text-gray-500">No conversations found</div>
            ) : (
              <div>
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={`p-4 border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors ${selectedConversation?.id === conversation.id ? "bg-gray-100" : ""
                      }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center">
                        <div className="w-8 h-8 mr-3 flex-shrink-0 bg-gray-200 rounded-full flex items-center justify-center text-gray-600">
                          {conversation.username.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-medium">{conversation.username}</h4>
                          <div className="flex items-center text-sm text-gray-500">
                            <span className="mr-2">{conversation.messageCount} messages</span>
                            <span>•</span>
                            <span className="ml-2">{conversation.topic}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">{conversation.lastUpdated}</div>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center text-xs text-gray-500">
                        <LuClock size={12} className="mr-1" />
                        <span>Started {conversation.startTime}</span>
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
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">{selectedConversation.username}</h3>
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="flex items-center">
                        {getChannelIcon(selectedConversation.channel)}
                        <span className="ml-1">{selectedConversation.channel}</span>
                      </span>
                      <span className="mx-2">•</span>
                      <span className="ml-1">Started {selectedConversation.startTime}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedConversation.status)}`}
                  >
                    {selectedConversation.status}
                  </span>
                  <Button variant="outline" size="sm">
                    Take Over
                  </Button>
                </div>
              </div>

              {/* Mensajes */}
              <div className="flex-1 overflow-y-auto p-4 bg-gray-50 h-[calc(100vh-24rem)]">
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
                        className={`p-3 rounded-lg ${message.sender === "agent"
                          ? "bg-blue-600 text-white rounded-br-none"
                          : "bg-white text-gray-800 rounded-bl-none shadow-sm"
                          }`}
                      >
                        {message.content}
                      </div>
                      <div
                        className={`text-xs text-gray-500 mt-1 ${message.sender === "agent" ? "text-right" : "text-left"}`}
                      >
                        {message.timestamp}
                      </div>
                    </div>
                    {message.sender === "agent" && (
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white ml-2">
                        A
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Input para enviar mensajes */}
              <div className="p-4 border-t border-gray-200 mt-auto">
                <div className="flex space-x-2">
                  <input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Escribe un mensaje..."
                    className="flex-grow p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        sendMessage()
                      }
                    }}
                  />
                  <Button onClick={sendMessage}>Enviar</Button>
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
    </>
  );
}


// Datos de ejemplo
const sampleConversations: Conversation[] = [
  {
    id: "1",
    username: "María García",
    avatar: "",
    lastMessage: "We are 4 people and would like to come at 8:00 PM if possible.",
    messageCount: 8,
    topic: "Reservations",
    status: "Active",
    channel: "WhatsApp",
    startTime: "1:30 PM",
    lastUpdated: "1:45 PM",
    messages: [
      {
        id: "1",
        content: "Hello, I would like to make a reservation for tomorrow night.",
        sender: "user",
        timestamp: "1:30 PM",
      },
      {
        id: "2",
        content:
          "Hi there! I'd be happy to help you with a reservation. How many people will be in your party, and what time would you prefer?",
        sender: "agent",
        timestamp: "1:31 PM",
      },
      {
        id: "3",
        content: "We are 4 people and would like to come at 8:00 PM if possible.",
        sender: "user",
        timestamp: "1:32 PM",
      },
      {
        id: "4",
        content: "Let me check our availability for tomorrow at 8:00 PM for 4 people...",
        sender: "agent",
        timestamp: "1:33 PM",
      },
    ],
  },
  {
    id: "2",
    username: "Juan Pérez",
    avatar: "",
    lastMessage: "Thank you for the information!",
    messageCount: 6,
    topic: "Menu Information",
    status: "Resolved",
    channel: "Facebook",
    startTime: "12:15 PM",
    lastUpdated: "12:30 PM",
    messages: [
      {
        id: "1",
        content: "Do you have vegetarian options on your menu?",
        sender: "user",
        timestamp: "12:15 PM",
      },
      {
        id: "2",
        content:
          "Yes, we have several vegetarian options! Our chef has created a special vegetarian menu that includes pasta, salads, and plant-based main courses.",
        sender: "agent",
        timestamp: "12:17 PM",
      },
      {
        id: "3",
        content: "That sounds great! Do you also have vegan options?",
        sender: "user",
        timestamp: "12:20 PM",
      },
      {
        id: "4",
        content: "We have vegan options as well. I can send you our full menu if you'd like to see all the options.",
        sender: "agent",
        timestamp: "12:22 PM",
      },
      {
        id: "5",
        content: "Yes, please send me the menu.",
        sender: "user",
        timestamp: "12:25 PM",
      },
      {
        id: "6",
        content: "Here is our menu: [Menu Link]. Let me know if you have any other questions!",
        sender: "agent",
        timestamp: "12:27 PM",
      },
      {
        id: "7",
        content: "Thank you for the information!",
        sender: "user",
        timestamp: "12:30 PM",
      },
    ],
  },
  {
    id: "3",
    username: "Ana Martínez",
    avatar: "",
    lastMessage: "I understand. I'll wait for the manager to contact me.",
    messageCount: 12,
    topic: "Complaint",
    status: "Transferred",
    channel: "Web",
    startTime: "2:00 PM",
    lastUpdated: "2:20 PM",
    messages: [
      {
        id: "1",
        content: "I had a bad experience at your restaurant yesterday. The service was very slow.",
        sender: "user",
        timestamp: "2:00 PM",
      },
      {
        id: "2",
        content: "I'm very sorry to hear about your experience. Could you provide more details about what happened?",
        sender: "agent",
        timestamp: "2:02 PM",
      },
      {
        id: "3",
        content: "We waited over an hour for our food, and when it arrived, one dish was cold.",
        sender: "user",
        timestamp: "2:05 PM",
      },
      {
        id: "4",
        content:
          "I sincerely apologize for this experience. This is not the level of service we aim to provide. I'll need to transfer this to our restaurant manager who will contact you directly to resolve this issue.",
        sender: "agent",
        timestamp: "2:10 PM",
      },
      {
        id: "5",
        content: "I understand. I'll wait for the manager to contact me.",
        sender: "user",
        timestamp: "2:15 PM",
      },
    ],
  },

]