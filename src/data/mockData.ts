import { Conversation } from "../components/restaurants/ConversationList";
import { Restaurant } from "../types";

interface Metric {
  id: string;
  restaurantId: string;
  date: string;
  conversations: number;
  resolutionRate: number;
  reservations: number;
  satisfaction: number;
  averageResponseTime: number;
  topTopics: Array<{topic: string, count: number}>;
}

export const conversations: Conversation[] = [
  {
    id: '1',
    restaurantId: '1',
    channel: 'whatsapp',
    customerName: 'María García',
    status: 'active',
    startTime: '2023-07-15T18:30:00Z',
    lastMessageTime: '2023-07-15T18:45:00Z',
    messages: 8,
    topic: 'Reservations',
  },
  {
    id: '2',
    restaurantId: '1',
    channel: 'facebook',
    customerName: 'Juan Pérez',
    status: 'resolved',
    startTime: '2023-07-15T17:15:00Z',
    lastMessageTime: '2023-07-15T17:30:00Z',
    messages: 6,
    topic: 'Menu Information',
  },
  {
    id: '3',
    restaurantId: '2',
    channel: 'web',
    customerName: 'Ana Martínez',
    status: 'transferred',
    startTime: '2023-07-15T19:00:00Z',
    lastMessageTime: '2023-07-15T19:20:00Z',
    messages: 12,
    topic: 'Complaint',
  },
  {
    id: '4',
    restaurantId: '4',
    channel: 'instagram',
    customerName: 'Carlos Rodríguez',
    status: 'active',
    startTime: '2023-07-15T20:10:00Z',
    lastMessageTime: '2023-07-15T20:25:00Z',
    messages: 9,
    topic: 'Opening Hours',
  },
  {
    id: '5',
    restaurantId: '1',
    channel: 'whatsapp',
    customerName: 'Laura Sánchez',
    status: 'resolved',
    startTime: '2023-07-15T16:45:00Z',
    lastMessageTime: '2023-07-15T17:00:00Z',
    messages: 7,
    topic: 'Reservations',
  },
];

export const metrics: Record<string, Metric[]> = {
  '1': [
    {
      id: '1',
      restaurantId: '1',
      date: '2023-07-15',
      conversations: 45,
      resolutionRate: 0.88,
      reservations: 12,
      satisfaction: 4.7,
      averageResponseTime: 35,
      topTopics: [
        { topic: 'Reservations', count: 18 },
        { topic: 'Menu Information', count: 15 },
        { topic: 'Opening Hours', count: 8 },
        { topic: 'Special Requests', count: 4 },
      ],
    },
    {
      id: '2',
      restaurantId: '1',
      date: '2023-07-14',
      conversations: 38,
      resolutionRate: 0.85,
      reservations: 10,
      satisfaction: 4.5,
      averageResponseTime: 40,
      topTopics: [
        { topic: 'Reservations', count: 16 },
        { topic: 'Menu Information', count: 12 },
        { topic: 'Opening Hours', count: 6 },
        { topic: 'Special Requests', count: 4 },
      ],
    },
  ],
};