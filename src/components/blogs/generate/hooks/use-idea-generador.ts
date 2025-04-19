import { http } from "../../../../http";
import { useMutation } from "@tanstack/react-query";

interface BlogIdeaRequest {
  prompt: string;
  content: string;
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
        headers: {
          "Content-Type": "application/json",
        },
      });

      return response;
    },

    onSuccess: (data) => {
      console.log("Idea generada:", data.blogIdea);
    },

    onError: (error) => {
      console.error("Error al generar la idea:", error);
    },
  });

  return {
    generateConceptBlog,
  };
};
