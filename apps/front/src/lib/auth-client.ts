import { env } from "@repo/env";

import {
  createHttpClient,
  type RequestConfig,
  type ResponseConfig,
  type ResponseErrorConfig,
} from "./http-client";

export type { RequestConfig, ResponseConfig, ResponseErrorConfig };

const httpClient = createHttpClient(env.AUTH_API_URL);

export default httpClient;
