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
