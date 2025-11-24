import { ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { UserMenu } from "@/components/auth/user-menu";
import { getCurrentUser } from "@/lib/get-current-user";
import { fetchCart } from "../../lib/data/cart";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Camisetas", href: "/produtos?categoria=camisetas" },
  { label: "Moletons", href: "/produtos?categoria=moletons" },
  { label: "Acessórios", href: "/produtos?categoria=acessorios" },
];

export async function Header() {
  const { data } = await fetchCart();
  const userSession = await getCurrentUser();

  const quantity = data?.summary.totalQuantity ?? 0;

  return (
    <header className="sticky top-0 z-50 border-zinc-100 border-b bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-bold text-2xl text-zinc-900 tracking-tight"
        >
          URI Store
        </Link>

        <nav className="hidden items-center gap-8 font-medium text-sm text-zinc-600 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-zinc-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/carrinho"
            className="group flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 transition-colors hover:bg-zinc-200"
          >
            <ShoppingBag className="h-4 w-4 text-zinc-900" />
            <span className="font-medium text-sm text-zinc-900">
              {quantity > 0 ? `${quantity} itens` : "Sacola"}
            </span>
          </Link>

          {userSession?.user ? (
            <UserMenu user={userSession.user} />
          ) : (
            <Link
              href="/auth/login"
              className="flex items-center gap-2 font-medium text-sm text-zinc-600 hover:text-zinc-900"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline-block">Entrar</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
