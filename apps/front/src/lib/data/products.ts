import { notFound } from "next/navigation";

import type {
  GetProdutosIdPathParams,
  GetProdutosQueryParams,
  GetProdutosQueryResponse,
} from "@/gen/products";
import { getProdutos, getProdutosId } from "@/gen/products";
import type { Product } from "@/gen/products/types/Product";

function handleProductError(error: unknown): never {
  if (!error) {
    throw new Error("Falha ao carregar dados de produtos.");
  }

  const normalized = error as { statusCode?: number; message?: string };
  if (normalized.statusCode === 404) {
    notFound();
  }

  throw new Error(
    normalized.message ?? "Não foi possível carregar os produtos.",
  );
}

export async function fetchProducts(
  params: GetProdutosQueryParams = {},
): Promise<GetProdutosQueryResponse> {
  const [error, data] = await getProdutos(params);
  console.log(params);
  if (error || !data) {
    handleProductError(error);
  }

  return data;
}

export async function fetchProductById(
  productId: GetProdutosIdPathParams["id"],
): Promise<Product> {
  const [error, data] = await getProdutosId(productId);

  if (error || !data) {
    handleProductError(error);
  }

  return data;
}
