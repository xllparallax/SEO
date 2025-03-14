interface PaginationButtonProps {
  onClick?: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

export const PreviousButton = ({
  onClick,
  disabled,
  children,
}: PaginationButtonProps) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
  >
    {children ?? "Anterior"}
  </button>
);

export const NextButton = ({
  onClick,
  children,
  disabled,
}: PaginationButtonProps) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
  >
    {children ?? "Siguiente"}
  </button>
);
