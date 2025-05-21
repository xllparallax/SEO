import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import * as ScheduleServices from "../-services";
import { Schedule } from "../-components/schedule-form-content";
import { SuccessNotification } from "../../../../../../components/ui/alerts";
import { v4 as uuid } from "uuid";

export const useSchedule = () => {
  const [formData, setFormData] = useState<Schedule>({
    contentId: uuid(),
    keyword: "",
    category: "",
    scheduledFor: new Date().toISOString().split("T")[0] + "T00:00:00Z",
    publishedAt: new Date().toISOString().split("T")[0] + "T00:00:00Z",
    language: "es",
    cronExpression: "",
    isRecurring: false,
    typeContent: "Recipe",
    status: "scheduled",
  });

  const handleOnChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const queryClient = useQueryClient();

  const { mutateAsync: scheduleContent, isPending } = useMutation({
    mutationFn: async (data: Schedule) => {
      return await ScheduleServices.createSchedule(data);
    },
    onMutate: async (newData: Schedule) => {
      await queryClient.cancelQueries({ queryKey: ["schedules"] });

      const previous = queryClient.getQueryData<Schedule[]>(["schedules"]);

      queryClient.setQueryData<Schedule[]>(["schedules"], (old = []) => [
        ...old,
        newData,
      ]);

      return { previous };
    },
    onError: (_err, _newData, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["schedules"], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["schedules"] });
    },
    onSuccess: () => {
      SuccessNotification({ message: "Contenido programado." });
    },
  });

  return {
    scheduleContent,
    isPending,
    handleOnChange,
    formData,
  };
};
