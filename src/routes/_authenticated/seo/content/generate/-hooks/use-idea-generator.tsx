import { useMutation } from "@tanstack/react-query";
import { apiClient } from "../../../../../../http";
import { AlertNotification } from "../../../../../../components/ui/alerts";

interface BlogIdeaRequest {
  prompt: string;
  content: string;
  keywords?: string[];
  tone: string;
  language?: "es" | "en";
}

interface BlogIdeaResponse {
  type: number;
  blogIdea: string;
}

export const useBlogIdeaGenerator = () => {
  const generateConceptBlog = useMutation<
    BlogIdeaResponse,
    Error,
    BlogIdeaRequest
  >({
    mutationFn: async (requestData: BlogIdeaRequest) => {
      const response = await apiClient.post<BlogIdeaResponse>(
        "/seo/blogs/recommend",
        {
          requestData,
        }
      );

      return response.data;
    },

    onError: () => {
      AlertNotification({
        message: "Oops! Ha ocurrido un error, por favor intenta de nuevo.",
      });
    },
  });

  return {
    generateConceptBlog,
  };
};
