import { AlertNotification } from "./components/alerts";


/* eslint-disable @typescript-eslint/no-explicit-any */
export const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

type HttpOptions = RequestInit & { responseType?: "json" | "blob" };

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
    throw new Error(`HTTP error! status: ${res.status}`);
  }

  if (options?.responseType === "blob") {
    return res.blob() as Promise<T>;
  }

  return res.json();
}
