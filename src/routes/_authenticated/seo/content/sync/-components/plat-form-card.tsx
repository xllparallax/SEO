import type { Platform } from "..";
import VTEXLogo from "../../../../../../../public/imgs/VTEX_logo.png";
import WordPressLogo from "../../../../../../../public/imgs/wordPress_logo.png";

interface PlatformCardProps {
  platform: Platform;
  isSelected: boolean;
  onClick: () => void;
  onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
  onMouseLeave: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export function PlatformCard({
  platform,
  isSelected,
  onClick,
  onMouseMove,
  onMouseLeave,
}: PlatformCardProps) {
  return (
    <div
      className={`
          relative w-full h-24 cursor-pointer transition-all duration-300 rounded-lg overflow-hidden
          ${
            isSelected
              ? "bg-indigo-50 dark:bg-indigo-900/30 border-2 border-indigo-50 dark:border-indigo-900/30"
              : "bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
          }
          backdrop-blur-sm
        `}
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div
        className="absolute pointer-events-none opacity-0 transition-opacity duration-300 hover-circle"
        style={{
          width: "15rem",
          height: "15rem",
          background: `radial-gradient(circle, ${
            platform.platform === "vtex" ? "#ecb5c8cc" : "#b6ddeccc"
          } 0%, transparent 70%)`,
          borderRadius: "50%",
          filter: "blur(15px)",
          transform: "translate(-50%, -50%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-start h-full p-6 gap-6">
        {platform.platform === "vtex" && (
          <img src={VTEXLogo} alt="Logo Plataforma" className="h-8 w-auto" />
        )}
        {platform.platform === "wordpress" && (
          <img
            src={WordPressLogo}
            alt="Logo Plataforma"
            className="h-9 w-auto"
          />
        )}
        <div className="flex flex-col gap-1.5">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {platform.name}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-200">
            {platform.description}
          </p>
        </div>
      </div>
    </div>
  );
}
