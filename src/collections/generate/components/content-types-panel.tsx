import { z } from "zod";
import React from "react";
import ContentTypeButton from "../../../components/ui/content-type-button";
import { CollectionSchema } from "../validations";
import { ContentType, MutationStatus } from "../types";

interface ContentTypesPanelProps {
  selectedContentTypes: string[];
  handleContentTypeToggle: (type: string) => void;
  metaMutation: MutationStatus;
  snippetMutation: MutationStatus;
}

export type Collection = z.infer<typeof CollectionSchema>;

const contentTypes: ContentType[] = [
  {
    id: "meta",
    name: "Meta Contenido",
    social: "SEO",
    description: "Meta título y meta descripción optimizados para SEO",
  },
  {
    id: "content",
    name: "Contenido Principal",
    social: "Página",
    description: "Contenido principal de la página",
  },
  {
    id: "snippet",
    name: "Snippet (Posición 0)",
    social: "Google",
    description: "Contenido optimizado para la posición 0 de Google",
  },
];

const ContentTypesPanel: React.FC<ContentTypesPanelProps> = ({
  selectedContentTypes,
  handleContentTypeToggle,
  metaMutation,
  snippetMutation,
}) => {
  return (
    <div className="md:sticky md:top-5 bg-white rounded-xl p-6">
      <h2 className="text-md font-semibold text-gray-700 mb-4">
        Contenidos a Generar
      </h2>
      <div className="space-y-4">
        {contentTypes.map((type) => (
          <div
            key={type.id}
            className="flex rounded-lg bg-transparent hover:bg-gray-50 transition-colors p-4"
          >
            <div>
              <ContentTypeButton
                key={type.id}
                type={type}
                selectedContentTypes={selectedContentTypes}
                handleContentTypeToggle={handleContentTypeToggle}
                metaMutation={metaMutation}
                snippetMutation={snippetMutation}
              />
            </div>
            <div className="flex flex-col w-full items-start justify-between pl-4">
              <div className="flex w-full items-center justify-between mb-2">
                <h3 className="text-xs font-semibold text-gray-900">
                  {type.name}
                </h3>
                <span
                  className={`flex items-center justify-center px-3 py-1 rounded-xl gap-2 text-xs font-bold ${
                    type.social === "SEO"
                      ? "bg-indigo-50 text-indigo-600"
                      : type.social === "Página"
                        ? "bg-green-50 text-green-600"
                        : "bg-purple-50 text-purple-600"
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      type.social === "SEO"
                        ? "bg-indigo-600"
                        : type.social === "Página"
                          ? "bg-green-600"
                          : "bg-purple-500"
                    }`}
                  ></div>
                  {type.social}
                </span>
              </div>
              <p className="w-5/6 text-xs text-gray-600">{type.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentTypesPanel;
