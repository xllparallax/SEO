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