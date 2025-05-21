import axios from "axios";

// export const BASE_URL =
//   "https://nebula-server-843813356799.us-central1.run.app";

export const BASE_URL = "http://localhost:3000";

const TIMEOUT = 10000;

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true,
});
