import { http } from "../../../../http";
import { useMutation } from "@tanstack/react-query";
import { AlertNotification } from "../../../alerts";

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
      const response = await http<BlogIdeaResponse>("/seo/blogs/recommend", {
        method: "POST",
        body: JSON.stringify(requestData),
      });

      return response;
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
