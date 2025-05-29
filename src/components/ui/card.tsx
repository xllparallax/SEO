import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
  gradient?: "none" | "primary" | "secondary" | "accent";
  hover?: boolean;
  bordered?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  padding = "md",
  gradient = "none",
  hover = false,
  bordered = false,
  className = "",
  ...props
}) => {
  const paddingClasses = {
    none: "",
    sm: "p-3",
    md: "p-4",
    lg: "p-6",
  };

  const gradientClasses = {
    none: "bg-white dark:bg-dark-200",
    primary: "bg-gradient-primary",
    secondary: "bg-gradient-secondary",
    accent: "bg-gradient-accent",
  };

  const hoverClass = hover
    ? "transition-transform duration-300 hover:scale-105 hover:shadow-lg"
    : "";

  const borderClass =
    bordered && gradient === "none"
      ? "border border-light-400 dark:border-dark-300"
      : "";

  return (
    <div
      className={`rounded-2xl card rounded-card ${paddingClasses[padding]} ${gradientClasses[gradient]} ${hoverClass} ${borderClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<CardProps> = ({
  children,
  className = "",
}) => {
  return (
    <div className={`px-6 py-4 border-b border-gray-200 ${className}`}>
      {children}
    </div>
  );
};

export const CardContent: React.FC<CardProps> = ({
  children,
  className = "",
}) => {
  return <div className={`px-6 py-4 ${className}`}>{children}</div>;
};

export const CardFooter: React.FC<CardProps> = ({
  children,
  className = "",
}) => {
  return (
    <div
      className={`px-6 py-4 bg-gray-50 border-t border-gray-200 ${className}`}
    >
      {children}
    </div>
  );
};
