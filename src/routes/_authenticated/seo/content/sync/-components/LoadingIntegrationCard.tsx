import React from "react";
import { Skeleton } from "../../../../../../components/ui/skeleton";

const LoadingIntegrationCard = React.memo(() => {
  return (
    <article className="w-full p-6 flex gap-4 items-center rounded-xl dark:bg-gray-900 border border-gray-100 dark:border-gray-700">
      <Skeleton className="rounded-sm" h="50px" w="50px" />
      <div className="flex flex-col gap-3">
        <Skeleton h="18px" w="100px" />
        <Skeleton h="18px" w="150px" />
      </div>
    </article>
  );
});

LoadingIntegrationCard.displayName = "LoadingIntegrationCard";
export default LoadingIntegrationCard;
