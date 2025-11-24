import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductAction } from "@/actions/products";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { DeleteProductButton } from "@/components/products/delete-product-button";
import { Button } from "@/components/ui/button";

interface ProductDetailProps {
  params: Promise<{ id: string }>;
}

export async function ProductDetail({ params }: ProductDetailProps) {
  const { id } = await params;
  const [error, product] = await getProductAction(id);

  if (error || !product) {
    notFound();
  }

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-100">
        {product.imageUrl ? (
          // biome-ignore lint/performance/noImgElement: External URLs not optimizable
          <img
            src={product.imageUrl}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-zinc-400">
            Sem imagem
          </div>
        )}
      </div>

      <div className="flex flex-col gap-8">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <h1 className="font-bold text-3xl text-zinc-900 tracking-tight sm:text-4xl">
                {product.title}
              </h1>
              <p className="font-medium text-lg text-zinc-500">
                {product.category || "Sem categoria"}
              </p>
            </div>
            <div className="flex gap-2">
              <Link href="/admin/produtos">
                <Button variant="outline" size="sm">
                  Voltar
                </Button>
              </Link>
              <DeleteProductButton
                productId={product.id}
                productName={product.title}
              />
            </div>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="font-bold text-3xl text-zinc-900">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(product.price)}
            </span>
          </div>
        </div>

        <div className="space-y-6 border-zinc-100 border-t pt-6">
          <div className="space-y-2">
            <h3 className="font-medium text-sm text-zinc-900">Descrição</h3>
            <p className="text-base text-zinc-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-medium text-sm text-zinc-900">
              Disponibilidade
            </h3>
            <p
              className={`font-medium text-sm ${
                product.stock > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.stock > 0
                ? `${product.stock} unidades em estoque`
                : "Esgotado"}
            </p>
          </div>
        </div>

        <div className="mt-auto pt-6">
          <AddToCartButton
            productId={product.id}
            productName={product.title}
            price={product.price}
            disabled={product.stock <= 0}
          />
        </div>
      </div>
    </div>
  );
}
