import { CartWrapper } from "@/components/cart/cart-wrapper";

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js layout metadata lives next to components by design.
export const metadata = {
  title: "Carrinho | Loja",
  description: "Seu carrinho de compras",
};

export default async function CartPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-6 py-8">
      <div className="space-y-2">
        <h1 className="font-semibold text-3xl text-zinc-950">
          Carrinho de Compras
        </h1>
        <p className="text-sm text-zinc-500">
          Revise seus itens antes de finalizar a compra
        </p>
      </div>

      <CartWrapper />
    </div>
  );
}
