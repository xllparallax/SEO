import { client } from "../client";
import type { TemplateStructureForEditor } from "../types";
import {
  type GetTemplatesResponse,
  SaveTemplateDTOSchema,
} from "../types/template";

// Tipos para la nueva estructura
interface Organization {
  id: string;
  name: string;
  description: string;
}

interface OrganizationTemplatesResponse {
  organization: Organization;
  templates: any[];
}

interface GenericTemplatesResponse {
  templates: any[];
}

export class TemplatesService {
  static async saveTemplate(data: TemplateStructureForEditor) {
    const { id, name, description, template } = data;

    const templateToSave = SaveTemplateDTOSchema.parse({
      id,
      name,
      description,
      template: template.map((section) => ({
        id: section.id,
        name: section.name,
        type: section.type,
        description: section.description,
        components: section.components.map((component) => ({
          id: component.id,
          name: component.name,
          type: component.type,
          description: component.description,
          props: component.props,
        })),
      })),
    });

    const response = await client.post("/templates", templateToSave);
    return response.data;
  }

  static async getTemplates(): Promise<GetTemplatesResponse> {
    const response = await client.get<GetTemplatesResponse>("/templates");

    if (response.status !== 200) {
      throw new Error("Failed to fetch templates");
    }

    return response.data;
  }

  // Nuevo método para obtener organizaciones
  static async getOrganizations(): Promise<{ organizations: Organization[] }> {
    const response = await client.get<{ organizations: Organization[] }>(
      "/templates/organizations"
    );

    if (response.status !== 200) {
      throw new Error("Failed to fetch organizations");
    }

    return response.data;
  }

  // Nuevo método para obtener plantillas por organización
  static async getTemplatesByOrganization(
    organizationId: string
  ): Promise<OrganizationTemplatesResponse> {
    const response = await client.get<OrganizationTemplatesResponse>(
      `/templates/organization/${organizationId}`
    );

    if (response.status !== 200) {
      throw new Error("Failed to fetch templates by organization");
    }

    return response.data;
  }

  // Nuevo método para obtener plantillas genéricas
  static async getGenericTemplates(): Promise<GenericTemplatesResponse> {
    const response = await client.get<GenericTemplatesResponse>(
      "/templates/genericas"
    );

    if (response.status !== 200) {
      throw new Error("Failed to fetch generic templates");
    }

    return response.data;
  }

  static async getTemplate(id: string) {
    const response = await client.get(`/templates/${id}`);

    return response.data;
  }

  static async getTopologies(organizationId: string) {
    const response = await client.get(
      `/templates/organization/${organizationId}/topologies`
    );
    return response.data;
  }

  static async assignTemplate(data: {
    templateId: string;
    entityType: string;
    entityId: string;
  }) {
    const response = await client.post("/templates/assign-template", data);
    return response.data;
  }
}
