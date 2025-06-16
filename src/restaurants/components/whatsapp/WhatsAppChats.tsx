import React, { useState, useEffect } from 'react';
import Card, { CardContent, CardHeader, CardTitle } from '../../../components/restaurants/Card';
import Badge from '../../../components/restaurants/Bagde';
import { Button } from '../../../components/ui/button';
import { MessageCircle, Users, Search, RefreshCw, Send } from 'lucide-react';
import { InputText } from '../../../components/ui/input'; 

interface Chat {
  id: string;
  name: string;
  lastMessage: string;
  lastMessageTime: number;
  unreadCount: number;
  isGroup: boolean;
  profilePicture: string | null;
  archived?: boolean;
  pinned?: boolean;
}

interface Message {
  id: string;
  fromMe: boolean;
  text: string;
  timestamp: number;
  status: string;
  type: string;
  participant?: string;
  media?: any;
}

interface WhatsAppChatsProps {
  connectionId: string;
  companyId: string;
  isConnected: boolean;
}

const WhatsAppChats: React.FC<WhatsAppChatsProps> = ({ 
  connectionId, 
  companyId,
  isConnected 
}) => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [sendingMessage, setSendingMessage] = useState(false);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3011/api';

  // Cargar chats
  const loadChats = async () => {
    if (!isConnected) return;
    
    setLoading(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/connections/${connectionId}/chats/${companyId}`
      );
      const data = await response.json();
      
      if (data.success) {
        setChats(data.data.chats);
      } else {
        console.error('Error loading chats:', data.error);
      }
    } catch (error) {
      console.error('Error loading chats:', error);
    } finally {
      setLoading(false);
    }
  };

  // Cargar mensajes de un chat
  const loadMessages = async (chatId: string) => {
    setMessagesLoading(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/connections/${connectionId}/chats/${chatId}/messages/${companyId}?limit=50`
      );
      const data = await response.json();
      
      if (data.success) {
        setMessages(data.data.messages);
      } else {
        console.error('Error loading messages:', data.error);
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setMessagesLoading(false);
    }
  };

  // Enviar mensaje
  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedChat || sendingMessage) return;
    
    setSendingMessage(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/messages/send`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-company-id': companyId
          },
          body: JSON.stringify({
            to: selectedChat.id,
            message: newMessage,
            whatsappId: connectionId
          })
        }
      );
      
      const result = await response.json();
      
      if (result.success) {
        setNewMessage('');
        // Recargar mensajes después de enviar
        setTimeout(() => loadMessages(selectedChat.id), 1000);
      } else {
        console.error('Error sending message:', result.error);
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSendingMessage(false);
    }
  };

  // Marcar chat como leído
  const markAsRead = async (chatId: string) => {
    try {
      await fetch(
        `${API_BASE_URL}/connections/${connectionId}/chats/${chatId}/mark-read/${companyId}`,
        { method: 'POST' }
      );
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  // Formatear tiempo
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays === 1) {
      return 'Ayer';
    } else if (diffDays < 7) {
      return date.toLocaleDateString('es-ES', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' });
    }
  };

  // Filtrar chats por búsqueda
  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Cargar chats cuando se conecta
  useEffect(() => {
    if (isConnected) {
      loadChats();
    } else {
      setChats([]);
      setSelectedChat(null);
      setMessages([]);
    }
  }, [isConnected, connectionId]);

  // Seleccionar chat
  const selectChat = (chat: Chat) => {
    setSelectedChat(chat);
    loadMessages(chat.id);
    // Marcar como leído
    if (chat.unreadCount > 0) {
      markAsRead(chat.id);
    }
  };

  // Renderizar tipo de mensaje
  const renderMessageContent = (message: Message) => {
    switch (message.type) {
      case 'image':
        return (
          <div>
            <div className="bg-gray-200 rounded p-2 mb-1">
              📷 Imagen
            </div>
            {message.text && <p className="text-sm">{message.text}</p>}
          </div>
        );
      case 'video':
        return (
          <div>
            <div className="bg-gray-200 rounded p-2 mb-1">
              🎥 Video
            </div>
            {message.text && <p className="text-sm">{message.text}</p>}
          </div>
        );
      case 'audio':
        return (
          <div className="bg-gray-200 rounded p-2">
            🎵 Audio
          </div>
        );
      case 'document':
        return (
          <div>
            <div className="bg-gray-200 rounded p-2 mb-1">
              📄 Documento
            </div>
            {message.text && <p className="text-sm">{message.text}</p>}
          </div>
        );
      default:
        return <p className="text-sm whitespace-pre-wrap">{message.text}</p>;
    }
  };

  if (!isConnected) {
    return (
      <Card className="w-full">
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center text-gray-500">
            <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>Conecta tu WhatsApp para ver los chats</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[600px]">
      {/* Lista de chats */}
      <Card className="lg:col-span-1">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Chats ({chats.length})
            </CardTitle>
            <Button
              onClick={loadChats}
              disabled={loading}
              variant="outline"
              size="sm"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <InputText
              placeholder="Buscar chats..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="max-h-[400px] overflow-y-auto">
            {loading ? (
              <div className="flex items-center justify-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
              </div>
            ) : filteredChats.length === 0 ? (
              <div className="text-center p-8 text-gray-500">
                <p>No se encontraron chats</p>
              </div>
            ) : (
              filteredChats.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => selectChat(chat)}
                  className={`p-3 border-b cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedChat?.id === chat.id ? 'bg-blue-50 border-blue-200' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      {chat.profilePicture ? (
                        <img
                          src={chat.profilePicture}
                          alt={chat.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                          {chat.isGroup ? (
                            <Users className="w-5 h-5 text-gray-600" />
                          ) : (
                            <span className="text-gray-600 font-medium">
                              {chat.name.charAt(0).toUpperCase()}
                            </span>
                          )}
                        </div>
                      )}
                      {chat.unreadCount > 0 && (
                        <Badge className="absolute -top-1 -right-1 bg-green-500 text-white text-xs min-w-[1.2rem] h-5 rounded-full flex items-center justify-center">
                          {chat.unreadCount > 99 ? '99+' : chat.unreadCount}
                        </Badge>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-sm truncate flex items-center gap-1">
                          {chat.name}
                          {chat.pinned && <span className="text-yellow-500">📌</span>}
                        </h4>
                        <span className="text-xs text-gray-500">
                          {formatTime(chat.lastMessageTime)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 truncate">
                        {chat.lastMessage}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Área de chat */}
      <Card className="lg:col-span-2">
        {selectedChat ? (
          <>
            <CardHeader className="border-b">
              <div className="flex items-center gap-3">
                <div>
                  {selectedChat.profilePicture ? (
                    <img
                      src={selectedChat.profilePicture}
                      alt={selectedChat.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      {selectedChat.isGroup ? (
                        <Users className="w-5 h-5 text-gray-600" />
                      ) : (
                        <span className="text-gray-600 font-medium">
                          {selectedChat.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-medium">{selectedChat.name}</h3>
                  <p className="text-sm text-gray-500">
                    {selectedChat.isGroup ? 'Grupo' : 'Chat personal'}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0 flex flex-col h-[400px]">
              {/* Mensajes */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messagesLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
                  </div>
                ) : messages.length === 0 ? (
                  <div className="text-center text-gray-500 mt-8">
                    <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No hay mensajes en este chat</p>
                  </div>
                ) : (
                  messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.fromMe ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[70%] p-3 rounded-lg ${
                          message.fromMe
                            ? 'bg-green-500 text-white rounded-br-none'
                            : 'bg-gray-200 text-gray-800 rounded-bl-none'
                        }`}
                      >
                        {/* Participante en grupos */}
                        {selectedChat.isGroup && !message.fromMe && message.participant && (
                          <p className="text-xs font-medium mb-1 opacity-75">
                            {message.participant.split('@')[0]}
                          </p>
                        )}
                        
                        {/* Contenido del mensaje */}
                        {renderMessageContent(message)}
                        
                        <div className="flex items-center justify-end gap-1 mt-1">
                          <span className="text-xs opacity-75">
                            {formatTime(message.timestamp)}
                          </span>
                          {message.fromMe && (
                            <span className="text-xs">
                              {message.status === 'sent' && '✓'}
                              {message.status === 'delivered' && '✓✓'}
                              {message.status === 'read' && '✓✓'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* InputText para enviar mensaje */}
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <InputText
                    placeholder="Escribe un mensaje..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                    className="flex-1"
                  />
                  <Button
                    onClick={sendMessage}
                    disabled={!newMessage.trim() || sendingMessage}
                    size="sm"
                  >
                    {sendingMessage ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </>
        ) : (
          <CardContent className="flex items-center justify-center h-full">
            <div className="text-center text-gray-500">
              <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Selecciona un chat para ver los mensajes</p>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};

export default WhatsAppChats