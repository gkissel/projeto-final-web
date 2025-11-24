import { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/get-current-user";

export const metadata: Metadata = {
  title: "Meu Perfil | Projeto Web",
  description: "Gerencie sua conta",
};

async function ProfileContent() {
  const userSession = await getCurrentUser();

  if (!userSession?.user) {
    redirect("/auth/login");
  }

  return (
    <div className="border-zinc-200 border-t pt-6">
      <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <dt className="font-medium text-sm text-zinc-500">Nome</dt>
          <dd className="mt-1 text-sm text-zinc-900">
            {userSession.user.name}
          </dd>
        </div>
        <div className="sm:col-span-1">
          <dt className="font-medium text-sm text-zinc-500">Email</dt>
          <dd className="mt-1 text-sm text-zinc-900">
            {userSession.user.email}
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <div className="container py-10">
      <div className="space-y-6">
        <div>
          <h3 className="font-medium text-lg">Perfil</h3>
          <p className="text-muted-foreground text-sm">
            Informações da sua conta.
          </p>
        </div>
        <Suspense fallback={<div>Carregando informações...</div>}>
          <ProfileContent />
        </Suspense>
      </div>
    </div>
  );
}
