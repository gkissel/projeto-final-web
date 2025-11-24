"use client";

import { Loader2, ShoppingCart } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { addToCartAction } from "@/actions/cart";
import { Button } from "@/components/ui/button";

interface AddToCartButtonProps {
  productId: string;
  stock: number;
}

export function AddToCartButton({ productId, stock }: AddToCartButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    startTransition(async () => {
      const [error] = await addToCartAction({ productId, quantity });

      if (error) {
        console.error(error);

        toast.error("Erro ao adicionar ao carrinho", {
          description: error.message,
        });
        return;
      }

      toast.success("Produto adicionado ao carrinho");
    });
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center rounded-md border">
        <button
          type="button"
          className="px-3 py-1 hover:bg-zinc-100 disabled:opacity-50"
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          disabled={isPending}
        >
          -
        </button>
        <span className="min-w-[3ch] px-3 py-1 text-center">{quantity}</span>
        <button
          type="button"
          className="px-3 py-1 hover:bg-zinc-100 disabled:opacity-50"
          onClick={() => setQuantity(Math.min(stock, quantity + 1))}
          disabled={isPending}
        >
          +
        </button>
      </div>
      <Button onClick={handleAddToCart} disabled={isPending || stock === 0}>
        {isPending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <ShoppingCart className="mr-2 h-4 w-4" />
        )}
        Adicionar ao Carrinho
      </Button>
    </div>
  );
}
