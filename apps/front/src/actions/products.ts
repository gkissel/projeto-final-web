"use server";

import { updateTag } from "next/cache";
import {
  deleteProdutosId,
  getProdutos,
  getProdutosId,
  postProdutos,
} from "@/gen/products/requests";
import type {
  DeleteProdutosIdPathParams,
  GetProdutosIdPathParams,
  GetProdutosQueryParams,
  PostProdutosMutationRequest,
} from "@/gen/products/types";

export async function getProductsAction(params?: GetProdutosQueryParams) {
  return getProdutos(params, {
    next: {
      tags: ["products"],
    },
  });
}

export async function getProductAction(
  productId: GetProdutosIdPathParams["id"],
) {
  return getProdutosId(productId, {
    next: {
      tags: [productId, "products"],
    },
  });
}

export async function createProductAction(
  product: PostProdutosMutationRequest,
) {
  const result = await postProdutos(product);
  updateTag("products");
  return result;
}

export async function deleteProductAction(
  productId: DeleteProdutosIdPathParams["id"],
) {
  const result = await deleteProdutosId(productId);
  updateTag("products");
  return result;
}
