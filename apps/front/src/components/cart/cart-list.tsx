import { getCartAction } from "@/actions/cart";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import type { FC } from "react";
import { CartItem } from "./cart-item";
import { CartSummary } from "./cart-summary";
import { ClearCartButton } from "./clear-cart-button";

export const CartList: FC = async () => {
  const [error, data] = await getCartAction();

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Erro ao carregar carrinho</CardTitle>
          <CardDescription>{error.message}</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (!data || !data.items || data.items.length === 0) {
    return (
      <Card className="flex flex-col items-center justify-center py-12 text-center">
        <CardHeader>
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-zinc-100 p-4">
              <ShoppingBag className="h-8 w-8 text-zinc-400" />
            </div>
          </div>
          <CardTitle className="text-xl">Seu carrinho está vazio</CardTitle>
          <CardDescription className="mt-2 text-base">
            Parece que você ainda não adicionou nenhum item.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/">
            <Button size="lg" className="mt-4">
              Começar a comprar
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Meu Carrinho</CardTitle>
            <CardDescription>
              {data.items.length} {data.items.length === 1 ? "item" : "itens"}{" "}
              no carrinho
            </CardDescription>
          </div>
          <ClearCartButton />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {data.items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <CartSummary summary={data.summary} />

        <div className="mt-4">
          <Link href="/checkout" className="w-full">
            <Button className="w-full" size="lg">
              Finalizar Compra
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};
