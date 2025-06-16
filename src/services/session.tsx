import { apiClient } from "../http";

async function getSession() {
  const data = await apiClient.get("/session");

  return data.data;
}

export { getSession };
