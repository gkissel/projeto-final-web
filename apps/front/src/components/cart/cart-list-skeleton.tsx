import { ShoppingCart } from "lucide-react";
import type { FC } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const CartListSkeleton: FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5" />
          Meu Carrinho
        </CardTitle>
        <CardDescription>Carregando itens do carrinho...</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: Skeleton list is static
            key={i}
            className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-4"
          >
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-20" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-9 w-9" />
              <Skeleton className="h-6 w-12" />
              <Skeleton className="h-9 w-9" />
            </div>
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-9 w-9" />
          </div>
        ))}

        <div className="space-y-2 rounded-lg border border-zinc-200 bg-zinc-50 p-4">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-24" />
          </div>
          <div className="flex items-center justify-between border-zinc-200 border-t pt-2">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-7 w-28" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
