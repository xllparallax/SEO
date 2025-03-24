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

