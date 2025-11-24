import { env } from "@repo/env";

import { getToken } from "../../auth";
import type { CartResponse } from "../../gen/auth/types/CartResponse";
import type { GetSacola401 } from "../../gen/auth/types/GetSacola";
import { CACHE_TAGS } from "../cache-tags";

const CART_BASE_URL = env.CART_API_URL.endsWith("/")
  ? env.CART_API_URL
  : `${env.CART_API_URL}/`;

type NextFetchOptions = RequestInit & {
  next?: {
    tags?: string[];
    revalidate?: number;
  };
};

export type CartFetchResult = {
  data: CartResponse | null;
  error?: GetSacola401 | Error;
};

export async function fetchCart(): Promise<CartFetchResult> {
  const token = await getToken();
  const url = new URL("sacola", CART_BASE_URL);
  const headers: HeadersInit = token
    ? { Authorization: `Bearer ${token}` }
    : {};

  const init: NextFetchOptions = {
    headers,
    cache: "force-cache",
    next: { tags: [CACHE_TAGS.cart()] },
  };

  const response = await fetch(url, init);

  if (response.status === 401) {
    try {
      const error = (await response.json()) as GetSacola401;
      return { data: null, error };
    } catch {
      return { data: null };
    }
  }

  if (!response.ok) {
    console.error(response);
    return { data: null };
  }

  const data = (await response.json()) as CartResponse;
  return { data };
}
