import { Suspense } from "react";

import { ProductCount } from "@/components/products/product-count";
import { ProductFilters } from "@/components/products/product-filters";
import { ProductGridSkeleton } from "@/components/products/product-grid-skeleton";
import { ProductListing } from "@/components/products/product-listing";

interface ProductsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <h1 className="font-bold text-4xl text-zinc-900 tracking-tight">
            Nossos Produtos
          </h1>
          <p className="max-w-lg text-lg text-zinc-500">
            Explore nossa coleção exclusiva de roupas e acessórios.
          </p>
        </div>
        <Suspense
          fallback={
            <div className="h-8 w-32 animate-pulse rounded-full bg-zinc-100" />
          }
        >
          <ProductCount searchParams={searchParams} />
        </Suspense>
      </header>

      <Suspense
        fallback={
          <div className="h-20 w-full animate-pulse rounded-2xl bg-zinc-50" />
        }
      >
        <ProductFilters searchParams={searchParams} />
      </Suspense>

      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductListing searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
