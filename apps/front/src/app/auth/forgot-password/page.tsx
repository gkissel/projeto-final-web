import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recuperar Senha | Projeto Web",
  description: "Recupere sua senha",
};

export default function ForgotPasswordPage() {
  return (
    <div className="container flex h-[800px] flex-col items-center justify-center">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="font-semibold text-2xl tracking-tight">
            Recuperar senha
          </h1>
          <p className="text-muted-foreground text-sm">
            Funcionalidade em desenvolvimento.
          </p>
        </div>
      </div>
    </div>
  );
}
