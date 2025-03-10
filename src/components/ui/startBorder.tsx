import React from "react";

type StarBorderProps<T extends React.ElementType> =
  React.ComponentPropsWithoutRef<T> & {
    as?: T;
    className?: string;
    children?: React.ReactNode;
    color?: string;
    speed?: React.CSSProperties["animationDuration"];
  };

const StarBorder = <T extends React.ElementType = "button">({
  as,
  className = "",
  // Cambiado el color por defecto para light mode
  color = "black",
  speed = "6s",
  children,
  ...rest
}: StarBorderProps<T>) => {
  const Component = as || "button";

  return (
    <>
      <Component
        className={`relative inline-block py-[1px] overflow-hidden rounded-[20px] ${className}`}
        {...rest}
      >
        <div
          className="absolute w-[300%] h-[50%] opacity-70 bottom-[-11px] right-[-250%] rounded-full animate-star-movement-bottom z-0"
          style={{
            background: `radial-gradient(circle, ${color}, transparent 10%)`,
            animationDuration: speed,
          }}
        ></div>
        <div
          className="absolute w-[300%] h-[50%] opacity-70 top-[-10px] left-[-250%] rounded-full animate-star-movement-top z-0"
          style={{
            background: `radial-gradient(circle, ${color}, transparent 10%)`,
            animationDuration: speed,
          }}
        ></div>
        {/* Cambiado para un tema light */}
        <div className="relative z-10 bg-gradient-to-b from-white to-gray-50 border border-gray-300 text-gray-800 text-center text-[16px] py-[16px] px-[26px] rounded-[20px]">
          {children}
        </div>
      </Component>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes star-movement-bottom {
              0% { transform: translate(0%, 0%); opacity: 1; }
              100% { transform: translate(-100%, 0%); opacity: 0; }
            }
            @keyframes star-movement-top {
              0% { transform: translate(0%, 0%); opacity: 1; }
              100% { transform: translate(100%, 0%); opacity: 0; }
            }
            .animate-star-movement-bottom {
              animation: star-movement-bottom linear infinite alternate;
            }
            .animate-star-movement-top {
              animation: star-movement-top linear infinite alternate;
            }
          `,
        }}
      />
    </>
  );
};

export default StarBorder;
