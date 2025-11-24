import { Search } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { loadProductSearchParams } from "@/lib/search-params";
import { buildQueryString } from "@/lib/url";

const CATEGORIES = [
  "Camisetas",
  "Calças",
  "Casacos",
  "Calçados",
  "Acessórios",
  "Moletons",
  "Camisas",
  "Bermudas",
];

const CATEGORY_FILTERS = [
  { label: "Todos", value: undefined },
  ...CATEGORIES.map((category) => ({
    label: category,
    value: category.toLowerCase(),
  })),
];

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

interface ProductFiltersProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function ProductFilters({ searchParams }: ProductFiltersProps) {
  const resolvedParams = loadProductSearchParams(await searchParams);

  return (
    <section className="flex flex-col gap-6">
      <form
        className="flex flex-col gap-4 md:flex-row"
        action="/produtos"
        method="get"
      >
        <div className="relative flex-1">
          <Search className="-translate-y-1/2 absolute top-1/2 left-4 h-4 w-4 text-zinc-400" />
          <input
            name="busca"
            defaultValue={resolvedParams.busca ?? ""}
            placeholder="Buscar produtos..."
            className="w-full rounded-full border-0 bg-white py-3 pr-4 pl-11 text-sm text-zinc-900 shadow-sm ring-1 ring-zinc-200 ring-inset placeholder:text-zinc-400 focus:ring-2 focus:ring-black focus:ring-inset"
          />
        </div>
        <div className="flex items-center gap-3">
          <label className="font-medium text-sm text-zinc-600" htmlFor="limit">
            Por página
          </label>
          <select
            id="limit"
            name="limit"
            defaultValue={resolvedParams.limit ?? 12}
            className="rounded-full border-0 bg-white py-3 pr-8 pl-4 text-sm text-zinc-900 shadow-sm ring-1 ring-zinc-200 ring-inset focus:ring-2 focus:ring-black focus:ring-inset"
          >
            {[12, 24, 36].map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <input
          type="hidden"
          name="categoria"
          value={resolvedParams.categoria ?? ""}
        />
        <input type="hidden" name="page" value={resolvedParams.page ?? 1} />
        <Button type="submit" className="rounded-full px-8 md:w-auto">
          Buscar
        </Button>
      </form>

      <div className="flex flex-wrap gap-2">
        {CATEGORY_FILTERS.map((filter) => {
          const isActive =
            (resolvedParams.categoria ?? "") === (filter.value ?? "");
          const href = buildProductsHref(resolvedParams, {
            categoria: filter.value,
            page: 1,
          });

          return (
            <Link
              key={filter.label}
              href={href}
              className={
                isActive
                  ? "rounded-full bg-zinc-900 px-4 py-2 font-medium text-sm text-white transition-colors hover:bg-zinc-800"
                  : "rounded-full bg-white px-4 py-2 font-medium text-sm text-zinc-600 shadow-sm ring-1 ring-zinc-200 ring-inset transition-colors hover:bg-zinc-50 hover:text-zinc-900"
              }
            >
              {filter.label}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
