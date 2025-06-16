import { useQuery } from "@tanstack/react-query";
import * as ScheduleServices from "../-services";

export const useGetSiteCategories = () => {
  const { data: categories, isLoading } = useQuery({
    queryKey: ["site-categories"],
    queryFn: async () => await ScheduleServices.getSiteCategories(),
  });

  return { categories, isLoading };
};
