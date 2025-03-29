import React, { useState, useEffect } from "react";
import { CircleCheck, Loader, X } from "lucide-react";

interface ContentType {
  id: string;
}

interface MutationStatus {
  isPending: boolean;
  isError: boolean;
  isSuccess: boolean;
}

interface ContentTypeButtonProps {
  type: ContentType;
  selectedContentTypes: string[];
  handleContentTypeToggle: (id: string) => void;
  metaMutation: MutationStatus;
  snippetMutation: MutationStatus;
}

const ContentTypeButton: React.FC<ContentTypeButtonProps> = ({
  type,
  selectedContentTypes,
  handleContentTypeToggle,
  metaMutation,
  snippetMutation,
}) => {
  const [showTransientStatus, setShowTransientStatus] = useState(true);

  const mutationStatus = type.id === "meta" ? metaMutation : snippetMutation;

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (
      !mutationStatus.isPending &&
      (mutationStatus.isSuccess || mutationStatus.isError)
    ) {
      setShowTransientStatus(true);
      timer = setTimeout(() => {
        setShowTransientStatus(false);
      }, 3000);
    } else {
      setShowTransientStatus(true);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [
    mutationStatus.isPending,
    mutationStatus.isSuccess,
    mutationStatus.isError,
    type.id,
  ]);

  let icon: JSX.Element | null = null;

  if (selectedContentTypes.includes(type.id)) {
    if (type.id === "meta") {
      if (metaMutation.isPending) {
        icon = <Loader size={16} className="text-orange-400 animate-spin" />;
      } else if (
        (metaMutation.isError || metaMutation.isSuccess) &&
        showTransientStatus
      ) {
        icon = metaMutation.isError ? (
          <X size={16} className="text-red-500" />
        ) : (
          <CircleCheck size={16} className="text-green-500" />
        );
      } else {
        icon = <CircleCheck size={16} className="text-indigo-500" />;
      }
    } else if (type.id === "snippet" || type.id === "content") {
      if (snippetMutation.isPending) {
        icon = <Loader size={16} className="text-orange-400 animate-spin" />;
      } else if (
        (snippetMutation.isError || snippetMutation.isSuccess) &&
        showTransientStatus
      ) {
        icon = snippetMutation.isError ? (
          <X size={16} className="text-red-500" />
        ) : (
          <CircleCheck size={16} className="text-green-500" />
        );
      } else {
        icon = <CircleCheck size={16} className="text-indigo-500" />;
      }
    }
  }

  return (
    <div>
      <button
        onClick={() => handleContentTypeToggle(type.id)}
        className="w-5 h-5 rounded-full border flex items-center cursor-pointer justify-center border-gray-200 bg-gray-100"
      >
        {icon}
      </button>
    </div>
  );
};

export default ContentTypeButton;
