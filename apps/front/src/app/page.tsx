import Link from "next/link";
import { Suspense } from "react";

import { ProductCard } from "@/components/products/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchProducts } from "@/lib/data/products";
import { cn } from "@/lib/utils";

const FEATURED_LIMIT = 4;
const NEW_ARRIVALS_LIMIT = 8;
const COLLECTION_TAGS = [
  "Athleisure",
  "Minimalista",
  "Clássicos",
  "Street",
  "Performance",
];
const CTA_BASE_CLASSES =
  "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
const CTA_PRIMARY_CLASSES = `${CTA_BASE_CLASSES} h-12 px-6 text-base text-white focus-visible:ring-black bg-black hover:bg-black/90`;
const CTA_SECONDARY_CLASSES = `${CTA_BASE_CLASSES} h-12 px-6 text-base text-zinc-900 focus-visible:ring-zinc-300 bg-zinc-100 hover:bg-zinc-200`;
const CTA_GHOST_CLASSES = `${CTA_BASE_CLASSES} h-11 px-4 text-sm text-zinc-900 focus-visible:ring-zinc-200 bg-transparent hover:bg-zinc-100`;

async function FeaturedProductsSection() {
  const data = await fetchProducts({ limit: FEATURED_LIMIT, page: 1 });
  const items = data.items.slice(0, FEATURED_LIMIT);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

async function NewArrivalsSection() {
  const data = await fetchProducts({ limit: NEW_ARRIVALS_LIMIT, page: 1 });
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {data.items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function ProductsGridSkeleton({
  items,
  className,
}: {
  items: number;
  className: string;
}) {
  const placeholders = Array.from(
    { length: items },
    (_, index) => `product-skeleton-${index}`,
  );

  return (
    <div className={cn("grid gap-6", className)}>
      {placeholders.map((key) => (
        <div
          key={key}
          className="space-y-4 rounded-3xl border border-zinc-200 bg-white p-4"
        >
          <Skeleton className="h-64 w-full rounded-2xl" />
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <div className="flex items-center gap-4">
            <Skeleton className="h-6 w-16" />
            <Skeleton className="h-9 w-24 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pt-12 pb-20">
      <section className="grid gap-10 rounded-[40px] border border-zinc-200 bg-white/90 p-10 shadow-(--uri-card-shadow) lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <p className="inline-flex rounded-full bg-zinc-100 px-4 py-1 font-medium text-sm text-zinc-600">
            Coleção 2025 já disponível
          </p>
          <h1 className="text-balance font-semibold text-4xl text-zinc-950 leading-tight tracking-tight lg:text-5xl">
            Estilo autêntico para realçar cada capítulo da sua rotina.
          </h1>
          <p className="max-w-2xl text-lg text-zinc-600">
            Combine tecnologia, conforto e design premium. Descubra lançamentos
            exclusivos e receba recomendações feitas para o seu ritmo.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/produtos" className={CTA_PRIMARY_CLASSES}>
              Explorar coleção
            </Link>
            <Link href="/sacola" className={CTA_SECONDARY_CLASSES}>
              Ver minha sacola
            </Link>
          </div>
          <div className="flex flex-wrap gap-4">
            {COLLECTION_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-zinc-200 px-4 py-1 font-medium text-sm text-zinc-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="grid gap-6 rounded-3xl bg-zinc-900/95 p-8 text-white">
          <div>
            <p className="text-sm text-zinc-400">Novidades semanais</p>
            <p className="font-semibold text-4xl">+80</p>
            <span className="text-sm text-zinc-400">peças exclusivas</span>
          </div>
          <div className="grid gap-4 rounded-2xl bg-white/10 p-6">
            <p className="text-sm text-zinc-400 uppercase tracking-widest">
              benefícios uri+
            </p>
            <p className="font-semibold text-2xl">
              Frete grátis & trocas fáceis
            </p>
            <p className="text-sm text-zinc-300">
              Compras acima de R$ 299 recebem upgrade automático para entrega
              expressa nas capitais do Brasil.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-zinc-300">
            <p className="font-medium text-white">
              Por que escolher a URI Store?
            </p>
            <ul className="space-y-2">
              <li>• Curadoria autoral e produção ética</li>
              <li>• Parcelamento em até 10x sem juros</li>
              <li>• Atendimento personalizado 24/7</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-zinc-500 uppercase tracking-[0.2em]">
              Lançamentos em destaque
            </p>
            <h2 className="font-semibold text-3xl text-zinc-950">
              Seleção curada pelo nosso estúdio
            </h2>
          </div>
          <Link href="/produtos" className={CTA_GHOST_CLASSES}>
            Ver catálogo completo →
          </Link>
        </div>
        <Suspense
          fallback={
            <ProductsGridSkeleton items={4} className="md:grid-cols-2" />
          }
        >
          <FeaturedProductsSection />
        </Suspense>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-zinc-500 uppercase tracking-[0.2em]">
              Chegaram esta semana
            </p>
            <h2 className="font-semibold text-3xl text-zinc-950">
              Novidades fresquinhas direto do ateliê
            </h2>
          </div>
          <Link href="/produtos?limit=24" className={CTA_GHOST_CLASSES}>
            Ver mais novidades
          </Link>
        </div>
        <Suspense
          fallback={
            <ProductsGridSkeleton
              items={6}
              className="md:grid-cols-2 lg:grid-cols-3"
            />
          }
        >
          <NewArrivalsSection />
        </Suspense>
      </section>
    </div>
  );
}
