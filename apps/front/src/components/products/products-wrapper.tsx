import { Suspense } from "react";
import { ProductsList } from "./products-list";
import { ProductsListSkeleton } from "./products-list-skeleton";

export async function ProductsWrapper() {
  return (
    <div>
      <Suspense fallback={<ProductsListSkeleton />}>
        <ProductsList />
      </Suspense>
    </div>
  );
}
