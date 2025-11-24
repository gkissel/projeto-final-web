"use client";

import { User } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { signOutAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";

interface UserMenuProps {
  user: {
    name?: string | null;
    email: string;
  };
}

export function UserMenu({ user }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        variant="ghost"
        className="flex items-center gap-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        <User className="h-4 w-4" />
        <span className="hidden sm:inline-block">
          {user.name || user.email}
        </span>
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-md border border-zinc-200 bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5">
          <div className="border-zinc-100 border-b px-4 py-2 text-sm text-zinc-500">
            <p className="truncate font-medium text-zinc-900">{user.name}</p>
            <p className="truncate">{user.email}</p>
          </div>
          <Link
            href="/profile"
            className="block px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
            onClick={() => setIsOpen(false)}
          >
            Meu Perfil
          </Link>
          <button
            type="button"
            onClick={() => signOutAction()}
            className="block w-full px-4 py-2 text-left text-red-600 text-sm hover:bg-zinc-100"
          >
            Sair
          </button>
        </div>
      )}
    </div>
  );
}
