"use client";

import { Trash2 } from "lucide-react";
import { type FC, memo, useCallback, useState, useTransition } from "react";
import { toast } from "sonner";
import { clearCartAction } from "@/actions/cart";
import { Button } from "@/components/ui/button";

export const ClearCartButton: FC = memo(() => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleClearCart = useCallback(async () => {
    if (!confirm("Tem certeza que deseja limpar o carrinho?")) {
      return;
    }

    setIsSubmitting(true);

    const loadingToast = toast.loading("Limpando carrinho...");

    const [error] = await clearCartAction();

    setIsSubmitting(false);
    toast.dismiss(loadingToast);

    if (error) {
      return toast.error("Erro ao limpar carrinho", {
        description: error.message || "Tente novamente",
      });
    }

    toast.success("Carrinho limpo com sucesso");

    startTransition(() => {
      // Refresh to show updated cart
    });
  }, []);

  const busy = isSubmitting || isPending;

  return (
    <Button
      variant="outline"
      size="sm"
      disabled={busy}
      onClick={handleClearCart}
      className="text-red-600 hover:bg-red-50 hover:text-red-700"
    >
      <Trash2 className="mr-2 h-4 w-4" />
      {busy ? "Limpando..." : "Limpar Carrinho"}
    </Button>
  );
});

ClearCartButton.displayName = "ClearCartButton";
