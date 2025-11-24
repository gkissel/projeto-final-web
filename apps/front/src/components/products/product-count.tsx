import { fetchProducts } from "@/lib/data/products";
import { loadProductSearchParams } from "@/lib/search-params";

interface ProductCountProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function ProductCount({ searchParams }: ProductCountProps) {
  const resolvedParams = loadProductSearchParams(await searchParams);
  const data = await fetchProducts({
    ...resolvedParams,
    busca: resolvedParams.busca ?? undefined,
    categoria: resolvedParams.categoria ?? undefined,
  });

  const totalItems = data.meta.total ?? 0;

  return (
    <span className="font-medium text-sm text-zinc-500">
      {totalItems} produtos encontrados
    </span>
  );
}
