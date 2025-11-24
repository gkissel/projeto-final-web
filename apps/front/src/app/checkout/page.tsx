import { ArrowLeft, CreditCard, Truck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 lg:px-8">
      <div className="mb-8">
        <Link
          href="/carrinho"
          className="flex items-center gap-1 text-sm text-zinc-500 transition-colors hover:text-zinc-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para o carrinho
        </Link>
        <h1 className="mt-4 font-bold text-3xl text-zinc-900">
          Finalizar Compra
        </h1>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-8">
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-zinc-900" />
              <h2 className="font-semibold text-lg text-zinc-900">Entrega</h2>
            </div>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <label
                  htmlFor="cep"
                  className="font-medium text-sm text-zinc-900"
                >
                  CEP
                </label>
                <Input id="cep" placeholder="00000-000" />
              </div>
              <div className="grid gap-2">
                <label
                  htmlFor="address"
                  className="font-medium text-sm text-zinc-900"
                >
                  Endereço
                </label>
                <Input id="address" placeholder="Rua, número, bairro" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <label
                    htmlFor="city"
                    className="font-medium text-sm text-zinc-900"
                  >
                    Cidade
                  </label>
                  <Input id="city" placeholder="Cidade" />
                </div>
                <div className="grid gap-2">
                  <label
                    htmlFor="state"
                    className="font-medium text-sm text-zinc-900"
                  >
                    Estado
                  </label>
                  <Input id="state" placeholder="UF" />
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-zinc-900" />
              <h2 className="font-semibold text-lg text-zinc-900">Pagamento</h2>
            </div>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <label
                  htmlFor="card"
                  className="font-medium text-sm text-zinc-900"
                >
                  Número do Cartão
                </label>
                <Input id="card" placeholder="0000 0000 0000 0000" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <label
                    htmlFor="expiry"
                    className="font-medium text-sm text-zinc-900"
                  >
                    Validade
                  </label>
                  <Input id="expiry" placeholder="MM/AA" />
                </div>
                <div className="grid gap-2">
                  <label
                    htmlFor="cvc"
                    className="font-medium text-sm text-zinc-900"
                  >
                    CVC
                  </label>
                  <Input id="cvc" placeholder="123" />
                </div>
              </div>
              <div className="grid gap-2">
                <label
                  htmlFor="name"
                  className="font-medium text-sm text-zinc-900"
                >
                  Nome no Cartão
                </label>
                <Input id="name" placeholder="Como está no cartão" />
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-6">
            <h3 className="mb-4 font-semibold text-lg text-zinc-900">
              Resumo do Pedido
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span>R$ 0,00</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Frete</span>
                <span>Grátis</span>
              </div>
              <div className="mt-2 flex justify-between border-zinc-200 border-t pt-2 font-semibold text-base text-zinc-900">
                <span>Total</span>
                <span>R$ 0,00</span>
              </div>
            </div>
            <Button className="mt-6 w-full" size="lg">
              Confirmar Pedido
            </Button>
          </div>
          <p className="text-center text-xs text-zinc-500">
            Ao confirmar o pedido, você concorda com nossos termos de uso e
            política de privacidade.
          </p>
        </div>
      </div>
    </div>
  );
}
