"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { type FC, memo, useCallback, useState, useTransition } from "react";
import { toast } from "sonner";
import { deleteProductAction } from "@/actions/products";
import { Button } from "@/components/ui/button";

interface DeleteProductButtonProps {
  productId: string;
  productName: string;
}

export const DeleteProductButton: FC<DeleteProductButtonProps> = memo(
  ({ productId, productName }) => {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isPending, startTransition] = useTransition();

    const handleDelete = useCallback(async () => {
      if (!confirm(`Tem certeza que deseja excluir "${productName}"?`)) {
        return;
      }

      setIsSubmitting(true);

      const loadingToast = toast.loading(`Excluindo ${productName}...`);

      const [error] = await deleteProductAction(productId);

      setIsSubmitting(false);
      toast.dismiss(loadingToast);

      if (error) {
        return toast.error("Erro ao excluir produto", {
          description: error.message || "Tente novamente",
        });
      }

      toast.success("Produto excluído com sucesso!");

      startTransition(() => {
        router.push("/admin/produtos");
        router.refresh();
      });
    }, [productId, productName, router]);

    const busy = isSubmitting || isPending;

    return (
      <Button
        variant="outline"
        size="sm"
        disabled={busy}
        onClick={handleDelete}
        className="text-red-600 hover:bg-red-50 hover:text-red-700"
      >
        <Trash2 className="mr-2 h-4 w-4" />
        {busy ? "Excluindo..." : "Excluir"}
      </Button>
    );
  },
);

DeleteProductButton.displayName = "DeleteProductButton";
