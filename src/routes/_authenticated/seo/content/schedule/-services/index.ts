import { Schedule } from "../-components/schedule-form-content";
import { apiClient } from "../../../../../../http";

async function createSchedule(schedule: Schedule) {
  const response = await apiClient.post("/schedule", schedule);

  return response.data;
}
async function getScheduleContents() {
  const response = await apiClient.get("/schedule");

  return response.data;
}

async function getScheduleContent(scheduleId: string) {
  const response = await apiClient.get(`/schedule/${scheduleId}`);

  return response.data;
}

async function deleteSchedule(scheduleId: string) {
  return await apiClient.delete(`/schedule/${scheduleId}`);
}

async function getSiteCategories() {
  const response = await apiClient.get("/wordpress/categories");

  return response.data;
}

async function runSchedule({
  scheduleId,
  userId,
}: {
  userId: string;
  scheduleId: string;
}) {
  const response = await apiClient.post(
    `/schedule/${scheduleId}/run-now`,
    { userId },
    { timeout: 10000000 }
  );

  return response.data;
}

export {
  getScheduleContent,
  deleteSchedule,
  createSchedule,
  getSiteCategories,
  getScheduleContents,
  runSchedule,
};
