export interface IIntegration {
  id: string;
  platform: Platform;
  name: string;
  description: string | null;
  configSchema: Record<string, any>;
  createdAt: string | null;
  updatedAt: string | null;
}

export type Platform = "vtex";
