import { v4 as uuidv4 } from "uuid";
import { client } from "../client";
import { type TemplateComponent, type Component } from "../types";

export class ComponentsService {
  static async getComponents(): Promise<TemplateComponent[]> {
    const response = await client.get<Component[]>("/components");

    if (response.status !== 200) {
      throw new Error("Failed to fetch components");
    }

    const data = response.data;

    return data.map((component, index) => ({
      id: component.id,
      type: component.type,
      name: component.name,
      description: component.description,
      props: component.props,
      icon: component.icon,
      order: index + 1,
      sectionId: uuidv4(),
      category: component.category,
      componentType: component.componentType,
      createdAt: component.createdAt,
      updatedAt: component.updatedAt,
    }));
  }
}
