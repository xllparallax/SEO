export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  isRecommended?: boolean;
  viewMode?: "grid" | "list";
  gradient?: string;
  bgColor?: string;
  textColor?: string;
  id: string;
}

export interface AgentConfig {
  id?: string;
  nameOrganization: string;
  nameAgent: string;
  instructions: string;
  provider: string;
  faraweelMessage: string;
  greetingMessage: string;
  communicationStyle: string;
  personality: string;
  status: string;
  temperature: string;
  maxResponseLength?: number;
  humanHandoffThreshold?: number;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
  // Restaurant association
  organizationId?: string;
  // Database field mappings
  max_response_length?: number;
  human_handoff_threshold?: number;
  // Additional parameters
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
  stop_sequences?: string[];
  apiKey: string;
}

export interface AgentFunction {
  id?: string;
  name: string;
  description: string;
  parameters: Record<string, string>;
  config_id?: string;
  created_at?: string;
}

export interface TestConversation {
  id: string;
  role: 'user' | 'assistant' | 'function';
  content: string;
  function_call?: {
    name: string;
    arguments: Record<string, any>;
  };
  timestamp: string;
}

export type AIModel = {
  id: string;
  name: string;
  provider: string;
  tokens: string;
  cost: string;
};

export interface RestaurantApiKey {
  id?: string;
  restaurant_id: string;
  provider: string;
  key: string;
  created_at?: string;
  updated_at?: string;
}

export interface RestaurantAgentConfig {
  id?: string;
  restaurant_id: string;
  global_config_id?: string;
  name?: string;
  // Personality and greetings
  personality?: string;
  greeting_message?: string;
  farewell_message?: string;
  // Voice and tone
  communication_style?: string; // formal, friendly, casual, enthusiastic, professional
  language?: string; // es, en, fr, it, de
  use_emojis?: boolean;
  // Configuration overrides (null means use global config)
  model?: string;
  temperature?: number;
  max_response_length?: number;
  human_handoff_threshold?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
  stop_sequences?: string[];
  // For UI
  maxResponseLength?: number;
  humanHandoffThreshold?: number;
  // Metadata
  created_at?: string;
  updated_at?: string;
  created_by?: string;
  // Avatar configuration
  avatar?: string;
  avatar_color?: string;
}

export interface Restaurant {
  agentId: string;
  organizationId: string;
  nameOrganization: string;
  name: string
  provider: string
  models: string[]
  logo?: string;
  address: string;
  timezone: string;
  status: 'active' | 'inactive' | 'pending';
  channels: {
    whatsapp: boolean;
    facebook: boolean;
    web: boolean;
    instagram: boolean;
  };
  createdAt: string;
  totalInteractions: number;
  resolutionRate: number;
}

export interface Agent {
  agentId: string;
  nameOrganization: string;
  provider: string;
  models: string;
  logo?: string | null;
  status?: string | null;
  createdAt: string;
}

export interface Provider {
  id: string
  provider: string
  models: string
}

export interface MenuRestaurant {
  menuId: string;
  nameMenu: string;
  categories: Category[];
}

export interface Category {
  id: string;
  organizationRestaurantMenuId: string;
  nameCategory: string;
  parentCategoryId: string | null;
  order: number;
  items: Item[];
}

export interface Item {
  id: string;
  categoryId: string;
  organizationRestaurantMenuCategoryId: string;
  nameItem: string;
  categoryName: string;
  descriptionItem: string;
  priceItem: number;
  vegetarianItem: boolean;
  image: string | null;
  available: boolean;
}

export interface Training {
  id: string;
  organizationId: string;
  typeTraining: string;
  titleTraining: string;
  descriptionTraining: string;
  role: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  keyPoints: string[];
  status: 'draft' | 'active' | 'completed';
  createdAt: string;
  createdBy: string;
  updatedAt?: string;
  modules: Module[];
}

export type Module = ModuleWithData | ModuleNotFound;

export interface ModuleNotFound {
  notFound: string;
}

export interface ModuleWithData {
  id: string;
  trainingId: string;
  content: {
    role: string;
    content: {
      descripcion_general: string;
      nivel: string;
      dirigido_a: string;
      titulo_curso: string;
      duracion_estimada: string;
      sugerencias_mejora: string;
      modulos: Record<string, SubModule>
      [key: string]: any;
    };
  };
  questionsByModule: Record<string, any>;
  version: string;
  createdAt: string;
}

export interface ModuleContent {
  role: string;
  content: CourseContent;
  refusal: null;
  annotations: any[];
}

export interface CourseContent {
  nivel: string;
  dirigido_a: string;
  titulo_curso: string;
  duracion_estimada: string;
  sugerencias_mejora: string;
  descripcion_general: string;
  objetivos_aprendizaje: string[];
  modulos: Record<string, SubModule>;
}

export interface SubModule {
  titulo: string;
  resumen: string;
  introduccion: string;
  contenido_principal: string;
  puntos_clave: string[];
  aplicacion_practica: string;
  evaluacion: {
    preguntas: ModuleQuestion[];
  };
}

export type ModuleQuestion =
  | MultipleChoiceQuestion
  | TrueFalseQuestion;

export interface MultipleChoiceQuestion {
  tipo: 'opcion_multiple';
  pregunta: string;
  opciones: Record<string, string>;
  explicacion: string;
  respuesta_correcta: string;
}

export interface TrueFalseQuestion {
  tipo: 'verdadero_falso';
  pregunta: string;
  explicacion: string;
  respuesta_correcta: boolean;
}


export interface DashboardStats {
  metrics: {
    conversations: number;
    resolutionRate: number;
    reservations: number;
    contacts: number;
    satisfaction: number;
  };
  activityData: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
      fill: boolean;
    }[];
  };
}

export interface TopicData {
  topic: string;
  count: number;
}

export interface TopTopicsResponse {
  topTopics: TopicData[];
}

export interface RecentConversation {
  id: string;
  username: string;
  numberUser: string;
  lastMessage: string;
  lastMessageTime: string | null;
  lastMessageSender: string;
  status: string;
  conversationValue: string;
  messageCount: number;
  started: string | null;
  channel: string;
  restaurantId: string;
}

export interface MetricsChange {
  value: number;
  change: {
    value: number;
    isPositive: boolean;
  };
}

export interface OrganizationAgent {
  agentId: string;
  organizationId: string;
  nameOrganization: string;
  slug: string;
  provider: string;
  models: string;
  context: string;
  cost: number;
  isActiveChannelAgent: boolean;
}

export interface AgentStatusProps {
  status?: string;
  isLoading?: boolean;
}

export interface MetricsChangesResponse {
  metrics: {
    conversations: MetricsChange;
    resolutionRate: MetricsChange;
    reservations: MetricsChange;
    contacts: MetricsChange;
    satisfaction: MetricsChange;
  };
}

export interface RecentConversation {
  id: string;
  username: string;
  numberUser: string;
  lastMessage: string;
  lastMessageTime: string | null;
  lastMessageSender: string;
  status: string;
  conversationValue: string;
  startTime: string;
  messageCount: number;
  started: string | null;
  channel: string;
  restaurantId: string;
  timestamp: string; // Added the missing property
}

// types.ts - Tipos e interfaces para el sistema de capacitaciones

export interface TrainingModule {
  moduleNumber: number;
  typeTraining: string
  titulo: string;
  resumen: string;
  introduccion: string;
  puntos_clave: string[];
  aplicacion_practica: string;
  contenido_principal: string;
}

export interface AssignmentStats {
  totalAssigned: number;
  statusCounts: {
    assigned: number;
    in_progress: number;
    completed: number;
  };
}

// Interfaz para los datos que vienen del API
export interface TrainingApiResponse {
  id: string;
  organizationId: string
  typeTraining: string
  nivel: string;
  version: string;
  dirigido_a: string;
  titulo_curso: string;
  duracion_estimada: string;
  mensaje_bienvenida: string;
  sugerencias_mejora: string;
  descripcion_general: string;
  objetivos_aprendizaje: string[];
  totalModules: number;
  assignmentStats: AssignmentStats;
  modules: TrainingModule[];
}

export interface TrainingListApiResponse {
  message: string;
  data: {
    totalTrainings: number;
    totalAssignments: number;
    trainings: TrainingApiResponse[];
  };
}

// Interfaz normalizada para usar en los componentes (transformada)
export interface Training {
  id: string;
  organizationId: string
  title: string;
  description: string;
  duration: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  category: string;
  objectives: string[];
  content: {
    modules: {
      title: string;
      duration: string;
      topics: string[];
    }[];
  };
  requirements: string[];
  createdAt: string;
  status: "draft" | "active" | "completed"
  assignedUsers?: number;
  welcomeMessage?: string;
  improvementSuggestions?: string;
  targetAudience?: string;
  version?: string;
  totalModules?: number;
  assignmentStats?: AssignmentStats;
}

// Filtros disponibles para las capacitaciones
export interface TrainingFilters {
  difficulty?: "Básico" | "Intermedio" | "Avanzado";
  category?: string;
  status?: "active" | "draft" | "archived";
  searchTerm?: string;
}

// Interfaz para usuarios
export interface User {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  numberPhone: string
  role: string;
  status: "active" | "inactive";
  createdAt: string
}