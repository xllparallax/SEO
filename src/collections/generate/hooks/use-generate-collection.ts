import { useMutation } from "@tanstack/react-query";
import { CollectionProps } from "../types";

export function useGenerateCollection() {
  const metaMutation = useMutation({
    mutationKey: ["generateMeta"],
    mutationFn: async (collection: CollectionProps) => {
      const metaTitleResponse = await fetch(
        "http://localhost:3000/seo/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "metaTitle",
            searchQuery: collection.searchQuery,
            keywords: collection.metaKeywords,
          }),
        }
      );
      const metaTitleData = await metaTitleResponse.json();

      const metaDescriptionResponse = await fetch(
        "http://localhost:3000/seo/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "metaDescription",
            metaTitle: metaTitleData.metaTitle,
            searchQuery: collection.searchQuery,
          }),
        }
      );
      const metaDescriptionData = await metaDescriptionResponse.json();

      return {
        metaTitle: metaTitleData.metaTitle as string,
        metaDescription: metaDescriptionData.metaDescription as string,
      };
    },
  });

  const snippetMutation = useMutation({
    mutationKey: ["generateSnippet"],
    mutationFn: async (collection: CollectionProps) => {
      const snippetTitleResponse = await fetch(
        "http://localhost:3000/seo/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "snippetTitle",
            searchQuery: collection.searchQuery,
            keywords: collection.keywords,
          }),
        }
      );
      const snippetTitleData = await snippetTitleResponse.json();

      const snippetDescriptionResponse = await fetch(
        "http://localhost:3000/seo/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "snippet",
            searchQuery: collection.searchQuery,
            keywords: collection.keywords,
            snippetTitle: snippetTitleData.snippetTitle,
            referenceText: collection.referenceText,
          }),
        }
      );
      const snippetDescriptionData = await snippetDescriptionResponse.json();

      return {
        snippetTitle: snippetTitleData.snippetTitle as string,
        snippetDescription: snippetDescriptionData.content as string,
      };
    },
  });

  return { metaMutation, snippetMutation };
}
