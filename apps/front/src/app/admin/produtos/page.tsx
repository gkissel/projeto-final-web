import { ProductsWrapper } from "@/components/products/products-wrapper";

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js layout metadata lives next to components by design.
export const metadata = {
  title: "Produtos | Admin",
  description: "Gerenciamento de produtos",
};

export default async function ProductsAdminPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-8">
      <div className="space-y-2">
        <h1 className="font-semibold text-3xl text-zinc-950">
          Gerenciar Produtos
        </h1>
        <p className="text-sm text-zinc-500">
          Crie, edite e gerencie todos os produtos da loja
        </p>
      </div>

      <ProductsWrapper />
    </div>
  );
}
