import { createLoader, parseAsInteger, parseAsString } from "nuqs/server";

export const productSearchParams = {
  busca: parseAsString,
  categoria: parseAsString,
  page: parseAsInteger.withDefault(1),
  limit: parseAsInteger.withDefault(12),
};

export const loadProductSearchParams = createLoader(productSearchParams);
