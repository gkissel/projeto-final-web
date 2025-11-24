import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductAction } from "@/actions/products";
import { formatCurrency } from "@/lib/utils";
import { AddToCartButton } from "./add-to-cart-button";

interface ProductViewProps {
  params: Promise<{ id: string }>;
}

export async function ProductView({ params }: ProductViewProps) {
  const { id } = await params;
  const [error, product] = await getProductAction(id);

  if (error || !product) {
    notFound();
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-100">
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="space-y-8">
        <div className="space-y-4">
          <h1 className="font-bold text-3xl text-zinc-900 tracking-tight sm:text-4xl">
            {product.title}
          </h1>
          <p className="font-medium text-2xl text-zinc-900 tracking-tight">
            {formatCurrency(product.price / 100)}
          </p>
          {product.stock > 0 ? (
            <div className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 font-semibold text-green-700 text-xs">
              Em Estoque
            </div>
          ) : (
            <div className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 font-semibold text-red-700 text-xs">
              Sem Estoque
            </div>
          )}
        </div>

        <div className="prose prose-zinc text-zinc-500">
          <p>{product.description}</p>
        </div>

        <div className="border-zinc-200 border-t pt-8">
          <AddToCartButton productId={product.id} stock={product.stock} />
        </div>
      </div>
    </div>
  );
}
