"use client";

import { ShoppingCart } from "lucide-react";
import { type FC, memo, useCallback, useState, useTransition } from "react";
import { toast } from "sonner";
import { addToCartAction } from "@/actions/cart";
import { Button } from "@/components/ui/button";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  price: number;
  disabled?: boolean;
}

export const AddToCartButton: FC<AddToCartButtonProps> = memo(
  ({ productId, productName, price: _price, disabled }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isPending, startTransition] = useTransition();

    const handleAddToCart = useCallback(async () => {
      setIsSubmitting(true);

      const loadingToast = toast.loading(
        `Adicionando ${productName} ao carrinho...`,
      );

      const [error] = await addToCartAction({
        productId,
        quantity: 1,
      });

      setIsSubmitting(false);
      toast.dismiss(loadingToast);

      if (error) {
        return toast.error("Erro ao adicionar ao carrinho", {
          description: error.message || "Tente novamente mais tarde",
        });
      }

      toast.success("Produto adicionado ao carrinho!", {
        description: productName,
      });

      startTransition(() => {
        // Refresh to show updated cart
      });
    }, [productId, productName]);

    const busy = isSubmitting || isPending;

    return (
      <Button
        disabled={busy || disabled}
        onClick={handleAddToCart}
        aria-busy={busy}
        className="w-full"
        title={busy ? "Adicionando..." : `Adicionar ${productName} ao carrinho`}
      >
        <ShoppingCart className="mr-2 h-4 w-4" />
        {busy ? "Adicionando..." : "Adicionar ao Carrinho"}
        <span className="sr-only">
          {busy
            ? "Adicionando ao carrinho"
            : `Adicionar ${productName} ao carrinho`}
        </span>
      </Button>
    );
  },
);

AddToCartButton.displayName = "AddToCartButton";
