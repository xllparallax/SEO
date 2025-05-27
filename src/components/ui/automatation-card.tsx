import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cloneElement } from "react";

interface AutomatationCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  isRecommended?: boolean;
  viewMode?: "grid" | "list";
  gradient?: string;
  bgColor?: string;
  textColor?: string;
  id: string;
  to: string;
}

export function AutomatationCard({
  title,
  description,
  icon,
  // viewMode = "grid",
  gradient = "",
  bgColor = "",
  viewMode,
  to,
}: AutomatationCardProps) {
  if (viewMode === "list") {
    return (
      <Link
        to={to}
        className={`
        rounded-xl overflow-hidden
        transition-all duration-300 hover:shadow-md bg-white
      `}
      >
        <div className="p-6 flex items-center">
          <div className={`shrink-0 ${bgColor} rounded-lg mr-4`}>
            {cloneElement(icon as React.ReactElement, {
              className: `w-6 h-6`,
            })}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center mb-1">
              <h3 className="text-lg font-bold truncate ">{title}</h3>
            </div>
            <p className="text-gray-600 text-sm line-clamp-1">{description}</p>
          </div>

          <button className="shrink-0 ml-4 px-4 py-2 rounded-lg bg-white border border-indigo-200  text-indigo-600 transition-all duration-300 flex items-center">
            <span>Usar</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={to}
      className={`hover:bg-transparent
      group relative rounded-xl overflow-hidden
      transition-all duration-300 hover:shadow-lg bg-white border border-gray-200
    `}
    >
      <div className="absolute inset-0 "></div>

      <div className="relative z-10 p-6">
        <div className="flex justify-between items-start mb-5">
          <div
            className={`p-3 bg-indigo-100 rounded-lg transform transition-transform duration-300 group-hover:scale-110`}
          >
            {cloneElement(icon as React.ReactElement, {
              className: `w-6 h-6 text-indigo-600`,
            })}
          </div>
        </div>

        <h3
          className="text-lg font-bold mb-2 text-black"
          style={{ backgroundImage: `linear-gradient(to right, ${gradient})` }}
        >
          {title}
        </h3>
        <p className="text-gray-600 text-sm mb-6">{description}</p>

        <div className="w-full text-black border border-gray-200 flex items-center justify-center space-x-2 px-5 py-2.5 ">
          <span>Usar ahora</span>
          <ArrowRight className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
