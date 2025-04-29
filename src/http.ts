import axios from "axios";
import { AlertNotification } from "./components/alerts";

/* eslint-disable @typescript-eslint/no-explicit-any */
export const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
const TIMEOUT = 10000; // 10 segundos

type HttpOptions = RequestInit & {
  responseType?: "json" | "blob" | "text"; // Añadimos "text" como opción
};

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true,
});

export async function http<T = any>(
  path: string,
  options?: HttpOptions
): Promise<T> {
  if (!navigator.onLine) {
    AlertNotification({
      message: "No tienes conexión a internet.",
    });
    throw new Error("No tienes conexión a internet.");
  }

  const headers: HeadersInit = {};

  if (!(options?.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  if (options?.headers) {
    Object.assign(headers, options.headers);
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`HTTP error! status: ${res.status} - ${errorText}`);
  }

  if (options?.responseType === "blob") {
    return res.blob() as Promise<T>;
  }

  if (options?.responseType === "text") {
    return res.text() as Promise<T>;
  }

  return res.json();
}
