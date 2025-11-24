import { Suspense } from "react";
import { ProductDetail } from "@/components/products/product-detail";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-6 py-8">
      <Suspense fallback={<div>Carregando detalhes do produto...</div>}>
        <ProductDetail params={params} />
      </Suspense>
    </div>
  );
}
