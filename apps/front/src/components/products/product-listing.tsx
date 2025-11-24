import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { fetchProducts } from "@/lib/data/products";
import { loadProductSearchParams } from "@/lib/search-params";
import { buildQueryString } from "@/lib/url";

function buildProductsHref(
  params: Awaited<ReturnType<typeof loadProductSearchParams>>,
  overrides: Partial<Awaited<ReturnType<typeof loadProductSearchParams>>>,
) {
  const search = buildQueryString({
    ...params,
    ...overrides,
  });

  const query = search.toString();
  return query ? `/produtos?${query}` : "/produtos";
}

interface ProductListingProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function ProductListing({ searchParams }: ProductListingProps) {
  const resolvedParams = loadProductSearchParams(await searchParams);
  const data = await fetchProducts({
    ...resolvedParams,
    busca: resolvedParams.busca ?? undefined,
    categoria: resolvedParams.categoria ?? undefined,
  });

  const currentPage = resolvedParams.page ?? 1;
  const totalPages = data.meta.totalPages ?? 1;

  if (data.items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-zinc-300 border-dashed p-12 text-center">
        <p className="font-semibold text-lg text-zinc-900">
          Nenhum produto encontrado
        </p>
        <p className="text-sm text-zinc-500">
          Ajuste os filtros ou tente outro termo de busca para continuar
          explorando.
        </p>
        <Link
          href="/produtos"
          className="font-medium text-black text-sm underline"
        >
          Limpar filtros
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 bg-white px-6 py-4">
        <span className="text-sm text-zinc-500">
          Página {currentPage} de {totalPages}
        </span>
        <div className="flex items-center gap-3">
          <Link
            className="rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-600 disabled:cursor-not-allowed disabled:opacity-50"
            aria-disabled={currentPage <= 1}
            href={buildProductsHref(resolvedParams, { page: currentPage - 1 })}
          >
            Anterior
          </Link>
          <Link
            className="rounded-full border border-black bg-black px-4 py-2 font-medium text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
            aria-disabled={currentPage >= totalPages}
            href={buildProductsHref(resolvedParams, { page: currentPage + 1 })}
          >
            Próxima
          </Link>
        </div>
      </div>
    </>
  );
}
