import { ContentAsset, SiteIntegration, SiteProfile } from "../-types";
import { apiClient } from "../../../../../../http";

interface AIAnalysisResult {
  intent: string;
}

interface AIGenerationResult {
  title: string;
  content: any;
}

interface SiteDetailsResponse {
  siteProfile: SiteProfile;
  siteIntegration: SiteIntegration;
}

interface SaveContentDraftResponse {
  // La respuesta al crear O actualizar un borrador
  id: string;
  status: "draft" | "published" | "scheduled";
  updatedAt: string;
}

interface CreateDraftPayload {
  // Payload para la creación inicial (POST /content/draft)
  siteId?: string;
  authorId?: string;
  title?: string;
  language?: string;
  type?: string;
  structureKey?: string;
  content?: Record<string, any>;
  category?: string;
  metaDescription?: string; // Si tu backend lo espera
}

interface UpdateDraftPayload {
  // Payload para la actualización (PUT /content/:id/draft)
  title?: string;
  content?: Record<string, any>;
  category?: string;
  status?: "draft" | "published" | "scheduled"; // Si el estado se puede cambiar
  metaDescription?: string; // Si tu backend lo espera
  // Puedes añadir más campos que puedan ser editables
}

export const analyzeKeyword = async (
  keyword: string,
  siteId: string
): Promise<AIAnalysisResult> => {
  console.log(
    `Frontend: Requesting AI keyword analysis for "${keyword}" (siteId: ${siteId}).`
  );

  try {
    const response = await apiClient.post<AIAnalysisResult>(
      "/analyze-keyword",
      { keyword, siteId }
    );
    return response.data;
  } catch (error: any) {
    console.error(
      "Frontend: Error calling analyzeKeyword backend:",
      error.response ? error.response.data : error.message
    );

    throw new Error(
      error.response?.data?.message ||
        "Failed to analyze keyword. Please try again."
    );
  }
};

// generate/-api/index.ts
// ... (otras importaciones y definiciones)

export const generateContent = async (params: {
  siteId: string;
  keyword: string;
  intent: string;
  structure: Record<string, any>;
  contentType: string;
  sectionIdToRegenerate?: string; // Agregado: ID de la sección a regenerar
}): Promise<AIGenerationResult> => {
  console.log(
    `Frontend: Requesting AI content generation for "${params.keyword}" (siteId: ${params.siteId}).`
  );

  let regenerationContext = "";

  if (params.sectionIdToRegenerate) {
    const sectionName =
      params.structure.sections.find(
        (s: any) => s.id === params.sectionIdToRegenerate
      )?.content || params.sectionIdToRegenerate;

    // Aquí puedes incluir el contenido actual de esa sección si es relevante para la regeneración contextual
    // Para este ejemplo, solo indicamos qué sección se está regenerando.
    regenerationContext = `**You are regenerating only the content for the section with ID "${params.sectionIdToRegenerate}" (Content: "${sectionName}"). Focus solely on generating content for this specific section, ensuring it flows well with the overall article context. Your output should still be the full JSON structure, but only the content for this specific section will be modified or fully generated.**`;
  }

  const prompt = `
    You are an expert content writer for a blog website in the "general" vertical.
    Your goal is to write a high-quality, SEO-optimized content piece for the keyword "${params.keyword}" with a "${params.intent}" search intent.
    The content should follow the provided JSON structure strictly and adhere to the brand guidelines.
    ${regenerationContext} // Añade el contexto de regeneración

    Website Context:
    - Name: "Your Website Name"
    - Language: "English"
    - Tagline: "N/A"
    - Brand Purpose: "N/A"
    - Target Audience: "N/A"
    - Buyer Persona: "N/A"
    - Content Restrictions: None

    Content Type: "${params.contentType}"

    Guidelines:
    - Write in a natural, engaging, and authoritative tone suitable for the brand.
    - Optimize for SEO: naturally integrate the keyword "${params.keyword}" and related terms.
    - Crucially, ensure each paragraph meets its specified minimum word count within the structure. For example, a paragraph with a target of "at least 150 words" should be comprehensive and detailed enough to reach that length.
    - Adhere strictly to the provided JSON structure, including heading levels and block types (paragraph, list, etc.).
    - For list items, provide actual list content.

    - Ensure the output is *only* a JSON object with "title" (string) and "content" (object matching the structure).

    Example Output Format:
    {
      "title": "Your Generated Article Title",
      "content": {
        "sections": [
          { "id": "main_title", "type": "heading", "level": 1, "content": "Main Heading" },
          { "id": "introduction_paragraph", "type": "paragraph", "content": "This introduction has at least 150 words..." },
          { "id": "main_text_block_1", "type": "paragraph", "content": "This first main block has at least 200 words and is very detailed..." },
          { "id": "image_for_intro_section", "type": "image_placeholder", "content": "IMAGE: Modern office interior design" },
          { "id": "key_takeaways", "type": "paragraph", "content": "This section summarizes the most important points and offers final insights, ensuring it is comprehensive and has at least 250 words, providing substantial value to the reader by consolidating key information and suggesting next steps or future considerations." }
        ]
      }
    }
  `;

  try {
    const response = await apiClient.post<AIGenerationResult>(
      "/generate-content",
      {
        siteId: params.siteId,
        keyword: params.keyword,
        intent: params.intent,
        structure: params.structure,
        contentType: params.contentType,
        prompt: prompt, // Pasa el prompt ajustado
        sectionIdToRegenerate: params.sectionIdToRegenerate, // Pasa esto también al backend
      }
    );
    return response.data;
  } catch (error: any) {
    console.log({ error });

    throw new Error(
      error.response?.data?.message ||
        "Failed to generate content. Please try again."
    );
  }
};
// ... (resto del archivo index.ts)

export const getSiteDetails = async (): Promise<SiteDetailsResponse> => {
  try {
    // ⭐ La URL ha cambiado para reflejar que no enviamos siteId desde el frontend ⭐
    const response = await apiClient.get<SiteDetailsResponse>(
      `/my-active-site`
    );
    return response.data;
  } catch (error: any) {
    console.error(
      "Frontend: Error fetching active site details:",
      error.response ? error.response.data : error.message
    );
    throw new Error(
      error.response?.data?.message ||
        "Failed to fetch active site details. Please try again."
    );
  }
};

export const uploadAsset = async (
  formData: FormData
): Promise<ContentAsset> => {
  try {
    const response = await apiClient.post<ContentAsset>(
      "/assets/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.error(
      "Frontend: Error calling uploadAsset backend:",
      error.response ? error.response.data : error.message
    );
    throw new Error(
      error.response?.data?.message ||
        "Failed to upload asset. Please try again."
    );
  }
};

export interface PublishContentPayload {
  status: "published" | "scheduled";
  metaTitle: string;
  metaDescription?: string;
  urlSlug: string;
  category?: string;
  content?: Record<string, any>;
  title?: string;
  scheduleDetails?: {
    scheduledFor: string;
    isRecurring: boolean;
    cronExpression?: string;
  };
}

interface PublishContentResponse {
  message: string;
  contentId: string;
  status: string;
}

export const publishContent = async (
  contentId: string,
  payload?: PublishContentPayload
): Promise<PublishContentResponse> => {
  console.log(
    `Frontend: Publicando/Programando contenido ${contentId} al backend.`
  );
  try {
    const response = await apiClient.post<PublishContentResponse>(
      `/${contentId}/publish`,
      payload || {}
    );
    return response.data;
  } catch (error: any) {
    console.error(
      "Frontend: Error al publicar contenido en el backend:",
      error.response ? error.response.data : error.message
    );
    throw new Error(
      error.response?.data?.message ||
        "Fallo al publicar contenido. Por favor, intenta de nuevo."
    );
  }
};
// export const getContentStructures = async (
//   siteId: string,
//   contentType: string,
//   language: string
// ): Promise<ContentStructure[]> => {
//   await delay(1000);

//   return mockContentStructures;
// };

// export const getAssetRequirements = async (
//   siteId: string,
//   contentType: string
// ): Promise<AssetRequirement[]> => {
//   // Simulate API delay
//   await delay(800);

//   return mockAssetRequirements;
// };

export const saveContentDraft = async (
  data: CreateDraftPayload
): Promise<SaveContentDraftResponse> => {
  console.log("Frontend: Guardando nuevo borrador de contenido en el backend.");
  try {
    const response = await apiClient.post<SaveContentDraftResponse>(
      "/draft",
      data
    );
    return response.data;
  } catch (error: any) {
    console.error(
      "Frontend: Error al guardar nuevo borrador:",
      error.response?.data || error.message
    );
    throw new Error(
      error.response?.data?.message ||
        "Fallo al guardar nuevo borrador de contenido."
    );
  }
};

/**
 * Llama al backend para actualizar un borrador de contenido existente.
 * URL: PUT /api/content/:id/draft
 * @param contentId El ID del borrador de contenido a actualizar.
 * @param data Los campos a actualizar del borrador.
 * @returns Una promesa que resuelve con el ID y estado del borrador actualizado.
 */
export const updateContentDraft = async (
  contentId: string,
  data: UpdateDraftPayload
): Promise<SaveContentDraftResponse> => {
  console.log(
    `Frontend: Actualizando borrador de contenido ${contentId} en el backend.`
  );
  try {
    const response = await apiClient.put<SaveContentDraftResponse>(
      `/${contentId}/draft`,
      data
    );
    return response.data;
  } catch (error: any) {
    console.error(
      `Frontend: Error al actualizar borrador ${contentId}:`,
      error.response?.data || error.message
    );
    throw new Error(
      error.response?.data?.message ||
        "Fallo al actualizar borrador de contenido."
    );
  }
};
