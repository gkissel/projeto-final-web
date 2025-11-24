import { CreateProductForm } from "@/components/products/create-product-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js layout metadata lives next to components by design.
export const metadata = {
  title: "Novo Produto | Admin",
  description: "Cadastrar novo produto",
};

export default function NewProductPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-6 py-8">
      <div className="space-y-2">
        <h1 className="font-semibold text-3xl text-zinc-950">Novo Produto</h1>
        <p className="text-sm text-zinc-500">
          Preencha os dados abaixo para cadastrar um novo produto
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dados do Produto</CardTitle>
          <CardDescription>
            Campos marcados com * são obrigatórios
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CreateProductForm />
        </CardContent>
      </Card>
    </div>
  );
}
