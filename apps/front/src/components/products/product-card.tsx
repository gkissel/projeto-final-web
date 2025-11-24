"use client";

import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import type { Product } from "../../gen/products/types/Product";
import { formatCurrency } from "../../lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col gap-4">
      <Link
        href={`/produtos/${product.id}`}
        className="relative aspect-square overflow-hidden rounded-xl bg-zinc-100"
      >
        <Image
          src={product.imageUrl}
          alt={product.title}
          width={400}
          height={400}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-col gap-1">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="font-medium text-xs text-zinc-500 uppercase tracking-wider">
              {product.category}
            </p>
            <Link
              href={`/produtos/${product.id}`}
              className="block font-medium text-base text-zinc-900"
            >
              {product.title}
            </Link>
          </div>
          <span className="font-semibold text-sm text-zinc-900">
            {formatCurrency(product.price)}
          </span>
        </div>
        <p className="line-clamp-2 text-sm text-zinc-500">
          {product.description}
        </p>
        <div className="pt-2">
          <AddToCartButton
            productId={product.id}
            productName={product.title}
            price={product.price}
            disabled={product.stock === 0}
          />
        </div>
      </div>
    </article>
  );
}
