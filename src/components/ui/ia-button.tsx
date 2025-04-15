import { Button } from "./button";
import { RefreshCcw, Sparkle } from "lucide-react";

export function IaButton() {
  return (
    <Button
      className="absolute flex items-center justify-center -top-3 -right-3 p-0.5 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 rounded-full hover:shadow-xl group overflow-hidden transition-all duration-300 animate-bounce"
      style={{
        boxShadow:
          "0 10px 15px -3px rgba(0, 0, 0, 0.15), 0 4px 6px -2px rgba(0, 0, 0, 0.08)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 15px 20px -5px rgba(99, 102, 241, 0.25), 0 8px 8px -5px rgba(139, 92, 246, 0.3), 0 0 10px 2px rgba(236, 72, 153, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 10px 15px -3px rgba(0, 0, 0, 0.15), 0 4px 6px -2px rgba(0, 0, 0, 0.08)";
      }}
    >
      <span className="absolute inset-0 bg-white/20 rounded-full blur-sm group-hover:blur-md transition-all duration-300"></span>
      <span className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-full "></span>
      <div className="relative z-10 flex items-center justify-center bg-white p-1 rounded-full w-6 h-6">
        <Sparkle size={14} className="text-purple-600" />
      </div>
    </Button>
  );
}

export function IaButton2() {
  return (
    <Button
      className="flex items-center justify-center p-0.5 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 rounded-full hover:shadow-xl group overflow-hidden transition-all duration-300"
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 15px 20px -5px rgba(99, 102, 241, 0.25), 0 8px 8px -5px rgba(139, 92, 246, 0.3), 0 0 10px 2px rgba(236, 72, 153, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 10px 15px -3px rgba(0, 0, 0, 0.15), 0 4px 6px -2px rgba(0, 0, 0, 0.08)";
      }}
    >
      <span className="absolute inset-0 bg-white/20 rounded-full blur-sm group-hover:blur-md transition-all duration-300"></span>
      <span className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-full "></span>
      <div className="relative z-10 flex items-center justify-center bg-white p-1 rounded-full w-6 h-6">
        <RefreshCcw size={14} className="text-purple-600" />
      </div>
    </Button>
  );
}
