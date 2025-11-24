"use server";

import {
  deleteSacola,
  deleteSacolaCupom,
  deleteSacolaItemid,
  getSacola,
  patchSacolaItemid,
  postSacola,
  postSacolaCep,
  postSacolaCupom,
} from "@/gen/cart/requests";
import type {
  DeleteSacolaItemidPathParams,
  PatchSacolaItemidMutationRequest,
  PatchSacolaItemidPathParams,
  PostSacolaMutationRequest,
} from "@/gen/cart/types";
import { updateTag } from "next/cache";

export async function getCartAction() {
  return getSacola({
    next: {
      tags: ["cart"],
    },
  });
}

export async function addToCartAction(item: PostSacolaMutationRequest) {
  const result = await postSacola(item);
  updateTag("cart");
  return result;
}

export async function updateCartItemAction(
  itemId: PatchSacolaItemidPathParams["itemId"],
  data: PatchSacolaItemidMutationRequest,
) {
  const result = await patchSacolaItemid(itemId, data);
  updateTag("cart");
  return result;
}

export async function deleteCartItemAction(
  itemId: DeleteSacolaItemidPathParams["itemId"],
) {
  const result = await deleteSacolaItemid(itemId);
  updateTag("cart");
  return result;
}

export async function clearCartAction() {
  const result = await deleteSacola();
  updateTag("cart");
  return result;
}

export async function updateCepAction(zipCode: string) {
  const result = await postSacolaCep({ zipCode });
  updateTag("cart");
  return result;
}

export async function applyCouponAction(code: string) {
  const result = await postSacolaCupom({ code });
  updateTag("cart");
  return result;
}

export async function removeCouponAction() {
  const result = await deleteSacolaCupom();
  updateTag("cart");

  console.log(result);
  return result;
}
