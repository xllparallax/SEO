import { Skeleton } from "../../../../../../components/ui/skeleton";

interface Props {
  title: string;
  icon: React.ReactNode;
  iconBg: string;
  value: string | number;
  percentage?: number;
  isLoading?: boolean;
}

export function Cards({
  title,
  icon,
  iconBg,
  value,
  percentage,
  isLoading,
}: Props) {
  return (
    <div className="flex items-center justify-between w-full h-24 px-4 py-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <div className="flex flex-col gap-4 flex-1">
        <div className="flex items-center justify-between w-full">
          <p className="text-xs text-neutral-600 dark:text-white font-semibold">
            {title}
          </p>
        </div>
        <div className="flex items-center justify-between w-full">
          <p className="text-xl font-semibold text-neutral-600 dark:text-white">
            {isLoading ? <Skeleton h="2rem" w="3rem" /> : value}
          </p>
          <p>{isLoading ? <Skeleton h="2rem" w="3rem" /> : percentage}</p>
        </div>
      </div>
      <div className={`${iconBg} rounded-lg p-2`}>{icon}</div>
    </div>
  );
}
