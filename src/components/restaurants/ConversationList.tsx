import React from "react";
import { MessageSquare, Clock, User } from "lucide-react";
import Badge from "./Bagde";
// import { conversations } from '../../data/mockData';
// import { Conversation } from '../../types';

export interface Conversation {
  id: string;
  restaurantId: string;
  channel: "whatsapp" | "facebook" | "web" | "instagram";
  customerName: string;
  status: "active" | "resolved" | "transferred";
  startTime: string;
  lastMessageTime: string;
  messages: number;
  topic?: string;
}

interface ConversationListProps {
  conversations: Conversation[];
  onSelect: (id: string) => void;
  selectedId?: string;
}

const ConversationList: React.FC<ConversationListProps> = ({
  conversations,
  onSelect,
  selectedId,
}) => {
  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case "whatsapp":
        return "📱";
      case "facebook":
        return "👤";
      case "web":
        return "🌐";
      case "instagram":
        return "📷";
      default:
        return "💬";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "bot":
        return <Badge className='bg-blue-100 text-blue-800 dark:bg-blue-200 dark:text-blue-900'>Activo</Badge>;
      case "human":
        return <Badge className='bg-red-100 text-red-800 dark:bg-red-200 dark:text-red-900'>Transferido</Badge>;
      case "pending":
        return <Badge className='bg-yellow-100 text-yellow-800 dark:bg-yellow-200 dark:text-yellow-900'>Pendiente</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    }).format(date);
  };

  return (
    <div className="bg-white dark:bg-gray-800 dark:text-white rounded-card rounded-xl shadow-card overflow-hidden">
      {/* <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-text-dark">
          Recent Conversations
        </h3>
      </div> */}

      <div className="divide-y divide-gray-200">
        {conversations.length === 0 ? (
          <div className="p-4 text-center text-text-light">
            No conversations found
          </div>
        ) : (
          conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`p-4 hover:bg-gray-50 hover:dark:bg-gray-600 cursor-pointer transition-colors ${selectedId === conversation.id ? "bg-primary-light/10" : ""
                }`}
              onClick={() => onSelect(conversation.id)}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 mr-3">
                    <span className="font-bold">
                      {/* {getChannelIcon(conversation.channel)} */}
                      {conversation.customerName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-medium text-text-dark">
                      {conversation.customerName}
                    </h4>
                    <div className="flex items-center text-xs text-text-light mt-1">
                      <MessageSquare size={12} className="mr-1" />
                      <span>{conversation.messages} messages</span>
                      {conversation.topic && (
                        <>
                          <span className="mx-1">•</span>
                          <span>{conversation.topic}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  {/* <div className="text-xs text-text-light mb-1">
                    {formatTime(conversation.lastMessageTime)}
                  </div> */}
                  {getStatusBadge(conversation.status)}
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-text-light">
                <div className="flex items-center mt-2">
                  <Clock size={12} className="mr-1" />
                  <span>Started {formatTime(conversation.startTime)}</span>
                </div>
                <div className="flex items-center">
                  <User size={12} className="mr-1" />
                  <span>Cliente</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ConversationList;
