import { env } from "@repo/env";
import ky, { HTTPError, type Options as KyOptions } from "ky";

export type RequestConfig<TData = unknown> = {
  url?: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  params?: Record<string, string | number | boolean | null | undefined>;
  data?: TData | FormData;
  responseType?:
    | "json"
    | "text"
    | "blob"
    | "arraybuffer"
    | "document"
    | "stream";
  signal?: AbortSignal;
  headers?: HeadersInit;
  accessToken?: string;
  baseUrl?: string;
} & RequestInit;

export type ResponseErrorConfig<TError = unknown> = TError;

export type ResponseConfig<TData = unknown, TError = unknown> =
  | [ResponseErrorConfig<TError>, null]
  | [null, TData];

async function parseResponse(
  response: Response,
  responseType?: string,
): Promise<unknown> {
  if (response.status === 204) {
    return null;
  }

  switch (responseType) {
    case "text":
      return await response.text();
    case "blob":
      return await response.blob();
    case "arraybuffer":
      return await response.arrayBuffer();
    default: {
      // eslint-disable-next-line no-case-declarations
      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        return await response.json();
      } else if (contentType.includes("text/")) {
        return await response.text();
      } else {
        return await response.blob();
      }
    }
  }
}

export const httpClient = async <
  TData = unknown,
  TError = unknown,
  TVariables = unknown,
>(
  config: RequestConfig<TVariables>,
): Promise<ResponseConfig<TData, TError>> => {
  try {
    const {
      url = "",
      method,
      params,
      data,
      responseType,
      signal,
      headers,
      accessToken,
      baseUrl,
      ...rest
    } = config;

    const requestHeaders = new Headers(headers ?? {});

    if (accessToken) {
      // biome-ignore lint/security/noSecrets: Authorization header name only
      requestHeaders.set("Authorization", `Bearer ${accessToken}`);
    }

    const kyOptions: KyOptions = {
      method: method.toLowerCase() as Lowercase<typeof method>,
      signal,
      headers: requestHeaders,
      prefixUrl: baseUrl ?? env.PRODUCTS_API_URL,
      ...rest,
    };

    if (params) {
      const normalizedParams: Record<string, string | number | boolean> = {};
      for (const [key, value] of Object.entries(params)) {
        if (value === undefined || value === null) continue;
        normalizedParams[key] = value as string | number | boolean;
      }

      if (Object.keys(normalizedParams).length > 0) {
        kyOptions.searchParams = normalizedParams;
      }
    }

    if (data) {
      if (data instanceof FormData) {
        kyOptions.body = data;
      } else {
        kyOptions.json = data;
      }
    }

    const response = await ky(url.replace(/^\//, ""), kyOptions);

    const responseData = await parseResponse(response, responseType);
    return [null, responseData as TData];
  } catch (error) {
    if (error instanceof HTTPError) {
      const { response } = error;
      let errorData: unknown;

      try {
        errorData = await parseResponse(response);
      } catch {
        errorData = {
          status: response.status,
          message: response.statusText,
        };
      }
      return [errorData as ResponseErrorConfig<TError>, null];
    }

    const networkError = {
      message: error instanceof Error ? error.message : "Unknown error",
      type: "network_error",
      status: 0,
      statusText: "Network Error",
    };
    return [networkError as ResponseErrorConfig<TError>, null];
  }
};

export default httpClient;
