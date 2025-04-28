import ReactDOM from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import React, { ReactNode, useEffect, useState } from "react";
import { cn } from "../../../lib";

interface ExpandableDescriptionProps {
  primary: ReactNode;
  secondary: ReactNode;
}

export const AlertDialogTitle: React.FC<{ children: ReactNode }> = ({
  children,
}) => (
  <h3 className="text-sm font-semibold text-gray-700 text-left">{children}</h3>
);

export const AlertDialogDescription: React.FC<{ children: ReactNode }> = ({
  children,
}) => <p className="text-xs mt-4 text-gray-600">{children}</p>;

export const ExpandableDescription: React.FC<ExpandableDescriptionProps> = ({
  primary,
  secondary,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex w-full h-full overflow-auto rounded">
      <div
        className={`transition-all h-[78vh] overflow-y-auto duration-300 pr-4 ${
          expanded ? "w-3/5" : "w-[calc(100%-3rem)]"
        }`}
        style={{ scrollbarWidth: "none" }}
      >
        {primary}
      </div>
      <div
        className={`relative transition-all duration-300 bg-indigo-500 overflow-hidden rounded-r-xl ${
          expanded ? "w-2/5" : "w-12"
        }`}
      >
        <button
          onClick={() => setExpanded(!expanded)}
          className="absolute flex items-center justify-center top-1/2 left-1 transform -translate-x-1/2 -translate-y-1/2 bg-white p-1 rounded-full shadow z-10"
          aria-label="Expandir o contraer"
        >
          {expanded ? (
            <ChevronRight size={16} className="text-indigo-500" />
          ) : (
            <ChevronLeft size={16} className="text-indigo-500" />
          )}
        </button>
        {expanded && <div className="p-4">{secondary}</div>}
      </div>
    </div>
  );
};

export const AlertDialogFooter: React.FC<{ children: ReactNode }> = ({
  children,
}) => <div className="mt-6">{children}</div>;

export const AlertDialogCloseButton: React.FC<{ onClose: () => void }> = ({
  onClose,
}) => (
  <button
    onClick={onClose}
    className="absolute top-4 right-4 p-1 text-gray-500 hover:bg-gray-100 text-2xl leading-none cursor-pointer rounded-full"
    aria-label="Cerrar diálogo"
  >
    <X size={16} />
  </button>
);

interface AlertDialogProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  className?: string;
}

const AlertDialog: React.FC<AlertDialogProps> = ({
  open,
  onClose,
  title,
  description,
  footer,
  children,
  className,
}) => {
  const [isVisible, setIsVisible] = useState(open);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    if (open) {
      setIsVisible(true);
      setTimeout(() => {
        setAnimateIn(true);
      }, 10);
      document.body.style.overflow = "hidden";
    } else {
      setAnimateIn(false);
      document.body.style.overflow = "";
      const timeout = setTimeout(() => {
        setIsVisible(false);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [open]);

  if (!isVisible) return null;

  return ReactDOM.createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className={`fixed inset-0 bg-black transition-opacity duration-500 ${
          animateIn ? "opacity-50" : "opacity-0"
        }`}
        onClick={onClose}
      ></div>
      <div
        className={cn(
          "relative bg-white rounded-lg shadow-lg z-10 w-[720px] mx-auto p-6 transform transition-all duration-200",
          animateIn ? "opacity-100 scale-100" : "opacity-0 scale-95",
          className
        )}
      >
        {title && <AlertDialogTitle>{title}</AlertDialogTitle>}
        <AlertDialogCloseButton onClose={onClose} />
        {description && (
          <AlertDialogDescription>{description}</AlertDialogDescription>
        )}
        <div>{children}</div>
        {footer && <AlertDialogFooter>{footer}</AlertDialogFooter>}
      </div>
    </div>,
    document.body
  );
};

export default AlertDialog;
