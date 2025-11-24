"use client";

import { deleteCartItemAction, updateCartItemAction } from "@/actions/cart";
import { Button } from "@/components/ui/button";
import type { CartItem as CartItemType } from "@/gen/cart/types";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { type FC, memo, useCallback, useState, useTransition } from "react";
import { toast } from "sonner";

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: FC<CartItemProps> = memo(({ item }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleUpdateQuantity = useCallback(
    async (newQuantity: number) => {
      if (newQuantity < 1) return;

      setIsUpdating(true);

      const [error] = await updateCartItemAction(item.id, {
        quantity: newQuantity,
      });

      setIsUpdating(false);

      if (error) {
        toast.error("Erro ao atualizar quantidade", {
          description: error.message || "Tente novamente",
        });
        return;
      }

      startTransition(() => {
        // Refresh to show updated cart
      });
    },
    [item.id],
  );

  const handleRemove = useCallback(async () => {
    setIsDeleting(true);

    const loadingToast = toast.loading("Removendo item do carrinho...");

    const [error] = await deleteCartItemAction(item.id);

    setIsDeleting(false);
    toast.dismiss(loadingToast);

    if (error) {
      toast.error("Erro ao remover item", {
        description: error.message || "Tente novamente",
      });
      return;
    }

    toast.success("Item removido do carrinho");

    startTransition(() => {
      // Refresh to show updated cart
    });
  }, [item.id]);

  const busy = isUpdating || isDeleting || isPending;

  return (
    <div className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-4">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border border-zinc-200">
        <Image
          src={item.product.imageUrl}
          alt={item.product.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1 space-y-1">
        <h3 className="font-medium text-zinc-900">{item.product.title}</h3>
        <p className="text-sm text-zinc-500">
          {new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(item.unitPrice)}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Button
          size="icon"
          variant="outline"
          onClick={() => handleUpdateQuantity(item.quantity - 1)}
          disabled={busy || item.quantity <= 1}
          aria-label="Diminuir quantidade"
        >
          <Minus className="h-4 w-4" />
        </Button>

        <span className="w-12 text-center font-medium">{item.quantity}</span>

        <Button
          size="icon"
          variant="outline"
          onClick={() => handleUpdateQuantity(item.quantity + 1)}
          disabled={busy}
          aria-label="Aumentar quantidade"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="text-right">
        <p className="font-semibold text-zinc-900">
          {new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(item.subtotal)}
        </p>
      </div>

      <Button
        size="icon"
        variant="outline"
        onClick={handleRemove}
        disabled={busy}
        className="text-red-600 hover:bg-red-50 hover:text-red-700"
        aria-label="Remover item"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
});

CartItem.displayName = "CartItem";
