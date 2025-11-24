"use client";

import {
  applyCouponAction,
  removeCouponAction,
  updateCepAction,
} from "@/actions/cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Ticket, X } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";

type CartSummaryProps = {
  summary: {
    totalItems: number;
    totalQuantity: number;
    subtotal: number;
    shipping: number;
    discount: number;
    totalAmount: number;
    zipCode?: string | null;
    couponCode?: string | null;
  };
};

export function CartSummary({ summary }: CartSummaryProps) {
  const [isPending, startTransition] = useTransition();
  const [cep, setCep] = useState(summary.zipCode || "");
  const [coupon, setCoupon] = useState("");

  const handleUpdateCep = () => {
    if (cep.length !== 8) {
      toast.error("CEP deve ter 8 dígitos");
      return;
    }

    startTransition(async () => {
      const [error] = await updateCepAction(cep);
      if (error) {
        toast.error(error.message || "Erro ao atualizar CEP");
      } else {
        toast.success("CEP atualizado!");
      }
    });
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocalização não suportada pelo seu navegador");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
          );
          const data = (await response.json()) as {
            address?: { postcode?: string };
          };
          const postalCode = data.address?.postcode?.replace("-", "");

          if (postalCode) {
            setCep(postalCode);
            startTransition(async () => {
              const [error] = await updateCepAction(postalCode);
              if (error) {
                toast.error(error.message || "Erro ao atualizar CEP");
              } else {
                toast.success("CEP atualizado via localização!");
              }
            });
          } else {
            toast.error("Não foi possível determinar o CEP da sua localização");
          }
        } catch (error) {
          console.error(error);
          toast.error("Erro ao buscar localização");
        }
      },
      (error) => {
        console.error(error);
        toast.error("Erro ao obter localização. Verifique as permissões.");
      },
    );
  };

  const handleApplyCoupon = () => {
    if (!coupon) return;

    startTransition(async () => {
      const [error] = await applyCouponAction(coupon);
      if (error) {
        toast.error(error.message || "Cupom inválido");
      } else {
        toast.success("Cupom aplicado!");
        setCoupon("");
      }
    });
  };

  const handleRemoveCoupon = () => {
    startTransition(async () => {
      const [error] = await removeCouponAction();
      if (error) {
        toast.error("Erro ao remover cupom", {
          description: error.message,
        });
      } else {
        toast.success("Cupom removido!");
      }
    });
  };

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);

  return (
    <div className="space-y-4 rounded-lg border border-zinc-200 bg-zinc-50 p-4">
      <div className="space-y-4 border-zinc-200 border-b pb-4">
        <div className="space-y-2">
          <Label htmlFor="cep">Calcular Frete</Label>
          <div className="flex gap-2">
            <Input
              id="cep"
              placeholder="Digite seu CEP"
              value={cep}
              onChange={(e) => setCep(e.target.value.replace(/\D/g, ""))}
              maxLength={8}
            />
            <Button
              variant="outline"
              size="icon"
              onClick={handleUseLocation}
              title="Usar minha localização"
              disabled={isPending}
            >
              <MapPin className="h-4 w-4" />
            </Button>
            <Button onClick={handleUpdateCep} disabled={isPending}>
              OK
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="coupon">Cupom de Desconto</Label>
          <div className="flex gap-2">
            <Input
              id="coupon"
              placeholder="Código do cupom"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value.toUpperCase())}
              disabled={!!summary.couponCode}
            />
            {summary.couponCode ? (
              <Button
                variant="outline"
                size="icon"
                className="border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600"
                onClick={handleRemoveCoupon}
                disabled={isPending}
                title="Remover cupom"
              >
                <X className="h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleApplyCoupon} disabled={isPending}>
                <Ticket className="mr-2 h-4 w-4" />
                Aplicar
              </Button>
            )}
          </div>
          {summary.couponCode && (
            <p className="text-green-600 text-xs">
              Cupom <strong>{summary.couponCode}</strong> aplicado
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-zinc-600">
            Subtotal ({summary.totalItems} itens)
          </span>
          <span className="font-medium">
            {formatCurrency(summary.subtotal)}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-zinc-600">Frete</span>
          <span className="font-medium">
            {summary.shipping > 0
              ? formatCurrency(summary.shipping)
              : "Calculando..."}
          </span>
        </div>
        {summary.discount > 0 && (
          <div className="flex items-center justify-between text-green-600 text-sm">
            <span>Desconto</span>
            <span className="font-medium">
              -{formatCurrency(summary.discount)}
            </span>
          </div>
        )}
        <div className="flex items-center justify-between border-zinc-200 border-t pt-2">
          <span className="font-semibold text-zinc-900">Total</span>
          <span className="font-bold text-xl text-zinc-900">
            {formatCurrency(summary.totalAmount)}
          </span>
        </div>
      </div>
    </div>
  );
}
