import { useQuery } from "@tanstack/react-query";
import * as ScheduleServices from "../-services";

export const useGetScheduleContents = () => {
  const { data: schedules, isLoading } = useQuery({
    queryKey: ["schedules"],
    queryFn: async () => await ScheduleServices.getScheduleContents(),
  });

  return { schedules, isLoading };
};
