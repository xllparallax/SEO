import React from "react";

interface InfoTooltipProps {
  message: string;
  iconClassName?: string;
  tooltipClassName?: string;
  mb?: string;
}

const InfoTooltip: React.FC<InfoTooltipProps> = ({
  message,
  iconClassName = "",
  tooltipClassName = "",
  mb = "mb-3",
}) => {
  return (
    <div className={`hidden md:inline-block relative group ${mb}`}>
      <span
        className={`rounded-full bg-gray-400 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center cursor-default ${iconClassName}`}
      >
        i
      </span>
      <div
        className={`absolute bottom-full left-0 mb-2 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 ease-in-out ${tooltipClassName}`}
      >
        <div className="relative bg-gray-500 text-white text-xs rounded p-2 w-xs whitespace-normal break-words">
          {message}
          <div className="absolute top-full left-3 border-4 border-transparent border-t-gray-500"></div>
        </div>
      </div>
    </div>
  );
};

export default InfoTooltip;
