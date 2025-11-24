"server only";

import { env } from "@repo/env";

import { getToken } from "../auth";

type NextCacheConfig = {
  revalidate?: number;
  tags?: string[];
};

export type RequestConfig<TData = unknown> = {
  url?: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  params?: Record<string, string | number | boolean | null | undefined>;
  data?: TData | FormData;
  responseType?: "json" | "text" | "blob" | "arraybuffer";
  signal?: AbortSignal;
  headers?: HeadersInit;
  cache?: RequestCache;
  next?: NextCacheConfig;
  baseUrl?: string;
  accessToken?: string;
};

export type ResponseErrorConfig<TError = unknown> = TError;

export type ResponseConfig<TData = unknown, TError = unknown> =
  | [ResponseErrorConfig<TError>, null]
  | [null, TData];

type InternalRequestInit = RequestInit & { next?: NextCacheConfig };

function normalizeBaseUrl(baseUrl: string) {
  return baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
}

async function parseResponse(
  response: Response,
  responseType?: RequestConfig["responseType"],
) {
  if (response.status === 204) {
    return null;
  }

  if (responseType === "text") {
    return await response.text();
  }

  if (responseType === "blob") {
    return await response.blob();
  }

  if (responseType === "arraybuffer") {
    return await response.arrayBuffer();
  }

  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return await response.json();
  }

  if (contentType.startsWith("text/")) {
    return await response.text();
  }

  return await response.blob();
}

export function createHttpClient(defaultBaseUrl = env.PRODUCTS_API_URL) {
  const normalizedBase = normalizeBaseUrl(defaultBaseUrl);

  return async function httpClient<
    TData = unknown,
    TError = unknown,
    TVariables = unknown,
  >(config: RequestConfig<TVariables>): Promise<ResponseConfig<TData, TError>> {
    const {
      url = "",
      method,
      params,
      data,
      responseType,
      signal,
      headers,
      cache,
      next,
      baseUrl,
      accessToken,
    } = config;

    try {
      const requestUrl = new URL(
        url.replace(/^\//, ""),
        normalizeBaseUrl(baseUrl ?? normalizedBase),
      );

      if (params) {
        for (const [key, value] of Object.entries(params)) {
          if (value === undefined || value === null) continue;
          requestUrl.searchParams.set(key, String(value));
        }
      }

      const requestHeaders = new Headers(headers);

      let token = accessToken;

      if (!token && typeof window === "undefined") {
        token = await getToken();
      }

      if (token && !requestHeaders.has("Authorization")) {
        // biome-ignore lint/security/noSecrets: header only
        requestHeaders.set("Authorization", `Bearer ${token}`);
      }

      let body: BodyInit | undefined;

      if (data instanceof FormData) {
        body = data;
      } else if (data !== undefined) {
        if (!requestHeaders.has("Content-Type")) {
          requestHeaders.set("Content-Type", "application/json");
        }
        body = JSON.stringify(data);
      }

      const init: InternalRequestInit = {
        method,
        signal,
        headers: requestHeaders,
        body,
        cache,
        next,
      };

      const response = await fetch(requestUrl, init);

      if (!response.ok) {
        let errorPayload: unknown = null;
        try {
          errorPayload = await parseResponse(response, responseType);
        } catch {
          // ignore parse errors and fall back to default error shape
        }

        const fallbackError = {
          statusCode: response.status,
          message: response.statusText,
        } as const;

        return [
          (errorPayload || fallbackError) as ResponseErrorConfig<TError>,
          null,
        ];
      }

      const payload = (await parseResponse(response, responseType)) as TData;
      return [null, payload];
    } catch (error) {
      const normalizedError =
        error instanceof Error
          ? { message: error.message }
          : { message: "Unknown error" };
      return [normalizedError as ResponseErrorConfig<TError>, null];
    }
  };
}
