import React from "react";

interface Props {
  title?: string;
  description?: string;
}

const FileManagerEmptyState: React.FC<Props> = ({ description, title }) => {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="text-center">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-slate-400">📁</span>
        </div>
        <h3 className="text-lg font-medium text-white mb-2">{title}</h3>
        <p className="text-slate-400">{description}</p>
      </div>
    </div>
  );
};

FileManagerEmptyState.displayName = "FileManagerEmptyState";
export default FileManagerEmptyState;
