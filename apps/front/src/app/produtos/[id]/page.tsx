import { Suspense } from "react";
import { ProductView } from "@/components/products/product-view";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <Suspense
        fallback={
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="aspect-square animate-pulse rounded-2xl bg-zinc-100" />
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="h-4 w-32 animate-pulse rounded bg-zinc-100" />
                <div className="h-12 w-3/4 animate-pulse rounded bg-zinc-100" />
                <div className="h-8 w-24 animate-pulse rounded bg-zinc-100" />
              </div>
              <div className="space-y-4">
                <div className="h-4 w-full animate-pulse rounded bg-zinc-100" />
                <div className="h-4 w-full animate-pulse rounded bg-zinc-100" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-zinc-100" />
              </div>
            </div>
          </div>
        }
      >
        <ProductView params={params} />
      </Suspense>
    </div>
  );
}
