import { http } from "../../../../http";
import { useMutation } from "@tanstack/react-query";
import { AlertNotification } from "../../../alerts";
import { Section } from "../../../../routes/_layout/(blogs)/blogs.generate";

interface BlogRequest {
  concept?: string;
  title?: string;
  description?: string;
  sections?: Section[];
}

interface BlogTitleResponse {
  titlesData: {
    titles: Array<{
      id: number;
      title: string;
      description: string;
    }>;
    language: string;
  };
}

interface BlogDescriptionResponse {
  descriptionsData: {
    descriptions: Array<{
      id: number;
      type: string;
      description: string;
    }>;
  };
}

interface BlogSectionsResponse {
  sectionsData: {
    sections: Array<{
      id: number;
      title: string;
    }>;
    recommendations: Array<{
      id: number;
      title: string;
    }>;
  };
}

interface BlogContentResponse {
  contents: Array<{
    sectionId: number;
    title: string;
    content: string;
  }>;
}

export function useBlogGenerador() {
  const titleGenerator = useMutation<BlogTitleResponse, Error, BlogRequest>({
    mutationFn: async (requestData: BlogRequest) => {
      try {
        const response = await http("/seo/blogs/title", {
          method: "POST",
          body: JSON.stringify(requestData),
        });

        return response;
      } catch (error) {
        AlertNotification({
          message: "Error al generar títulos. Por favor, intenta de nuevo.",
        });
        throw error;
      }
    },
  });

  const descriptionGenerator = useMutation<
    BlogDescriptionResponse,
    Error,
    BlogRequest
  >({
    mutationFn: async (requestData: BlogRequest) => {
      try {
        const response = await http("/seo/blogs/description", {
          method: "POST",
          body: JSON.stringify(requestData),
        });

        return response;
      } catch (error) {
        AlertNotification({
          message:
            "Error al generar descripciones. Por favor, intenta de nuevo.",
        });
        throw error;
      }
    },
  });

  const schemaGenerator = useMutation<BlogSectionsResponse, Error, BlogRequest>(
    {
      mutationFn: async (requestData: BlogRequest) => {
        try {
          const response = await http("/seo/blogs/schema", {
            method: "POST",
            body: JSON.stringify(requestData),
          });

          return response;
        } catch (error) {
          AlertNotification({
            message: "Error al generar esquemas. Por favor, intenta de nuevo.",
          });
          throw error;
        }
      },
    }
  );

  const contentGenerator = useMutation<BlogContentResponse, Error, BlogRequest>(
    {
      mutationFn: async (requestData: BlogRequest) => {
        try {
          const response = await http("/seo/blogs/content", {
            method: "POST",
            body: JSON.stringify(requestData),
          });

          return response;
        } catch (error) {
          AlertNotification({
            message: "Error al generar esquemas. Por favor, intenta de nuevo.",
          });
          throw error;
        }
      },
    }
  );

  return {
    titleGenerator,
    descriptionGenerator,
    schemaGenerator,
    contentGenerator,
  };
}
