import axios from "axios";

export const BASE_URL =
  // import.meta.env.VITE_API_BASE_URL || "https://vgmeci-ip-201-219-193-48.tunnelmole.net";
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const TIMEOUT = 100000;

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true,
});
