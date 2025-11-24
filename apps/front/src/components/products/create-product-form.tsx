"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { type FC, useCallback, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { createProductAction } from "@/actions/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const productSchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  description: z.string().min(1, "Descrição é obrigatória"),
  price: z.number().min(0.01, "Preço deve ser maior que zero"),
  stock: z
    .number()
    .int("Estoque deve ser um número inteiro")
    .min(0, "Estoque deve ser maior ou igual a zero"),
  category: z.string().min(1, "Categoria é obrigatória"),
  imageUrl: z.string().url("URL inválida").optional().or(z.literal("")),
});

type ProductFormData = z.infer<typeof productSchema>;

export const CreateProductForm: FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      stock: 0,
      category: "",
      imageUrl: "",
    },
  });

  const onSubmit = useCallback(
    async (data: ProductFormData) => {
      setIsSubmitting(true);

      const loadingToast = toast.loading("Criando produto...");

      const payload = {
        ...data,
        imageUrl: data.imageUrl ?? "",
      };

      const [error] = await createProductAction(payload);

      setIsSubmitting(false);
      toast.dismiss(loadingToast);

      if (error) {
        return toast.error("Erro ao criar produto", {
          description: error.message || "Tente novamente",
        });
      }

      toast.success("Produto criado com sucesso!");

      startTransition(() => {
        router.push("/admin/produtos");
        router.refresh();
      });
    },
    [router],
  );

  const busy = isSubmitting || isPending;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <div>
          <label
            htmlFor="title"
            className="block font-medium text-sm text-zinc-900"
          >
            Título do Produto *
          </label>
          <Input
            id="title"
            {...form.register("title")}
            placeholder="Ex: Camiseta Básica"
            className="mt-1"
            disabled={busy}
          />
          {form.formState.errors.title && (
            <p className="mt-1 text-red-600 text-sm">
              {form.formState.errors.title.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="description"
            className="block font-medium text-sm text-zinc-900"
          >
            Descrição *
          </label>
          <textarea
            id="description"
            {...form.register("description")}
            placeholder="Descreva o produto..."
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
            rows={4}
            disabled={busy}
          />
          {form.formState.errors.description && (
            <p className="mt-1 text-red-600 text-sm">
              {form.formState.errors.description.message}
            </p>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="price"
              className="block font-medium text-sm text-zinc-900"
            >
              Preço (R$) *
            </label>
            <Input
              id="price"
              type="number"
              step="0.01"
              {...form.register("price", { valueAsNumber: true })}
              placeholder="0.00"
              className="mt-1"
              disabled={busy}
            />
            {form.formState.errors.price && (
              <p className="mt-1 text-red-600 text-sm">
                {form.formState.errors.price.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="stock"
              className="block font-medium text-sm text-zinc-900"
            >
              Estoque *
            </label>
            <Input
              id="stock"
              type="number"
              {...form.register("stock", { valueAsNumber: true })}
              placeholder="0"
              className="mt-1"
              disabled={busy}
            />
            {form.formState.errors.stock && (
              <p className="mt-1 text-red-600 text-sm">
                {form.formState.errors.stock.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="category"
            className="block font-medium text-sm text-zinc-900"
          >
            Categoria *
          </label>
          <Input
            id="category"
            {...form.register("category")}
            placeholder="Ex: Roupas"
            className="mt-1"
            disabled={busy}
          />
          {form.formState.errors.category && (
            <p className="mt-1 text-red-600 text-sm">
              {form.formState.errors.category.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="imageUrl"
            className="block font-medium text-sm text-zinc-900"
          >
            URL da Imagem
          </label>
          <Input
            id="imageUrl"
            type="url"
            {...form.register("imageUrl")}
            placeholder="https://..."
            className="mt-1"
            disabled={busy}
          />
          {form.formState.errors.imageUrl && (
            <p className="mt-1 text-red-600 text-sm">
              {form.formState.errors.imageUrl.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={busy} className="flex-1">
          {busy ? "Criando..." : "Criar Produto"}
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={busy}
          onClick={() => router.back()}
        >
          Cancelar
        </Button>
      </div>
    </form>
  );
};
