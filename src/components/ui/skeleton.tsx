interface SkeletonProps {
  h?: string;
  w?: string;
  className?: string;
}

export function Skeleton({
  h = "1rem",
  w = "100%",
  className = "",
}: SkeletonProps): JSX.Element {
  return (
    <div
      style={{ height: h, width: w }}
      className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded-lg ${className}`}
    ></div>
  );
}
