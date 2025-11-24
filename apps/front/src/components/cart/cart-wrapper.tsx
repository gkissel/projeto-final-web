import { Suspense } from "react";
import { CartList } from "./cart-list";
import { CartListSkeleton } from "./cart-list-skeleton";

export async function CartWrapper() {
  return (
    <div>
      <Suspense fallback={<CartListSkeleton />}>
        <CartList />
      </Suspense>
    </div>
  );
}
